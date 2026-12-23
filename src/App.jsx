import { useEffect, useRef, useState } from 'react'
import { DitherCanvas } from './dither.jsx'
import { PixelIcon, LogoMark, Chevron, PartnerMark } from './icons.jsx'

/* ------------------------------------------------------------------ reveal */

function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-in')
            io.unobserve(el)
          }
        })
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/* ------------------------------------------------------------------ banner */

function Banner({ onDismiss }) {
  return (
    <div className="banner" role="region" aria-label="Announcement">
      <div className="banner-inner">
      <p className="banner-text">
        <span className="banner-slash">/ </span>
        <span className="banner-long">Hotel commissions now settle weekly. </span>
        <span className="banner-short">Commissions settle weekly. </span>
        <a className="banner-link" href="#pricing">
          See what changed →
        </a>
      </p>
      </div>
      <button type="button" className="banner-close" aria-label="Dismiss announcement" onClick={onDismiss}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

/* --------------------------------------------------------------------- nav */

const NAV = [
  {
    label: 'SOLUTIONS',
    groups: [{ items: [{ label: 'FOR BUILDERS' }, { label: 'FOR PRODUCT TEAMS' }] }],
  },
  {
    label: 'PRODUCTS',
    groups: [
      {
        title: 'INVENTORY',
        items: [
          { label: 'FLIGHTS' },
          { label: 'HOTELS' },
          { label: 'CAR RENTALS' },
          { label: 'ACTIVITIES', soon: true },
          { label: 'TRAINS', soon: true },
        ],
      },
      {
        title: 'CONNECTORS',
        items: [{ label: 'MCP' }, { label: 'API' }, { label: 'CLI' }],
      },
    ],
  },
  {
    label: 'RESOURCES',
    groups: [{ items: [{ label: 'DOCUMENTATION' }, { label: 'FAQ' }, { label: 'CHANGELOG' }] }],
  },
]

function Nav({ bannerOpen }) {
  const [open, setOpen] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState(null)
  const navRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className="nav"
      style={{ top: bannerOpen ? 'var(--banner-h)' : '0px' }}
      ref={navRef}
    >
      <div className="nav-row">
        <a className="nav-logo" href="#top" aria-label="Kestrel home">
          <LogoMark size={48} />
        </a>

        <nav className="nav-pill" aria-label="Main">
          <ul className="nav-list">
            {NAV.map((item) => (
              <li
                key={item.label}
                className="nav-item"
                onMouseEnter={() => setOpen(item.label)}
                onMouseLeave={() => setOpen((cur) => (cur === item.label ? null : cur))}
              >
                <button
                  type="button"
                  className="nav-trigger"
                  aria-expanded={open === item.label}
                  onClick={() => setOpen(open === item.label ? null : item.label)}
                >
                  {item.label}
                  <Chevron />
                </button>
                <div className={`nav-panel ${open === item.label ? 'is-open' : ''}`}>
                  {item.groups.map((group, gi) => (
                    <div className="nav-group" key={group.title || gi}>
                      {group.title && <span className="nav-group-title">{group.title}</span>}
                      {group.items.map((link) => (
                        <a
                          key={link.label}
                          className={`nav-link ${link.soon ? 'is-soon' : ''}`}
                          href="#top"
                          tabIndex={open === item.label ? 0 : -1}
                        >
                          {link.label}
                          {link.soon && <em>SOON</em>}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </li>
            ))}
            <li className="nav-item">
              <a className="nav-trigger" href="#compare">USE CASES</a>
            </li>
            <li className="nav-item">
              <a className="nav-trigger" href="#pricing">PRICING</a>
            </li>
          </ul>
          <div className="nav-actions">
            <a className="nav-login" href="#top">LOG IN</a>
            <a className="btn btn-primary nav-signup" href="#top">SIGN UP</a>
          </div>
        </nav>

        <button
          type="button"
          className="nav-burger"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M3 6h14M3 10h14M3 14h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${mobileOpen ? 'is-open' : ''}`}>
        {NAV.map((item) => (
          <div className="mobile-group" key={item.label}>
            <button
              type="button"
              className="mobile-row"
              aria-expanded={mobileSection === item.label}
              onClick={() => setMobileSection(mobileSection === item.label ? null : item.label)}
            >
              {item.label}
              <Chevron />
            </button>
            <div className={`mobile-sub ${mobileSection === item.label ? 'is-open' : ''}`}>
              {item.groups.flatMap((g) => g.items).map((link) => (
                <a key={link.label} href="#top" className="mobile-sublink">
                  {link.label}
                  {link.soon && <em>SOON</em>}
                </a>
              ))}
            </div>
          </div>
        ))}
        <a className="mobile-row" href="#pricing">PRICING</a>
        <a className="mobile-row" href="#compare">USE CASES</a>
        <a className="btn btn-secondary mobile-login" href="#top">LOG IN</a>
        <a className="btn btn-primary mobile-signup" href="#top">SIGN UP</a>
      </div>
    </header>
  )
}

/* -------------------------------------------------------------------- hero */

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-canvas">
        <DitherCanvas
          src={`${import.meta.env.BASE_URL}img/hero.webp`}
          width={1800}
          height={1150}
          className="hero-photo"
        />
      </div>
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <h1 className="h1">
            <span>The travel layer</span> <span>built for AI agents</span>
          </h1>
          <p className="hero-backed">
            <span>Backed by</span>
            <span className="hero-backed-mark" aria-hidden="true">
              <svg viewBox="0 0 320 320" width="13" height="13">
                <rect width="320" height="320" fill="#1e1e1e" />
                <path d="M96 74h34l30 74 30-74h34l-47 112v60h-34v-60z" fill="#f9f9f9" />
              </svg>
            </span>
            <span>Northwind Capital</span>
          </p>
          <p className="hero-sub">
            One integration that lets an agent search, price and book flights, hotels and cars, inside the
            conversation it is already having.
          </p>
        </div>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#top">START BUILDING</a>
          <a className="btn btn-secondary" href="#top">READ THE DOCS</a>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- trusted by */

const PARTNERS = ['Harbor', 'Tandem', 'Northstar', 'Kite', 'Mosaic']

function TrustedBy() {
  return (
    <section className="trusted" aria-label="Trusted by">
      <Reveal className="trusted-inner">
        <span className="eyebrow trusted-label">Trusted by</span>
        <ul className="trusted-list">
          {PARTNERS.map((name) => (
            <li key={name} className="trusted-item">
              <PartnerMark name={name} />
              <span className="trusted-name">{name}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

/* --------------------------------------------------------------- inventory */

const STATS = [
  { icon: 'plane', value: '640', label: 'AIRLINES' },
  { icon: 'hotel', value: '1.9M', label: 'HOTELS' },
  { icon: 'car', value: '24K', label: 'CAR RENTAL\nLOCATIONS' },
  { icon: 'train', value: '210', label: 'TRAINS', soon: '{ COMING SOON }' },
]

function Inventory() {
  return (
    <section className="inventory" id="inventory">
      <div className="inventory-glow" aria-hidden="true" />
      <div className="inventory-inner">
        <Reveal>
          <h2 className="h2 inventory-heading">Every route and every room, one endpoint</h2>
        </Reveal>
        <div className="stats">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} className="stat" delay={i * 60}>
              <div className="stat-icon">
                <PixelIcon name={stat.icon} size={48} color="var(--sky)" />
              </div>
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
              {stat.soon && <p className="stat-soon">{stat.soon}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ search & book */

const PRODUCTS = {
  FLIGHT: [
    {
      n: '01',
      title: 'Discovery',
      body: 'No destination in mind? The agent turns a budget and a rough idea into real places, priced by what it actually costs to get there.',
    },
    {
      n: '02',
      title: 'Search',
      body: 'Live fares across 640 airlines, with the trade-offs that matter, times, stops and bags, written in plain language.',
    },
    {
      n: '03',
      title: 'Book',
      body: 'Travellers, seats, payment. The agent collects what is missing and closes the sale in one checkout, with one reference back.',
    },
    {
      n: '04',
      title: 'Manage',
      body: 'Changes, exchanges and refunds. The agent reads the fare rules and quotes the real cost before it touches the booking.',
    },
  ],
  HOTEL: [
    {
      n: '01',
      title: 'Discovery',
      body: 'A neighbourhood, a budget and a reason to be there is enough. The agent shortlists places it can actually hold.',
    },
    {
      n: '02',
      title: 'Search',
      body: '1.9 million properties with the details that decide a stay: cancellation window, breakfast, distance to the venue.',
    },
    {
      n: '03',
      title: 'Book',
      body: 'Room, rate and guest names. The agent confirms the policy it is booking under before it charges anything.',
    },
    {
      n: '04',
      title: 'Manage',
      body: 'Late arrival, an extra night, changed dates. The agent re-quotes the stay and keeps the same reservation record.',
    },
  ],
  'CAR RENTAL': [
    {
      n: '01',
      title: 'Discovery',
      body: 'Pick-up point and a rough plan. The agent finds counters that are still open when the flight lands.',
    },
    {
      n: '02',
      title: 'Search',
      body: '24,000 pick-up locations with the inclusions that get missed: mileage, fuel, second driver, cross-border rules.',
    },
    {
      n: '03',
      title: 'Book',
      body: 'Licence, age and payment. The agent fills the counter form and returns one voucher the traveller can show.',
    },
    {
      n: '04',
      title: 'Manage',
      body: 'Extensions, upgrades and early returns, priced before anything is changed.',
    },
  ],
}

const STOPS = [
  { city: 'Lisbon', dates: 'Mar 14 to 21', price: '$312', img: 'stop-1' },
  { city: 'Marrakesh', dates: 'Mar 14 to 21', price: '$389', img: 'stop-2' },
  { city: 'Tulum', dates: 'Mar 14 to 21', price: '$431', img: 'stop-3' },
]

function Phone() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-screen">
        <div className="phone-status">
          <span>9:41</span>
          <span className="phone-status-icons">
            <i /> <i /> <i />
          </span>
        </div>
        <div className="phone-head">
          <span className="phone-back">‹</span>
          <span className="phone-agent">
            <LogoMark size={22} />
            <b>AI Agent</b>
            <em>›</em>
          </span>
          <span className="phone-video" />
        </div>
        <div className="phone-thread">
          <span className="phone-day">Today 9:41 AM</span>
          <p className="bubble bubble-user">Find me somewhere warm in March, under $450.</p>
          <p className="bubble bubble-agent">Three that fit your budget</p>
          {STOPS.map((stop) => (
            <div className="stop" key={stop.city}>
              <img src={`${import.meta.env.BASE_URL}img/${stop.img}.webp`} alt="" width="40" height="40" />
              <div className="stop-copy">
                <b>{stop.city}</b>
                <em>{stop.dates}</em>
              </div>
              <div className="stop-price">
                <b>{stop.price}</b>
                <em>round trip</em>
              </div>
            </div>
          ))}
          <p className="bubble bubble-agent">Which one should I hold?</p>
        </div>
        <div className="phone-input">
          <span className="phone-plus">+</span>
          <span className="phone-placeholder">iMessage</span>
          <span className="phone-mic" />
        </div>
      </div>
    </div>
  )
}

function SearchAndBook() {
  const [product, setProduct] = useState('FLIGHT')
  const [step, setStep] = useState(0)
  const steps = PRODUCTS[product]

  return (
    <section className="search" id="search-and-book">
      <Reveal>
        <h2 className="h2 search-heading">Put travel inside the conversation</h2>
      </Reveal>
      <div className="search-grid">
        <Reveal className="search-visual">
          <Phone />
        </Reveal>
        <Reveal className="search-panel" delay={80}>
          <div className="tabs" role="tablist" aria-label="Travel product">
            {Object.keys(PRODUCTS).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                id={`tab-${key}`}
                aria-selected={product === key}
                aria-controls={`panel-${key}`}
                tabIndex={product === key ? 0 : -1}
                className={`tab ${product === key ? 'is-active' : ''}`}
                onClick={() => {
                  setProduct(key)
                  setStep(0)
                }}
              >
                / {key}
              </button>
            ))}
          </div>
          <div className="steps" role="tabpanel" id={`panel-${product}`} aria-labelledby={`tab-${product}`}>
            {steps.map((item, i) => {
              const open = step === i
              return (
                <div className={`step ${open ? 'is-open' : ''}`} key={item.n}>
                  <h3>
                    <button
                      type="button"
                      className="step-trigger"
                      aria-expanded={open}
                      aria-controls={`step-${product}-${item.n}`}
                      onClick={() => setStep(open ? -1 : i)}
                    >
                      <span className="step-n">{item.n}</span>
                      <span className="step-title">{item.title}</span>
                    </button>
                  </h3>
                  <div className="step-panel" id={`step-${product}-${item.n}`} hidden={!open}>
                    <p>{item.body}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>

      <Reveal className="payments">
        <div className="payments-head">
          <h2 className="h2">Payments, handled</h2>
          <p className="payments-sub">
            Hand checkout to the traveller, or let the agent finish it with a payment method they approved.
          </p>
        </div>
        <div className="payments-cards">
          {[
            {
              title: 'Checkout link',
              icon: 'card',
              body: 'Send a secure checkout link so the traveller picks a payment method and confirms the booking.',
            },
            {
              title: 'Agent card',
              icon: 'lock',
              body: 'Give the agent controlled payment access, with the traveller approving the purchase before it goes through.',
            },
            {
              title: 'Saved wallet',
              icon: 'wallet',
              body: 'Let the traveller authorise the agent to pay with the card already saved in their wallet.',
            },
          ].map((card) => (
            <div className="pay-card" key={card.title}>
              <span className="pay-card-icon">
                <PixelIcon name={card.icon} size={34} color="var(--carbon)" />
              </span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

/* ---------------------------------------------------------------- channels */

const CHANNELS = [
  { icon: 'bubble', label: 'iMessage' },
  { icon: 'phone', label: 'WhatsApp' },
  { icon: 'hash', label: 'Slack' },
  { icon: 'send', label: 'Telegram' },
  { icon: 'mail', label: 'Email' },
  { icon: 'wave', label: 'Voice' },
  { icon: 'globe', label: 'Chrome' },
  { icon: 'spark', label: 'Discord' },
]

function Channels() {
  return (
    <section className="channels">
      <div className="channels-inner">
        <Reveal className="channels-copy">
          <h2 className="h2 h2-inverse">Travel where your agent already lives</h2>
          <p className="channels-sub">Kestrel runs inside the channels your users already use.</p>
        </Reveal>
        <Reveal className="channel-grid" delay={80}>
          {Array.from({ length: 25 }).map((_, i) => {
            const row = Math.floor(i / 5)
            const col = i % 5
            const inner = row > 0 && row < 4 && col > 0 && col < 4
            const centre = row === 2 && col === 2
            const iconIndex = inner ? (row - 1) * 3 + (col - 1) : -1
            const tone = (row + col) % 3 === 0 ? 'is-sky' : (row + col) % 3 === 1 ? 'is-warm' : ''
            return (
              <div key={i} className={`channel-tile ${inner ? 'is-inner' : ''} ${tone}`}>
                {centre && <LogoMark size={40} />}
                {inner && !centre && <PixelIcon name={CHANNELS[iconIndex % CHANNELS.length].icon} size={26} color="#1e1e1e" />}
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- comparison */

const COMPARE = [
  {
    title: 'Browser use',
    metrics: [
      ['Latency', '4 to 12 minutes per search'],
      ['Search volume', 'Breaks under load, blocked by anti-bots'],
      ['Shopping capabilities', 'Whatever the page happens to show'],
      ['Cost', '$3 to $5 per session'],
      ['Commissions', 'None'],
    ],
  },
  {
    title: 'Legacy GDS API',
    metrics: [
      ['Latency', '8 seconds per search'],
      ['Search volume', 'Search-to-book ratio caps'],
      ['Shopping capabilities', 'Origin, destination and dates must be exact'],
      ['Cost', 'Deposit required, plus a setup fee'],
      ['Commissions', 'Negotiated contract'],
    ],
  },
  {
    title: 'Kestrel API',
    featured: true,
    metrics: [
      ['Latency', 'Under a second per search, cached discovery'],
      ['Search volume', "Up to your plan's rate limit"],
      ['Shopping capabilities', 'Natural-language tools, flexible inputs'],
      ['Cost', 'No deposit, pay as you go'],
      ['Commissions', 'Self-serve, paid weekly'],
    ],
  },
]

function Comparison() {
  return (
    <section className="compare" id="compare">
      <div className="compare-inner">
        <Reveal>
          <h2 className="compare-heading">Built for agents</h2>
        </Reveal>
        <div className="compare-cards">
          {COMPARE.map((card, i) => (
            <Reveal
              as="article"
              key={card.title}
              delay={i * 70}
              className={`compare-card ${card.featured ? 'is-featured' : ''}`}
            >
              <header className="compare-card-head">
                <h3>{card.title}</h3>
              </header>
              <dl className="compare-metrics">
                {card.metrics.map(([label, value]) => (
                  <div className="compare-metric" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- features */

const FEATURES = [
  {
    tag: 'SEARCH',
    tone: 'sky',
    title: 'Destination discovery',
    body: 'Ask for somewhere warm under a budget and the agent answers with places, dates and prices, not a search form.',
  },
  {
    tag: 'SEARCH',
    tone: 'sky',
    title: 'Price watch',
    body: 'The agent keeps watching a fare after the traveller leaves and posts in the chat when it drops below their number.',
  },
  {
    tag: 'SEARCH',
    tone: 'sky',
    title: 'Cheapest-date finder',
    body: 'A fixed week becomes a flexible one. The agent prices the weeks either side and shows what moving saves.',
  },
  {
    tag: 'BOOK',
    tone: 'red',
    title: "Books with the traveller's preferences",
    body: 'Seat, bag, room type and airline are remembered per traveller, so the agent only asks for what it has never been told.',
  },
  {
    tag: 'POST-BOOKING',
    tone: 'green',
    title: 'Disruption alerts',
    body: 'A delay or a gate change reaches the same chat, with the rebooking options the fare actually allows.',
  },
]

function Features() {
  const [open, setOpen] = useState(0)
  return (
    <section className="features" id="features">
      <Reveal>
        <h2 className="h2 features-heading">Your agent, travel-smart</h2>
      </Reveal>
      <div className="features-grid">
        <Reveal className="ask-visual">
          <div className="ask-card">
            <p className="ask-question">WHERE CAN I GO FOR UNDER $450 THIS SPRING?</p>
            <span className="ask-cursor" aria-hidden="true" />
          </div>
          <div className="ask-chips">
            <span className="ask-chip">+ / LISBON</span>
            <span className="ask-chip">+ / MARRAKESH</span>
            <span className="ask-chip">+ / TULUM</span>
          </div>
        </Reveal>
        <Reveal className="feature-list" delay={80}>
          {FEATURES.map((item, i) => {
            const isOpen = open === i
            return (
              <div className={`feature ${isOpen ? 'is-open' : ''}`} key={item.title}>
                <h3>
                  <button
                    type="button"
                    className="feature-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`feature-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="feature-tagline">
                      <PixelIcon name="spark" size={14} color="currentColor" className={`feature-spark tone-${item.tone}`} />
                      <span className={`feature-tag tone-${item.tone}`}>{`{ ${item.tag} }`}</span>
                    </span>
                    <span className="feature-title">{item.title}</span>
                    <span className="feature-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div className="feature-panel" id={`feature-${i}`} hidden={!isOpen}>
                  <p>{item.body}</p>
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------- pricing */

function PricingBand() {
  return (
    <section className="pricing" id="pricing">
      <div className="pricing-inner">
        <Reveal className="pricing-copy">
          <h2 className="h2 pricing-heading">
            <span>Earn on every trip</span>
            <span>Selling travel</span>
          </h2>
          <p className="pricing-sub">Add travel to your agent and take a share of every booking it closes.</p>
          <a className="btn btn-primary" href="#top">VIEW PLANS</a>
        </Reveal>
        <div className="pricing-visual">
          <DitherCanvas
            src={`${import.meta.env.BASE_URL}img/cta.webp`}
            width={960}
            height={1080}
            className="pricing-photo"
          />
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- final cta */

function FinalCta() {
  return (
    <section className="final">
      <div className="final-inner">
        <Reveal className="final-copy">
          <h2 className="h2 h2-inverse">
            <span>Give your agent</span>
            <span>travel superpowers</span>
          </h2>
        </Reveal>
        <Reveal className="final-side" delay={80}>
          <p>
            Search, booking and trip changes through one endpoint.
            <br />
            One contract, one invoice, one place to look when something moves.
          </p>
          <div className="final-actions">
            <a className="btn btn-primary" href="#top">EXPLORE DOCS</a>
            <a className="btn btn-light" href="#top">FAQ</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ footer */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-contact">
          <h2>Get in touch</h2>
          <a className="footer-mail" href="mailto:partners@kestrel.travel">partners@kestrel.travel</a>
          <a className="footer-contact-link" href="mailto:partners@kestrel.travel">Contact us</a>
        </div>
        <div className="footer-bottom">
          <a className="footer-brand" href="#top">
            <LogoMark size={34} />
            <span>Kestrel</span>
          </a>
          <nav className="footer-links" aria-label="Footer">
            <a href="#top">FAQ</a>
            <a href="#top">Contact</a>
            <a href="#top">Terms and conditions</a>
            <a href="#top">API terms</a>
            <a href="#top">Privacy policy</a>
            <a href="#top">Cookie settings</a>
          </nav>
          <p className="footer-copy">© 2026 Kestrel Labs.<br />All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

/* --------------------------------------------------------------------- app */

export default function App() {
  const [bannerOpen, setBannerOpen] = useState(true)

  useEffect(() => {
    document.documentElement.style.setProperty('--banner-h', bannerOpen ? '2.5rem' : '0rem')
  }, [bannerOpen])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {bannerOpen && <Banner onDismiss={() => setBannerOpen(false)} />}
      <Nav bannerOpen={bannerOpen} />
      <main id="main">
        <Hero />
        <TrustedBy />
        <Inventory />
        <SearchAndBook />
        <Channels />
        <Comparison />
        <Features />
        <PricingBand />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
