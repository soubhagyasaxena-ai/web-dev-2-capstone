import React from 'react'
import { fmtPrice, fmtPct } from '../api/format'

const styles = {
  strip: {
    display: 'flex',
    gap: 0,
    borderBottom: '1px solid var(--border)',
    overflowX: 'auto',
  },
  item: {
    display: 'flex',
    flexDirection: 'column',
    padding: '6px 16px',
    borderRight: '1px solid var(--border)',
    minWidth: 110,
    cursor: 'default',
    transition: 'background 0.15s',
  },
  name:  { fontSize: '10px', color: 'var(--text-muted)', marginBottom: 2 },
  price: { fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' },
  pct:   (n) => ({ fontSize: '11px', color: n >= 0 ? 'var(--green)' : 'var(--red)' }),
}

export default function IndexStrip({ indices }) {
  if (!indices?.length) return null

  return (
    <div style={styles.strip}>
      {indices.map((idx) => (
        <div
          key={idx.ticker}
          style={styles.item}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = '')}
        >
          <span style={styles.name}>{idx.name || idx.ticker}</span>
          <span style={styles.price}>{fmtPrice(idx.price)}</span>
          <span style={styles.pct(idx.changePct)}>{fmtPct(idx.changePct)}</span>
        </div>
      ))}
    </div>
  )
}
