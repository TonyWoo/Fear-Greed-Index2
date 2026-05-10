import { useFearGreedIndex } from './hooks/useFearGreedIndex';
import FearGreedGauge from './components/FearGreedGauge';
import HistoryChart from './components/HistoryChart';
import InfoPanel from './components/InfoPanel';

export default function App() {
  const { data, loading, error, refetch } = useFearGreedIndex();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-tight">Fear & Greed Index</h1>
              <p className="text-xs text-gray-500">CNN Market Sentiment Tracker</p>
            </div>
          </div>
          <button
            onClick={refetch}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 bg-white hover:bg-gray-50 active:scale-95 transition-all disabled:opacity-50 shadow-sm"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Loading
              </span>
            ) : (
              'Refresh'
            )}
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm text-center">
            {error}
          </div>
        )}

        {loading && !data && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 rounded-full border-4 border-gray-200 border-t-blue-500 animate-spin mb-4" />
            <p className="text-gray-500">Loading Fear & Greed Index...</p>
          </div>
        )}

        {data && (
          <>
            {/* Gauge */}
            <section className="mb-10">
              <FearGreedGauge value={data.value} classification={data.value_classification} timestamp={data.timestamp} />
            </section>

            {/* History chart */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                30-Day History
              </h2>
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <HistoryChart currentValue={data.value} currentClassification={data.value_classification} />
              </div>
            </section>

            {/* Info panel */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Understanding the Index
              </h2>
              <InfoPanel />
            </section>
          </>
        )}

        {/* About section */}
        {data && (
          <section className="text-center py-8 border-t border-gray-200 mt-8">
            <p className="text-xs text-gray-400">
              Data source: CNN Fear & Greed Index via Alternative.me API &nbsp;|&nbsp;
              Updated daily
            </p>
          </section>
        )}
      </main>
    </div>
  );
}