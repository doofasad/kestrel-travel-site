// Pixel glyphs, drawn on a small grid and rendered as <rect>s so the icons keep
// their hard pixel edges at any size. Our own shapes, in the site's device.
const GLYPHS = {
  plane: [
    '....#....',
    '....#....',
    '...###...',
    '#########',
    '...###...',
    '....#....',
    '...#.#...',
    '..#...#..',
    '.........',
  ],
  hotel: [
    '..#####..',
    '..#...#..',
    '..#.#.#..',
    '..#...#..',
    '..#.#.#..',
    '..#...#..',
    '.#######.',
    '...#.#...',
    '...#.#...',
  ],
  car: [
    '.........',
    '...###...',
    '..#####..',
    '.#######.',
    '#########',
    '##.###.##',
  ],
  train: [
    '..#####..',
    '..#...#..',
    '..#.#.#..',
    '..#...#..',
    '..#####..',
    '...#.#...',
    '...#.#...',
    '.........',
  ],
  card: [
    '.........',
    '#########',
    '#.......#',
    '#.#####.#',
    '#.......#',
    '#########',
  ],
  lock: [
    '..#####..',
    '.#.....#.',
    '.#.....#.',
    '#########',
    '###...###',
    '###...###',
    '#########',
    '#########',
  ],
  wallet: [
    '.........',
    '#########',
    '#.......#',
    '#..###..#',
    '#.......#',
    '#########',
  ],
  bubble: [
    '.........',
    '.#######.',
    '.#.....#.',
    '.#.###.#.',
    '.#.....#.',
    '.#######.',
    '...#.....',
    '..##.....',
    '.........',
  ],
  phone: [
    '...###...',
    '..##.##..',
    '..##.##..',
    '..#####..',
    '..#####..',
    '..#####..',
    '..#####..',
    '..#####..',
    '...###...',
  ],
  hash: [
    '.........',
    '..#...#..',
    '.#######.',
    '..#...#..',
    '..#...#..',
    '.#######.',
    '..#...#..',
    '.........',
    '.........',
  ],
  send: [
    '.........',
    '####.....',
    '######...',
    '########.',
    '######...',
    '####.....',
    '.........',
    '.........',
    '.........',
  ],
  mail: [
    '.........',
    '#########',
    '##.....##',
    '#.#...#.#',
    '#..#.#..#',
    '#...*...#',
    '#########',
    '.........',
    '.........',
  ],
  wave: [
    '.........',
    '...#.....',
    '.#.#..#..',
    '.#.#..#..',
    '.#.#.##..',
    '.#.#..#..',
    '...#..#..',
    '.........',
    '.........',
  ],
  globe: [
    '..#####..',
    '.#..#..#.',
    '#..###..#',
    '#...#...#',
    '#..###..#',
    '.#..#..#.',
    '..#####..',
    '.........',
    '.........',
  ],
  spark: [
    '....#....',
    '....#....',
    '..#####..',
    '....#....',
    '....#....',
    '...#.#...',
    '.........',
    '.........',
    '.........',
  ],
}

export function PixelIcon({ name, size = 48, color = 'currentColor', className }) {
  const rows = GLYPHS[name]
  if (!rows) return null
  const cols = rows[0].length
  const rects = []
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x += 1) {
      if (row[x] === '#') {
        rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)
      }
    }
  })
  return (
    <svg
      className={className}
      width={size}
      height={size * (rows.length / cols)}
      viewBox={`0 0 ${cols} ${rows.length}`}
      fill={color}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
    >
      {rects}
    </svg>
  )
}

export function LogoMark({ size = 48, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="kestrel-mark" cx="0.34" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#f9f9f9" />
          <stop offset="0.45" stopColor="#ffcece" />
          <stop offset="1" stopColor="#ff6363" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="7" fill="#1e1e1e" />
      <circle cx="24" cy="24" r="13" fill="url(#kestrel-mark)" />
    </svg>
  )
}

export function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PartnerMark({ name }) {
  const marks = {
    Harbor: <path d="M2 12h12M4 9h8M6 6h4M8 3v9" stroke="currentColor" strokeWidth="1.6" fill="none" />,
    Tandem: <path d="M4 12a4 4 0 1 1 8 0M8 4v8" stroke="currentColor" strokeWidth="1.6" fill="none" />,
    Northstar: <path d="M8 2l1.8 4.2L14 8l-4.2 1.8L8 14l-1.8-4.2L2 8l4.2-1.8z" fill="currentColor" />,
    Kite: <path d="M8 2l5 5-5 7-5-7z" stroke="currentColor" strokeWidth="1.6" fill="none" />,
    Mosaic: <path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z" fill="currentColor" />,
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      {marks[name]}
    </svg>
  )
}
