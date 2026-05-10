# Fear & Greed Index

A real-time dashboard for the [CNN Fear & Greed Index](https://alternative.me/crypto/fear-and-greed-index/), tracking cryptocurrency market sentiment with live data and 30-day history visualization.

![React](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue) ![Vite](https://img.shields.io/badge/Vite-8.0-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-4.0-cyan)

## Features

- **Live sentiment gauge** — visual meter from Extreme Fear (0) to Extreme Greed (100)
- **30-day history chart** — trend line with color-coded sentiment zones
- **Classification colors** — five sentiment tiers with intuitive red-to-green gradients
- **Educational panel** — explains what each sentiment level means
- **One-click refresh** — pull latest data from the API
- **Responsive** — works on desktop and mobile

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Language | TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 |
| Data | [Alternative.me API](https://api.alternative.me/fng/) |

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Type-check and production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── components/
│   ├── FearGreedGauge.tsx    # Semi-circular sentiment gauge
│   ├── HistoryChart.tsx      # 30-day trend chart
│   └── InfoPanel.tsx         # Sentiment classification guide
├── hooks/
│   └── useFearGreedIndex.ts  # Data fetching + state management
├── App.tsx                   # Main layout and routing
├── types.ts                  # TypeScript interfaces + color maps
└── main.tsx                  # Entry point
```

## Sentiment Scale

| Range | Classification | Color |
|-------|---------------|-------|
| 0 – 24 | Extreme Fear | Red |
| 25 – 49 | Fear | Orange |
| 50 | Neutral | Yellow |
| 51 – 74 | Greed | Lime |
| 75 – 100 | Extreme Greed | Green |

## Data Source

Data provided by the [Alternative.me Fear & Greed Index API](https://api.alternative.me/fng/). Updated daily.
