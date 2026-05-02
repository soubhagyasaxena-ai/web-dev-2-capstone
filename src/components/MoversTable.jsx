import React from 'react'
import { fmtPrice, fmtPct, fmtVol } from '../api/format'

const s = {
  wrap: { display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: '1px solid var(--border)' },
  half: { borderRight: '1px solid var(--border)' },
  sectionHdr: (color) => ({
    padding: '5px 10px',
    fontSize: '10px',
    color,
    background: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  }),
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    padding: '4px 8px',
    fontSize: '10px',
    color: 'var(--text-muted)',
    background: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border)',
    textAlign: 'left',
    letterSpacing: '0.05em',
    fontWeight: 500,
  },
  tr: { borderBottom: '1px solid var(--border)', transition: 'background 0.1s', cursor: 'default' },
  td: (align) => ({ padding: '5px 8px', fontSize: '12px', textAlign: align || 'left', whiteSpace: 'nowrap' }),
  up: { color: 'var(--green)', textAlign: 'right' },
  dn: { color: 'var(--red)',   textAlign: 'right' },
  bar: (pct, up) => ({
    display: 'inline-block',
    width: Math.min(60, Math.abs(pct) * 4),
    height: 4,
    background: up ? 'var(--green)' : 'var(--red)',
    borderRadius: 2,
    verticalAlign: 'middle',
    marginLeft: 4,
    opacity: 0.7,
  }),
}

function MoverRow({ stock, up }) {
  return (
    <tr
      style={s.tr}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-hover)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = '')}
    >
      <td style={{ ...s.td(), color: 'var(--text-primary)', fontWeight: 600 }}>{stock.ticker}</td>
      <td style={{ ...s.td('right'), color: 'var(--text-secondary)' }}>{fmtPrice(stock.price)}</td>
      <td style={up ? s.up : s.dn}>
        {fmtPct(stock.changePct)}
        <span style={s.bar(stock.changePct, up)} />
      </td>
      <td style={{ ...s.td('right'), color: 'var(--text-muted)' }}>{fmtVol(stock.volume)}</td>
    </tr>
  )
}

function HalfTable({ title, stocks, up }) {
  return (
    <div style={up ? s.half : {}}>
      <div style={s.sectionHdr(up ? 'var(--green)' : 'var(--red)')}>
        {up ? '▲ ' : '▼ '}{title}
      </div>
      <table style={s.table}>
        <thead>
          <tr>
            <th style={s.th}>Ticker</th>
            <th style={{ ...s.th, textAlign: 'right' }}>Last</th>
            <th style={{ ...s.th, textAlign: 'right' }}>Chg %</th>
            <th style={{ ...s.th, textAlign: 'right' }}>Vol</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((s) => <MoverRow key={s.ticker} stock={s} up={up} />)}
          {stocks.length === 0 && (
            <tr><td colSpan={4} style={{ padding: '10px', color: 'var(--text-muted)' }}>—</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default function MoversTable({ gainers = [], losers = [] }) {
  return (
    <div style={s.wrap}>
      <HalfTable title="Top Gainers" stocks={gainers} up={true} />
      <HalfTable title="Top Losers"  stocks={losers}  up={false} />
    </div>
  )
}
