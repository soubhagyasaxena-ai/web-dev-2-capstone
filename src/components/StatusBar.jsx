import React, { useState, useEffect } from 'react'

const styles = {
  bar: {
    display: 'flex',
    gap: '20px',
    padding: '6px 12px',
    borderBottom: '1px solid var(--border)',
    fontSize: '11px',
    color: 'var(--text-secondary)',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  dot: (open) => ({
    display: 'inline-block',
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: open ? 'var(--green)' : 'var(--red)',
    marginRight: 5,
    verticalAlign: 'middle',
  }),
  label: { color: 'var(--text-primary)', fontWeight: 500 },
  right: { marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '11px' },
  mock: {
    marginLeft: 'auto',
    fontSize: '10px',
    color: 'var(--amber)',
    border: '1px solid var(--amber)',
    padding: '1px 6px',
    borderRadius: 3,
  },
}

function isMarketOpen() {
  const now = new Date()
  const et  = new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' }))
  const day = et.getDay()
  const h   = et.getHours()
  const m   = et.getMinutes()
  const mins = h * 60 + m
  return day >= 1 && day <= 5 && mins >= 570 && mins < 960  // 9:30–16:00 ET
}

export default function StatusBar({ lastUpdated, isMock }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const open = isMarketOpen()
  const etTime = time.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour12: false })
  const updatedAgo = lastUpdated
    ? `${Math.round((Date.now() - lastUpdated) / 1000)}s ago`
    : '—'

  return (
    <div style={styles.bar}>
      <span>
        <span style={styles.dot(open)} />
        <span style={{ color: open ? 'var(--green)' : 'var(--red)', fontWeight: 500 }}>
          {open ? 'MARKET OPEN' : 'MARKET CLOSED'}
        </span>
      </span>
      <span>ET <span style={styles.label}>{etTime}</span></span>
      <span>Updated <span style={styles.label}>{updatedAgo}</span></span>
      <span>Delay <span style={styles.label}>15 min</span></span>
      {isMock && <span style={styles.mock}>MOCK DATA — add API key to .env</span>}
    </div>
  )
}
