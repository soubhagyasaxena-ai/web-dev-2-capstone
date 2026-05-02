import { useDispatch, useSelector } from 'react-redux'
import { addTicker, removeTicker } from '../store/watchlistSlice'

export function useWatchlist() {
  const dispatch = useDispatch()
  const tickers  = useSelector((s) => s.watchlist.tickers)

  return {
    tickers,
    add:    (t) => dispatch(addTicker(t)),
    remove: (t) => dispatch(removeTicker(t)),
  }
}
