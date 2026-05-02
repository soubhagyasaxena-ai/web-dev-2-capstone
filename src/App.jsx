import React from 'react'
import { useSelector } from 'react-redux'
import { useStockData } from './hooks/useStockData'
import StatusBar     from './components/StatusBar'
import IndexStrip    from './components/IndexStrip'
import WatchlistTable from './components/WatchlistTable'
import MoversTable   from './components/MoversTable'

const s = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    overflow: 'hidden',
    background: 'var(--bg-primary)',
    animation: 'fadeIn 0.3s ease',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '6px 12px',
    borderBottom: '1px solid var(--border)',
    background: 'var(--bg-secondary)',
    flexShrink: 0,
  },
  logo: {
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    fontWeight: 600,
    color: 'var(--green)',
    letterSpacing: '0.1em',
  },
  subtitle: {
    fontSize: '11px',
    color: 'var(--text-muted)',
  },
  scroll: {
    flex: 1,
    overflowY: 'auto',
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 120,
    color: 'var(--text-muted)',
    fontSize: '12px',
    gap: 8,
  },
  error: {
    padding: '12px 16px',
    color: 'var(--red)',
    fontSize: '12px',
    borderBottom: '1px solid var(--border)',
    background: 'var(--red-dim)',
  },
  spinner: {
    display: 'inline-block',
    width: 10,
    height: 10,
    border: '1.5px solid var(--border-bright)',
    borderTop: '1.5px solid var(--green)',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
}

// Inject spinner keyframe
const styleEl = document.createElement('style')
styleEl.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`
document.head.appendChild(styleEl)

export default function App() {
  const { watchlist, indices, movers, loading, error, lastUpdated, isMock } = useStockData()

  return (
    <div style={s.app}>
      <div style={s.header}>
        <span style={s.logo}>▸ TERMINAL</span>
        <span style={s.subtitle}>Stock Dashboard</span>
        {loading && <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={s.spinner} />
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Fetching…</span>
        </div>}
      </div>

      <StatusBar lastUpdated={lastUpdated} isMock={isMock} />
      <IndexStrip indices={indices} />

      <div style={s.scroll}>
        {error && <div style={s.error}>⚠ {error}</div>}

        {!watchlist.length && loading ? (
          <div style={s.loading}>
            <span style={s.spinner} />
            Loading market data…
          </div>
        ) : (
          <>
            <WatchlistTable stocks={watchlist} />
            <MoversTable gainers={movers.gainers} losers={movers.losers} />
          </>
        )}
      </div>
    </div>
  )
}
