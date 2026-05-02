import React from 'react'

export default function DayRangeBar({ low, high, price, width = 80 }) {
  if (!low || !high || low === high) return <span style={{ color: 'var(--text-muted)' }}>—</span>

  const pct = Math.min(100, Math.max(0, ((price - low) / (high - low)) * 100))
  const up  = price >= (low + high) / 2

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '10px' }}>
      <span style={{ color: 'var(--text-muted)', minWidth: 34 }}>{low.toFixed(0)}</span>
      <div style={{
        position: 'relative',
        width,
        height: 4,
        background: 'var(--bg-tertiary)',
        borderRadius: 2,
        flex: '0 0 auto',
      }}>
        <div style={{
          position: 'absolute',
          left: 0,
          width: `${pct}%`,
          height: '100%',
          background: up ? 'var(--green)' : 'var(--red)',
          borderRadius: 2,
          transition: 'width 0.4s ease',
        }} />
      </div>
      <span style={{ color: 'var(--text-muted)', minWidth: 34 }}>{high.toFixed(0)}</span>
    </div>
  )
}
