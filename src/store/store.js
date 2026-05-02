import { configureStore } from '@reduxjs/toolkit'
import stockReducer    from './stockSlice'
import watchlistReducer from './watchlistSlice'

export const store = configureStore({
  reducer: {
    stocks:    stockReducer,
    watchlist: watchlistReducer,
  },
})
