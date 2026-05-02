# Stock Terminal Dashboard

A compact, terminal-style stock market dashboard built with React + Redux Toolkit.

## Stack
- **React 18** + **Vite**
- **Redux Toolkit** for state management
- **Polygon.io** for market data (free tier supported)
- **JetBrains Mono** font for the terminal aesthetic

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up your API key
cp .env.example .env
# Edit .env and add your Polygon.io API key
# Get a free key at https://polygon.io

# 3. Run the dev server
npm run dev
```

> **No API key?** The dashboard runs on mock data out of the box. Just run `npm run dev` and you'll see sample data.

## Project Structure

```
src/
├── components/
│   ├── StatusBar.jsx      # Market status, clock, last update
│   ├── IndexStrip.jsx     # Major indices (SPY, QQQ, DIA, IWM)
│   ├── WatchlistTable.jsx # Main stock table with add/remove
│   ├── MoversTable.jsx    # Top gainers and losers
│   ├── DayRangeBar.jsx    # Visual day range indicator
│   └── Sparkline.jsx      # Canvas-based mini chart
├── hooks/
│   ├── useStockData.js    # Main data orchestration hook
│   ├── usePolling.js      # Auto-refresh interval hook
│   └── useWatchlist.js    # Watchlist CRUD hook
├── api/
│   ├── polygon.js         # Polygon.io API + mock data
│   └── format.js          # Number formatting utilities
├── store/
│   ├── store.js           # Redux store
│   ├── stockSlice.js      # Price/market data slice
│   └── watchlistSlice.js  # Watchlist slice (persisted to localStorage)
├── App.jsx
├── main.jsx
└── index.css
```

## Features
- Live price data with 30-second polling
- Row flash animation on price change (green/red)
- Persistent watchlist via localStorage
- Add / remove tickers from watchlist
- Day range bar showing price position within session
- Top gainers and losers panel
- Market open/closed indicator with ET clock
- Works without API key (mock data mode)

## API Rate Limits (Polygon Free Tier)
- 5 API calls per minute
- 15-minute delayed data
- Upgrade to a paid plan for real-time data

## Build for Production

```bash
npm run build
# Output in /dist — deploy to Vercel, Netlify, etc.
```
