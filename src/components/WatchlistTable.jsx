import React, { useState, useRef, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { removeTicker, addTicker } from '../store/watchlistSlice'
import DayRangeBar from './DayRangeBar'
import { fmtPrice, fmtChange, fmtPct, fmtVol, colorClass } from '../api/format'

const COL = {
  ticker:  { label: 'Ticker',    w: 72 },
  price:   { label: 'Last',      w: 90,  align: 'right' },
  change:  { label: 'Chg',       w: 72,  align: 'right' },
  pct:     { label: 'Chg %',     w: 72,  align: 'right' },
  volume:  { label: 'Volume',    w: 80,  align: 'right' },
  vwap:    { label: 'VWAP',      w: 80,  align: 'right' },
  range:   { label: 'Day Range', w: 180 },
}

const s = {
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { position: 'sticky', top: 0, zIndex: 1 },
  th: (col) => ({
    padding: '4px 8px',
    fontSize: '10px',
    color: 'var(--text-muted)',
    fontWeight: 500,
    background: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border)',
    whiteSpace: 'nowrap',
    textAlign: col.align || 'left',
    width: col.w,
    letterSpacing: '0.05em',
    userSelect: 'none',
  }),
  tr: { borderBottom: '1px solid var(--border)', cursor: 'default', transition: 'background 0.1s' },
  td: (align) => ({
    padding: '5px 8px',
    fontSize: '12px',
    textAlign: align || 'left',
    whiteSpace: 'nowrap',
  }),
  ticker: { color: 'var(--text-primary)', fontWeight: 600 },
  up:     { color: 'var(--green)' },
  dn:     { color: 'var(--red)' },
  flat:   { color: 'var(--text-secondary)' },
  rmBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    fontSize: '14px',
    lineHeight: 1,
    padding: '0 4px',
    opacity: 0,
    transition: 'opacity 0.1s',
  },
  addRow: {
    display: 'flex',
    gap: 6,
    padding: '8px 10px',
    borderTop: '1px solid var(--border)',
  },
  input: {
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--border-bright)',
    borderRadius: 3,
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    padding: '3px 8px',
    width: 90,
    outline: 'none',
  },
  addBtn: {
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--border-bright)',
    borderRadius: 3,
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    padding: '3px 10px',
    cursor: 'pointer',
  },
  sectionHdr: {
    padding: '5px 10px',
    fontSize: '10px',
    color: 'var(--text-muted)',
    background: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
}

function StockRow({ stock }) {
  const dispatch  = useDispatch()
  const rowRef    = useRef()
  const prevPrice = useRef(stock.price)
  const cc        = colorClass(stock.changePct)

  // Flash row on price change
  useEffect(() => {
    if (stock.price !== prevPrice.current && rowRef.current) {
      const cls = stock.price > prevPrice.current ? 'flash-green' : 'flash-red'
      rowRef.current.classList.remove('flash-green', 'flash-red')
      void rowRef.current.offsetWidth
      rowRef.current.classList.add(cls)
    }
    prevPrice.current = stock.price
  }, [stock.price])

  return (
    <tr
      ref={rowRef}
      style={s.tr}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--bg-hover)'
        e.currentTarget.querySelector('.rm-btn').style.opacity = '1'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = ''
        e.currentTarget.querySelector('.rm-btn').style.opacity = '0'
      }}
    >
      <td style={s.td()}>
        <button
          className="rm-btn"
          style={s.rmBtn}
          title={`Remove ${stock.ticker}`}
          onClick={() => dispatch(removeTicker(stock.ticker))}
        >×</button>
        <span style={s.ticker}>{stock.ticker}</span>
      </td>
      <td style={{ ...s.td('right'), ...s.ticker }}>{fmtPrice(stock.price)}</td>
      <td style={{ ...s.td('right'), ...(cc === 'up' ? s.up : cc === 'dn' ? s.dn : s.flat) }}>
        {fmtChange(stock.change)}
      </td>
      <td style={{ ...s.td('right'), ...(cc === 'up' ? s.up : cc === 'dn' ? s.dn : s.flat) }}>
        {fmtPct(stock.changePct)}
      </td>
      <td style={{ ...s.td('right'), color: 'var(--text-secondary)' }}>{fmtVol(stock.volume)}</td>
      <td style={{ ...s.td('right'), color: 'var(--text-secondary)' }}>{fmtPrice(stock.vwap)}</td>
      <td style={s.td()}>
        <DayRangeBar low={stock.low} high={stock.high} price={stock.price} />
      </td>
    </tr>
  )
}

export default function WatchlistTable({ stocks }) {
  const dispatch  = useDispatch()
  const [input, setInput] = useState('')

  function handleAdd(e) {
    e.preventDefault()
    if (input.trim()) {
      dispatch(addTicker(input.trim().toUpperCase()))
      setInput('')
    }
  }

  return (
    <div>
      <div style={s.sectionHdr}>Watchlist</div>
      <div style={{ overflowX: 'auto' }}>
        <table style={s.table}>
          <thead style={s.thead}>
            <tr>
              {Object.entries(COL).map(([key, col]) => (
                <th key={key} style={s.th(col)}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stocks.map((stock) => (
              <StockRow key={stock.ticker} stock={stock} />
            ))}
            {stocks.length === 0 && (
              <tr>
                <td colSpan={7} style={{ ...s.td(), color: 'var(--text-muted)', padding: '12px 10px' }}>
                  No stocks in watchlist. Add one below.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div style={s.addRow}>
        <input
          style={s.input}
          value={input}
          onChange={(e) => setInput(e.target.value.toUpperCase())}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd(e)}
          placeholder="TICKER"
          maxLength={5}
        />
        <button style={s.addBtn} onClick={handleAdd}>+ Add</button>
      </div>
    </div>
  )
}
