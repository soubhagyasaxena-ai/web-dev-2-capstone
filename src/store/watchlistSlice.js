import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'stock_watchlist_tickers'

const defaultTickers = ['AAPL', 'MSFT', 'NVDA', 'GOOGL', 'META', 'AMZN', 'TSLA', 'AVGO']

function load() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : defaultTickers
  } catch {
    return defaultTickers
  }
}

function save(tickers) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tickers)) } catch {}
}

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: { tickers: load() },
  reducers: {
    addTicker(state, { payload }) {
      const t = payload.toUpperCase().trim()
      if (t && !state.tickers.includes(t)) {
        state.tickers.push(t)
        save(state.tickers)
      }
    },
    removeTicker(state, { payload }) {
      state.tickers = state.tickers.filter((t) => t !== payload)
      save(state.tickers)
    },
    reorderTickers(state, { payload }) {
      state.tickers = payload
      save(state.tickers)
    },
  },
})

export const { addTicker, removeTicker, reorderTickers } = watchlistSlice.actions
export default watchlistSlice.reducer
