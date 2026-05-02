import { useDispatch, useSelector } from 'react-redux'
import { fetchSnapshots, fetchIndices, fetchMovers, getMockData } from '../api/polygon'
import { setLoading, setError, setWatchlist, setIndices, setMovers } from '../store/stockSlice'
import { usePolling } from './usePolling'

const HAS_API_KEY = !!import.meta.env.VITE_POLYGON_API_KEY &&
  import.meta.env.VITE_POLYGON_API_KEY !== 'your_polygon_api_key_here'

export function useStockData() {
  const dispatch  = useDispatch()
  const tickers   = useSelector((s) => s.watchlist.tickers)
  const stockState = useSelector((s) => s.stocks)

  async function refresh() {
    dispatch(setLoading(true))
    try {
      if (!HAS_API_KEY) {
        // Use mock data when no API key configured
        await new Promise((r) => setTimeout(r, 400))   // simulate network
        const mock = getMockData()
        dispatch(setWatchlist(mock.watchlist))
        dispatch(setIndices(mock.indices))
        dispatch(setMovers(mock.movers))
        return
      }

      const [watchlist, indices, movers] = await Promise.all([
        fetchSnapshots(tickers),
        fetchIndices(),
        fetchMovers(),
      ])
      dispatch(setWatchlist(watchlist))
      dispatch(setIndices(indices))
      dispatch(setMovers(movers))
    } catch (err) {
      dispatch(setError(err.message || 'Fetch failed'))
    }
  }

  // Poll every 30s; re-run when watchlist tickers change
  usePolling(refresh, 30000, [tickers.join(',')])

  return { ...stockState, isMock: !HAS_API_KEY }
}
