import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  watchlist: [],
  indices:   [],
  movers:    { gainers: [], losers: [] },
  lastUpdated: null,
  loading:   false,
  error:     null,
}

const stockSlice = createSlice({
  name: 'stocks',
  initialState,
  reducers: {
    setLoading(state, { payload }) {
      state.loading = payload
    },
    setError(state, { payload }) {
      state.error   = payload
      state.loading = false
    },
    setWatchlist(state, { payload }) {
      state.watchlist    = payload
      state.lastUpdated  = Date.now()
      state.loading      = false
      state.error        = null
    },
    setIndices(state, { payload }) {
      state.indices = payload
    },
    setMovers(state, { payload }) {
      state.movers = payload
    },
  },
})

export const { setLoading, setError, setWatchlist, setIndices, setMovers } = stockSlice.actions
export default stockSlice.reducer
