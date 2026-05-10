import { useState } from 'react';
import { useFearGreedIndex } from './hooks/useFearGreedIndex';
import FearGreedGauge from './components/FearGreedGauge';
import Gauge3D from './components/Gauge3D';
import HistoryChart from './components/HistoryChart';
import InfoPanel from './components/InfoPanel';

export default function App() {
  const { data, loading, error, refetch } = useFearGreedIndex();
  const [view3D, setView3D] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/70 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-tight">Fear & Greed Index</h1>
              <p className="text-[11px] text-gray-400">CNN Market Sentiment Tracker</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {data && (
              <span className="text-xs text-gray-400 hidden sm:inline">
                Updated {new Date(parseInt(data.timestamp) * 1000).toLocaleDateString()}
              </span>
            )}
            {data && (
              <button
                onClick={() => setView3D(!view3D)}
                className="px-3 py-2 text-xs font-medium rounded-lg border border-gray-200 bg-white hover:bg-gray-50 active:scale-95 transition-all shadow-sm"
                title={view3D ? 'Switch to 2D' : 'Switch to 3D'}
              >
                {view3D ? '2D' : '3D'}
              </button>
            )}
            <button
              onClick={refetch}
              disabled={loading}
              className="px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 bg-white hover:bg-gray-50 active:scale-95 transition-all disabled:opacity-50 shadow-sm"
            >
              {loading ? (
                <span className="flex items-center gap-1.5">
                  <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Loading
                </span>
              ) : 'Refresh'}
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm text-center">
            {error}
          </div>
        )}

        {loading && !data && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-14 h-14 rounded-full border-4 border-gray-100 border-t-blue-500 animate-spin mb-4" />
            <p className="text-sm text-gray-400">Loading Fear & Greed Index...</p>
          </div>
        )}

        {data && (
          <>
            {/* Gauge */}
            <section className="mb-12">
              {view3D ? (
                <Gauge3D value={Number(data.value)} classification={data.value_classification} />
              ) : (
                <FearGreedGauge value={Number(data.value)} classification={data.value_classification} timestamp={data.timestamp} />
              )}
            </section>

            {/* History */}
            <section className="mb-12">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
                30-Day History
              </h2>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <HistoryChart currentValue={Number(data.value)} currentClassification={data.value_classification} />
              </div>
            </section>

            {/* Info */}
            <section className="mb-10">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Understanding the Index
              </h2>
              <InfoPanel />
            </section>
          </>
        )}

        {/* Footer */}
        {data && (
          <section className="text-center py-6 border-t border-gray-100 mt-8">
            <p className="text-[11px] text-gray-300">
              Data source: CNN Fear & Greed Index via Alternative.me API &nbsp;|&nbsp; Updated daily
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
