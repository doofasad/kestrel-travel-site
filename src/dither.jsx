import { useEffect, useRef } from 'react'

/**
 * The signature device: a photograph that resolves out of a pixel dissolve.
 *
 * 1. the image is drawn as square blocks that shrink from 38px to 10px over 1.5s
 * 2. the block frame cross-fades into the full photograph over 400ms
 * 3. small regions of the photograph then flicker back to the block version at
 *    random, which keeps the surface alive without moving the layout
 *
 * The block frames are built by drawing the image into a tiny offscreen canvas
 * (one pixel per block) and scaling it back up with smoothing off, so the cost
 * per frame stays a couple of drawImage calls.
 */
function coverFit(img, w, h) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight)
  const dw = img.naturalWidth * scale
  const dh = img.naturalHeight * scale
  return { dx: (w - dw) / 2, dy: (h - dh) / 2, dw, dh }
}

function blockCanvas(img, w, h, block) {
  const cw = Math.max(1, Math.ceil(w / block))
  const ch = Math.max(1, Math.ceil(h / block))
  const c = document.createElement('canvas')
  c.width = cw
  c.height = ch
  const x = c.getContext('2d')
  const f = coverFit(img, cw, ch)
  x.drawImage(img, f.dx, f.dy, f.dw, f.dh)
  return c
}


// Erase the image's own edges so the photograph dissolves into the paper
// instead of ending on a hard rectangle.
function applyFade(ctx, w, h, fade) {
  if (!fade) return
  ctx.save()
  ctx.globalCompositeOperation = 'destination-out'
  const narrow = typeof window !== 'undefined' && window.innerWidth < 700
  if (fade.includes('x') && !narrow) {
    const band = w * 0.16
    let g = ctx.createLinearGradient(0, 0, band, 0)
    g.addColorStop(0, 'rgba(0,0,0,1)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, band, h)
    g = ctx.createLinearGradient(w, 0, w - band, 0)
    g.addColorStop(0, 'rgba(0,0,0,1)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(w - band, 0, band, h)
  }
  if (fade.includes('T') || fade.includes('t')) {
    const band = h * (fade.includes('T') ? 0.46 : 0.3)
    const g = ctx.createLinearGradient(0, 0, 0, band)
    g.addColorStop(0, 'rgba(0,0,0,1)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, band)
  }
  ctx.restore()
}

export function DitherCanvas({ src, width, height, className, fade = "", startBlock = 38, endBlock = 10 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    canvas.width = width
    canvas.height = height

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let stopped = false
    const img = new Image()
    img.decoding = 'async'

    const paintStatic = () => {
      const base = blockCanvas(img, width, height, 14)
      ctx.imageSmoothingEnabled = false
      ctx.fillStyle = '#f9f9f9'
      ctx.fillRect(0, 0, width, height)
      ctx.drawImage(base, 0, 0, base.width, base.height, 0, 0, base.width * 14, base.height * 14)
      applyFade(ctx, width, height, fade)
    }

    const start = () => {
      if (stopped) return
      if (reduce.matches) {
        paintStatic()
        return
      }
      const t0 = performance.now()
      const revealMs = 1500
      const fadeMs = 400
      let lastBlock = -1
      let blockFrame = null
      let settled = null
      const regions = []
      const ambientBlock = 14

      const makeRegions = () => {
        for (let i = 0; i < 5; i += 1) {
          const sw = 160 + Math.random() * 260
          const sh = 120 + Math.random() * 220
          regions.push({
            sx: Math.random() * (width - sw),
            sy: Math.random() * (height - sh),
            sw,
            sh,
            alpha: 0,
            state: 'idle',
            stateStart: t0 - Math.random() * 3000,
            idleDur: 3000 * (0.5 + Math.random()),
            fadeDur: 500 * (0.6 + Math.random() * 0.8),
            hiddenDur: 300 + Math.random() * 800,
          })
        }
      }

      const ambient = (now) => {
        if (stopped) return
        ctx.imageSmoothingEnabled = false
        ctx.drawImage(settled, 0, 0)
        for (const r of regions) {
          const age = now - r.stateStart
          if (r.state === 'idle' && age >= r.idleDur) {
            r.state = 'fading_out'
            r.stateStart = now
            r.fadeDur = 500 * (0.6 + Math.random() * 0.8)
          } else if (r.state === 'fading_out') {
            r.alpha = Math.min(1, age / r.fadeDur)
            if (age >= r.fadeDur) {
              r.alpha = 1
              r.state = 'hidden'
              r.stateStart = now
              r.hiddenDur = 300 + Math.random() * 800
            }
          } else if (r.state === 'hidden' && age >= r.hiddenDur) {
            r.state = 'fading_in'
            r.stateStart = now
            r.fadeDur = 500 * (0.6 + Math.random() * 0.8)
          } else if (r.state === 'fading_in') {
            r.alpha = 1 - Math.min(1, age / r.fadeDur)
            if (age >= r.fadeDur) {
              r.alpha = 0
              r.state = 'idle'
              r.stateStart = now
              r.idleDur = 3000 * (0.5 + Math.random())
            }
          }
          if (r.alpha > 0.01) {
            ctx.save()
            ctx.globalAlpha = r.alpha
            ctx.drawImage(settled, r.sx, r.sy, r.sw, r.sh, r.sx, r.sy, r.sw, r.sh)
            ctx.restore()
          }
        }
        applyFade(ctx, width, height, fade)
        raf = requestAnimationFrame(ambient)
      }

      const frame = (now) => {
        if (stopped) return
        const p = Math.min((now - t0) / revealMs, 1)
        const block = Math.max(2, Math.round(startBlock - (startBlock - endBlock) * p))
        if (block !== lastBlock) {
          blockFrame = blockCanvas(img, width, height, block)
          lastBlock = block
        }
        ctx.imageSmoothingEnabled = false
        ctx.fillStyle = '#f9f9f9'
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(blockFrame, 0, 0, blockFrame.width, blockFrame.height, 0, 0, blockFrame.width * block, blockFrame.height * block)
        applyFade(ctx, width, height, fade)

        if (p < 1) {
          raf = requestAnimationFrame(frame)
          return
        }
        // settle: cross-fade the block frame into the photograph
        const fadeStart = now
        const settle = blockCanvas(img, width, height, endBlock)
        settled = blockCanvas(img, width, height, ambientBlock)
        const fit = coverFit(img, width, height)
        const crossfade = (t) => {
          if (stopped) return
          const a = Math.min((t - fadeStart) / fadeMs, 1)
          ctx.imageSmoothingEnabled = false
          ctx.drawImage(settle, 0, 0, settle.width, settle.height, 0, 0, settle.width * endBlock, settle.height * endBlock)
          ctx.globalAlpha = a
          ctx.imageSmoothingEnabled = true
          ctx.drawImage(img, fit.dx, fit.dy, fit.dw, fit.dh)
          ctx.globalAlpha = 1
          applyFade(ctx, width, height, fade)
          if (a < 1) {
            raf = requestAnimationFrame(crossfade)
          } else {
            makeRegions()
            raf = requestAnimationFrame(ambient)
          }
        }
        raf = requestAnimationFrame(crossfade)
      }

      raf = requestAnimationFrame(frame)
    }

    img.onload = start
    img.src = src

    const onReduceChange = () => {
      cancelAnimationFrame(raf)
      if (img.complete && img.naturalWidth) start()
    }
    reduce.addEventListener('change', onReduceChange)

    return () => {
      stopped = true
      cancelAnimationFrame(raf)
      reduce.removeEventListener('change', onReduceChange)
    }
  }, [src, width, height, startBlock, endBlock, fade])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
