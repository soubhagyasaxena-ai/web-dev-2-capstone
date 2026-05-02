import axios from 'axios'

const API_KEY = import.meta.env.VITE_POLYGON_API_KEY
const BASE = 'https://api.polygon.io'

const client = axios.create({ baseURL: BASE })

// ── Snapshots (price, change, volume) for a list of tickers ──
export async function fetchSnapshots(tickers) {
  const joined = tickers.join(',')
  const { data } = await client.get('/v2/snapshot/locale/us/markets/stocks/tickers', {
    params: { tickers: joined, apiKey: API_KEY },
  })
  return (data.tickers || []).map(transformSnapshot)
}

// ── Previous close for a single ticker (for day range) ──
export async function fetchPrevClose(ticker) {
  const { data } = await client.get(`/v2/aggs/ticker/${ticker}/prev`, {
    params: { apiKey: API_KEY },
  })
  const r = data.results?.[0]
  return r ? { open: r.o, high: r.h, low: r.l, close: r.c, volume: r.v } : null
}

// ── Intraday bars for sparkline (last 1 day, 5-min bars) ──
export async function fetchIntradayBars(ticker) {
  const today = new Date().toISOString().split('T')[0]
  const { data } = await client.get(
    `/v2/aggs/ticker/${ticker}/range/5/minute/${today}/${today}`,
    { params: { adjusted: true, sort: 'asc', limit: 100, apiKey: API_KEY } }
  )
  return (data.results || []).map((b) => ({ time: b.t, value: b.c }))
}

// ── Market indices via ticker symbols ──
export async function fetchIndices() {
  const symbols = ['SPY', 'QQQ', 'DIA', 'IWM']
  const snapshots = await fetchSnapshots(symbols)
  const labelMap = { SPY: 'S&P 500', QQQ: 'NASDAQ', DIA: 'DOW', IWM: 'Russell 2K' }
  return snapshots.map((s) => ({ ...s, name: labelMap[s.ticker] || s.ticker }))
}

// ── Movers (gainers + losers) ──
export async function fetchMovers() {
  const [gainers, losers] = await Promise.all([
    client.get('/v2/snapshot/locale/us/markets/stocks/gainers', { params: { apiKey: API_KEY } }),
    client.get('/v2/snapshot/locale/us/markets/stocks/losers',  { params: { apiKey: API_KEY } }),
  ])
  return {
    gainers: (gainers.data.tickers || []).slice(0, 5).map(transformSnapshot),
    losers:  (losers.data.tickers  || []).slice(0, 5).map(transformSnapshot),
  }
}

// ── Transform raw Polygon snapshot into a flat object ──
function transformSnapshot(raw) {
  const day  = raw.day   || {}
  const prev = raw.prevDay || {}
  const last = raw.lastTrade || {}

  const price  = day.c  || last.p || 0
  const change = price - (prev.c || 0)
  const pct    = prev.c ? (change / prev.c) * 100 : 0

  return {
    ticker:    raw.ticker,
    price:     price,
    change:    change,
    changePct: pct,
    volume:    day.v   || 0,
    vwap:      day.vw  || 0,
    open:      day.o   || 0,
    high:      day.h   || 0,
    low:       day.l   || 0,
    prevClose: prev.c  || 0,
  }
}

// ── Mock data (used when no API key is set) ──
export function getMockData() {
  return {
    watchlist: [
      { ticker:'AAPL',  price:178.23, change:+1.42,  changePct:+0.80, volume:52300000, high:179.40, low:176.10, prevClose:176.81, open:177.00, vwap:178.10 },
      { ticker:'MSFT',  price:412.67, change:+4.88,  changePct:+1.20, volume:21100000, high:414.50, low:409.00, prevClose:407.79, open:409.50, vwap:412.20 },
      { ticker:'NVDA',  price:882.50, change:+22.10, changePct:+2.57, volume:44700000, high:892.00, low:860.00, prevClose:860.40, open:863.00, vwap:875.00 },
      { ticker:'GOOGL', price:171.84, change:-0.76,  changePct:-0.44, volume:18900000, high:173.10, low:170.20, prevClose:172.60, open:172.20, vwap:171.60 },
      { ticker:'META',  price:490.32, change:+8.34,  changePct:+1.73, volume:15600000, high:493.00, low:484.00, prevClose:481.98, open:484.50, vwap:489.00 },
      { ticker:'AMZN',  price:184.10, change:-1.20,  changePct:-0.65, volume:31400000, high:186.80, low:182.50, prevClose:185.30, open:185.00, vwap:184.50 },
      { ticker:'TSLA',  price:172.45, change:-4.90,  changePct:-2.76, volume:97800000, high:178.00, low:169.00, prevClose:177.35, open:177.00, vwap:173.20 },
      { ticker:'AVGO',  price:1340.20,change:+18.60, changePct:+1.41, volume:6200000,  high:1352.00,low:1320.00,prevClose:1321.60,open:1323.00,vwap:1338.00 },
    ],
    indices: [
      { ticker:'SPY',  name:'S&P 500',   price:521.24, changePct:+0.72 },
      { ticker:'QQQ',  name:'NASDAQ',    price:440.10, changePct:+1.10 },
      { ticker:'DIA',  name:'DOW',       price:388.91, changePct:+0.38 },
      { ticker:'IWM',  name:'Russell 2K',price:198.75, changePct:-0.21 },
    ],
    movers: {
      gainers: [
        { ticker:'SMCI', price:48.30,  changePct:+12.40, volume:88200000 },
        { ticker:'PLTR', price:22.90,  changePct:+8.70,  volume:112000000 },
        { ticker:'ARM',  price:131.50, changePct:+6.20,  volume:30400000 },
      ],
      losers: [
        { ticker:'COIN', price:210.80, changePct:-9.30, volume:22100000 },
        { ticker:'SNAP', price:11.20,  changePct:-7.80, volume:44500000 },
        { ticker:'RIVN', price:12.44,  changePct:-5.60, volume:36800000 },
      ],
    },
  }
}
