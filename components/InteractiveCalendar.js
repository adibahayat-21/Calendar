import { useState, useEffect, useCallback, useRef } from 'react'

// ─── Constants ───────────────────────────────────────────────────────────────

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
]

const WEEKDAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

// Unsplash monthly hero images (landscape/nature themed)
const MONTH_IMAGES = [
  'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=900&q=80', // Jan – snowy mountain
  'https://images.unsplash.com/photo-1548777123-e216912df7d8?w=900&q=80', // Feb – misty forest
  'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=900&q=80', // Mar – cherry blossom
  'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=900&q=80', // Apr – spring meadow
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80', // May – green hills
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900&q=80', // Jun – summer valley
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=900&q=80', // Jul – beach
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80', // Aug – mountain lake
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80', // Sep – autumn hills
  'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=900&q=80', // Oct – autumn forest
  'https://images.unsplash.com/photo-1520208422220-d12a3c588574?w=900&q=80', // Nov – foggy woods
  'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=900&q=80', // Dec – snowy pine
]

// ─── Utilities ────────────────────────────────────────────────────────────────

function toKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
}

function rangeKey(start, end) {
  const lo = start <= end ? start : end
  const hi = start <= end ? end : start
  return `${toKey(lo)}::${toKey(hi)}`
}

function sameDay(a, b) {
  if (!a || !b) return false
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate()
}

function clampedRange(start, end) {
  if (!start || !end) return { lo: start, hi: end }
  return start <= end ? { lo: start, hi: end } : { lo: end, hi: start }
}

function daysBetween(a, b) {
  return Math.round(Math.abs(b - a) / 86400000) + 1
}

function formatDate(d) {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function buildCalendarCells(year, month) {
  const first = new Date(year, month, 1)
  const last = new Date(year, month + 1, 0)
  const startDow = (first.getDay() + 6) % 7 // Mon=0

  const cells = []
  for (let i = 0; i < startDow; i++) {
    cells.push({ date: new Date(year, month, 1 - startDow + i), other: true })
  }
  for (let d = 1; d <= last.getDate(); d++) {
    cells.push({ date: new Date(year, month, d), other: false })
  }
  while (cells.length % 7 !== 0) {
    const prev = cells[cells.length - 1].date
    const next = new Date(prev)
    next.setDate(prev.getDate() + 1)
    cells.push({ date: next, other: true })
  }
  return cells
}

// ─── Spiral Component ─────────────────────────────────────────────────────────

function SpiralBar() {
  const ref = useRef(null)
  const [count, setCount] = useState(24)

  useEffect(() => {
    const update = () => {
      if (ref.current) setCount(Math.floor(ref.current.offsetWidth / 18) + 2)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <div
      ref={ref}
      className="absolute top-0 left-0 right-0 z-10 flex items-center gap-[10px] px-4"
      style={{ height: 14, background: 'rgba(0,0,0,0.18)', borderBottom: '1px solid rgba(0,0,0,0.25)' }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
            background: 'rgba(255,255,255,0.25)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        />
      ))}
    </div>
  )
}

// ─── Hero Image ───────────────────────────────────────────────────────────────

function HeroImage({ month }) {
  const [loaded, setLoaded] = useState(false)
  const [src, setSrc] = useState(MONTH_IMAGES[month])

  useEffect(() => {
    setLoaded(false)
    setSrc(MONTH_IMAGES[month])
  }, [month])

  return (
    <div className="relative w-full overflow-hidden" style={{ height: 240 }}>
      {/* Fallback gradient always shown */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(160deg, #2c4a8a 0%, #1a2744 55%, #0d1a36 100%)',
        }}
      >
        {/* SVG mountain silhouette */}
        <svg viewBox="0 0 300 240" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
          <polygon points="0,240 70,110 140,165 210,70 270,125 300,90 300,240" fill="#0d1d40" opacity="0.85"/>
          <polygon points="70,110 110,145 35,200 0,240" fill="#091530" opacity="0.9"/>
          <polygon points="210,70 255,105 300,90 300,110 255,130 215,105" fill="#091530" opacity="0.7"/>
          <circle cx="250" cy="50" r="22" fill="white" opacity="0.07"/>
        </svg>
      </div>

      {/* Actual image fades in */}
      <img
        key={src}
        src={src}
        alt={`${MONTHS[month]} scenery`}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
        className="absolute inset-0 w-full h-full transition-opacity duration-700"
        style={{ objectFit: 'cover', opacity: loaded ? 1 : 0 }}
      />

      {/* Gradient overlay so month text stays readable */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.05) 40%, rgba(10,22,56,0.75) 100%)',
        }}
      />
    </div>
  )
}

// ─── Day Cell ─────────────────────────────────────────────────────────────────

function DayCell({ date, other, isToday, isStart, isEnd, inRange, hasNote, onClick, onEnter, onLeave }) {
  const dow = (date.getDay() + 6) % 7 // Mon=0
  const isWeekend = dow >= 5

  let bg = 'transparent'
  let color = 'inherit'
  let radius = '8px'

  if (!other) {
    if (isStart || isEnd) {
      bg = '#1a2744'
      color = '#fff'
    } else if (inRange) {
      bg = '#dbeafe'
      color = '#1e40af'
      radius = '0'
    }
    if (isStart && !isEnd) radius = '8px 0 0 8px'
    if (isEnd && !isStart) radius = '0 8px 8px 0'
    if (isStart && isEnd) radius = '8px'
  }

  return (
    <div
      onClick={!other ? onClick : undefined}
      onMouseEnter={!other ? onEnter : undefined}
      onMouseLeave={!other ? onLeave : undefined}
      style={{
        aspectRatio: '1',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: isStart || isEnd ? 600 : 400,
        borderRadius: radius,
        cursor: other ? 'default' : 'pointer',
        background: bg,
        color: other
          ? 'rgba(0,0,0,0.18)'
          : isStart || isEnd
            ? color
            : isWeekend
              ? '#15803d'
              : color,
        position: 'relative',
        transition: 'background 0.1s',
        userSelect: 'none',
      }}
      className={!other && !isStart && !isEnd && !inRange ? 'hover:bg-gray-100' : ''}
    >
      {date.getDate()}

      {/* Today dot */}
      {isToday && !isStart && !isEnd && (
        <span style={{
          position: 'absolute', bottom: 4, left: '50%', transform: 'translateX(-50%)',
          width: 4, height: 4, borderRadius: '50%', background: '#2563eb',
        }} />
      )}

      {/* Note indicator */}
      {hasNote && !other && (
        <span style={{
          position: 'absolute', top: 3, right: 3,
          width: 5, height: 5, borderRadius: '50%', background: '#16a34a',
        }} />
      )}
    </div>
  )
}

// ─── Main Calendar Component ──────────────────────────────────────────────────

export default function InteractiveCalendar() {
  const todayRef = useRef(new Date())
  todayRef.current.setHours(0, 0, 0, 0)
  const today = todayRef.current

  const [cur, setCur] = useState({ y: today.getFullYear(), m: today.getMonth() })
  const [rangeStart, setRangeStart] = useState(null)
  const [rangeEnd, setRangeEnd] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [monthNotes, setMonthNotes] = useState({})       // { "2026-3": "..." }
  const [rangeNotes, setRangeNotes] = useState({})       // { rangeKey: "..." }
  const [rangeNoteInput, setRangeNoteInput] = useState('')
  const [saved, setSaved] = useState(false)
  const [isFlipping, setIsFlipping] = useState(false)
  const [flipDir, setFlipDir] = useState(1)

  // Load from localStorage
  useEffect(() => {
    try {
      const mn = localStorage.getItem('cal_monthNotes')
      const rn = localStorage.getItem('cal_rangeNotes')
      if (mn) setMonthNotes(JSON.parse(mn))
      if (rn) setRangeNotes(JSON.parse(rn))
    } catch {}
  }, [])

  // Persist month notes
  useEffect(() => {
    try { localStorage.setItem('cal_monthNotes', JSON.stringify(monthNotes)) } catch {}
  }, [monthNotes])

  // Persist range notes
  useEffect(() => {
    try { localStorage.setItem('cal_rangeNotes', JSON.stringify(rangeNotes)) } catch {}
  }, [rangeNotes])

  // Sync rangeNote input when selection changes
  useEffect(() => {
    if (rangeStart && rangeEnd) {
      const key = rangeKey(rangeStart, rangeEnd)
      setRangeNoteInput(rangeNotes[key] || '')
    }
  }, [rangeStart, rangeEnd])

  const monthKey = `${cur.y}-${cur.m}`
  const cells = buildCalendarCells(cur.y, cur.m)

  const effectiveEnd = rangeEnd || hovered
  const { lo, hi } = clampedRange(rangeStart, effectiveEnd)

  function handleDayClick(date) {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(date)
      setRangeEnd(null)
      setRangeNoteInput('')
    } else {
      if (sameDay(date, rangeStart)) {
        setRangeStart(null)
        setRangeEnd(null)
      } else {
        setRangeEnd(date)
      }
    }
  }

  function handleChangeMonth(dir) {
    setFlipDir(dir)
    setIsFlipping(true)
    setTimeout(() => {
      setCur(prev => {
        let m = prev.m + dir, y = prev.y
        if (m > 11) { m = 0; y++ }
        if (m < 0) { m = 11; y-- }
        return { y, m }
      })
      setIsFlipping(false)
    }, 280)
  }

  function handleSaveRangeNote() {
    if (!rangeStart || !rangeEnd) return
    const key = rangeKey(rangeStart, rangeEnd)
    setRangeNotes(prev => ({ ...prev, [key]: rangeNoteInput }))
    setSaved(true)
    setTimeout(() => setSaved(false), 1400)
  }

  function handleClearSelection() {
    setRangeStart(null)
    setRangeEnd(null)
    setHovered(null)
    setRangeNoteInput('')
  }

  const selectionInfo = !rangeStart
    ? 'Click any date to begin selection.'
    : !rangeEnd
      ? 'Click another date to finish the range.'
      : `${daysBetween(rangeStart, rangeEnd)} day${daysBetween(rangeStart, rangeEnd) !== 1 ? 's' : ''} selected.`

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f0ede8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Paper texture shadow behind */}
      <div
        style={{
          width: '100%',
          maxWidth: 900,
          position: 'relative',
        }}
      >
        {/* Subtle stacked paper effect */}
        <div style={{
          position: 'absolute', inset: 0, top: 6, left: 4,
          background: '#d9d4cc', borderRadius: 18, zIndex: 0,
        }} />
        <div style={{
          position: 'absolute', inset: 0, top: 3, left: 2,
          background: '#e5e0d8', borderRadius: 18, zIndex: 1,
        }} />

        {/* Main calendar card */}
        <div
          style={{
            position: 'relative', zIndex: 2,
            background: '#fff',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.1)',
            display: 'grid',
            gridTemplateColumns: 'clamp(240px, 30%, 300px) 1fr',
          }}
          className="cal-responsive"
        >
          {/* ── LEFT PANEL ── */}
          <div
            style={{
              background: '#0f1c38',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              paddingTop: 14,
            }}
          >
            <SpiralBar />

            {/* Hero image */}
            <div style={{ marginTop: 0 }}>
              <HeroImage month={cur.m} />
            </div>

            {/* Month + year label */}
            <div style={{ padding: '16px 22px 6px' }}>
              <div style={{
                fontSize: 11,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.4)',
                fontWeight: 400,
                marginBottom: 2,
              }}>
                {cur.y}
              </div>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 34,
                fontWeight: 700,
                color: '#fff',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}>
                {MONTHS[cur.m]}
              </div>
            </div>

            {/* Navigation */}
            <div style={{ display: 'flex', gap: 8, padding: '10px 22px 14px' }}>
              {[
                { label: '←', action: () => handleChangeMonth(-1), title: 'Previous month' },
                { label: '→', action: () => handleChangeMonth(1), title: 'Next month' },
                { label: 'Today', action: () => { setCur({ y: today.getFullYear(), m: today.getMonth() }) }, title: 'Go to today' },
              ].map(({ label, action, title }) => (
                <button
                  key={label}
                  onClick={action}
                  title={title}
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: '0.5px solid rgba(255,255,255,0.2)',
                    borderRadius: 8,
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: label === 'Today' ? 11 : 16,
                    padding: label === 'Today' ? '0 12px' : 0,
                    width: label === 'Today' ? 'auto' : 32,
                    height: 32,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    letterSpacing: label === 'Today' ? '0.04em' : 0,
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Notes area */}
            <div style={{ flex: 1, padding: '0 22px 22px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{
                fontSize: 10,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.35)',
                fontWeight: 500,
              }}>
                Monthly notes
              </div>
              <textarea
                value={monthNotes[monthKey] || ''}
                onChange={e => setMonthNotes(prev => ({ ...prev, [monthKey]: e.target.value }))}
                placeholder="Jot down your thoughts for this month…"
                style={{
                  flex: 1,
                  minHeight: 90,
                  background: 'rgba(255,255,255,0.06)',
                  border: '0.5px solid rgba(255,255,255,0.14)',
                  borderRadius: 8,
                  color: 'rgba(255,255,255,0.82)',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  lineHeight: 1.6,
                  padding: '10px 12px',
                  resize: 'none',
                  outline: 'none',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.3)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.14)'}
              />
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' }}>
                {selectionInfo}
              </div>
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div
            style={{
              padding: '26px 22px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 0,
            }}
          >
            {/* Weekday headers */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, marginBottom: 4 }}>
              {WEEKDAYS.map((d, i) => (
                <div
                  key={d}
                  style={{
                    textAlign: 'center',
                    fontSize: 10,
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: i >= 5 ? '#16a34a' : '#9ca3af',
                    paddingBottom: 8,
                  }}
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Days grid — flip animation wrapper */}
            <div
              style={{
                flex: 1,
                opacity: isFlipping ? 0 : 1,
                transform: isFlipping ? `translateY(${flipDir * -6}px)` : 'translateY(0)',
                transition: 'opacity 0.28s ease, transform 0.28s ease',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3 }}>
                {cells.map(({ date, other }, idx) => {
                  const isStart = !other && rangeStart && sameDay(date, rangeStart)
                  const isEnd = !other && rangeEnd && sameDay(date, rangeEnd)
                  const inRange = !other && lo && hi && date > lo && date < hi
                  const isToday = !other && sameDay(date, today)
                  const dk = toKey(date)
                  const hasNote = !other && !!monthNotes[dk]

                  return (
                    <DayCell
                      key={idx}
                      date={date}
                      other={other}
                      isToday={isToday}
                      isStart={!!isStart}
                      isEnd={!!isEnd}
                      inRange={!!inRange}
                      hasNote={hasNote}
                      onClick={() => handleDayClick(date)}
                      onEnter={() => setHovered(date)}
                      onLeave={() => setHovered(null)}
                    />
                  )
                })}
              </div>
            </div>

            {/* Range note panel */}
            <div
              style={{
                marginTop: 16,
                overflow: 'hidden',
                maxHeight: rangeStart && rangeEnd ? 120 : 0,
                opacity: rangeStart && rangeEnd ? 1 : 0,
                transition: 'max-height 0.3s ease, opacity 0.3s ease',
              }}
            >
              <div style={{
                padding: '12px 14px',
                background: '#f8f7f5',
                borderRadius: 10,
                border: '0.5px solid #e5e7eb',
              }}>
                <div style={{
                  fontSize: 12,
                  color: '#6b7280',
                  marginBottom: 8,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <span style={{
                    display: 'inline-block', width: 8, height: 8,
                    borderRadius: 2, background: '#1a2744',
                  }} />
                  {rangeStart && rangeEnd && `${formatDate(rangeStart <= rangeEnd ? rangeStart : rangeEnd)} → ${formatDate(rangeStart <= rangeEnd ? rangeEnd : rangeStart)}`}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <textarea
                    value={rangeNoteInput}
                    onChange={e => setRangeNoteInput(e.target.value)}
                    placeholder="Add a note for this date range…"
                    rows={2}
                    style={{
                      flex: 1,
                      background: '#fff',
                      border: '0.5px solid #d1d5db',
                      borderRadius: 8,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 12,
                      padding: '7px 10px',
                      resize: 'none',
                      outline: 'none',
                      color: '#1f2937',
                    }}
                    onFocus={e => e.target.style.borderColor = '#1a2744'}
                    onBlur={e => e.target.style.borderColor = '#d1d5db'}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <button
                      onClick={handleSaveRangeNote}
                      style={{
                        background: saved ? '#15803d' : '#1a2744',
                        border: 'none',
                        borderRadius: 8,
                        color: '#fff',
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 12,
                        fontWeight: 500,
                        padding: '7px 14px',
                        cursor: 'pointer',
                        transition: 'background 0.2s',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {saved ? '✓ Saved' : 'Save note'}
                    </button>
                    <button
                      onClick={handleClearSelection}
                      style={{
                        background: 'transparent',
                        border: '0.5px solid #d1d5db',
                        borderRadius: 8,
                        color: '#9ca3af',
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 11,
                        padding: '5px 10px',
                        cursor: 'pointer',
                      }}
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div style={{
              marginTop: 14,
              paddingTop: 12,
              borderTop: '0.5px solid #f3f4f6',
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '6px 16px',
            }}>
              {[
                { color: '#1a2744', label: 'Start / End', shape: 'square' },
                { color: '#bfdbfe', label: 'In range', shape: 'square' },
                { color: '#16a34a', label: 'Has note', shape: 'circle' },
                { color: '#2563eb', label: 'Today', shape: 'circle' },
                { color: '#15803d', label: 'Weekend', shape: 'square' },
              ].map(({ color, label, shape }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{
                    width: 10, height: 10,
                    borderRadius: shape === 'circle' ? '50%' : 3,
                    background: color,
                    flexShrink: 0,
                    display: 'inline-block',
                  }} />
                  <span style={{ fontSize: 11, color: '#9ca3af' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 640px) {
          .cal-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
