import { useEffect, useState } from 'react';
import type { FearGreedHistory } from '../types';
import { SENTIMENT_COLORS } from '../types';
import { fetchHistory } from '../hooks/useFearGreedIndex';

interface HistoryChartProps {
  currentValue: number;
  currentClassification: string;
}

const CHART_W = 800;
const CHART_H = 250;
const CHART_PAD = { top: 20, right: 20, bottom: 40, left: 50 };

export default function HistoryChart({ currentValue, currentClassification }: HistoryChartProps) {
  const [history, setHistory] = useState<FearGreedHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory(30)
      .then((data) => setHistory(data.reverse()))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-gray-400">Loading history...</div>
      </div>
    );
  }

  if (history.length === 0) return null;

  const plotW = CHART_W - CHART_PAD.left - CHART_PAD.right;
  const plotH = CHART_H - CHART_PAD.top - CHART_PAD.bottom;

  const points = history.map((d, i) => ({
    x: CHART_PAD.left + (i / (history.length - 1)) * plotW,
    y: CHART_PAD.top + plotH - (d.value / 100) * plotH,
    value: d.value,
    classification: d.value_classification,
    timestamp: d.timestamp,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  // Fill path
  const fillPath = `${linePath} L ${points[points.length - 1].x} ${CHART_PAD.top + plotH} L ${points[0].x} ${CHART_PAD.top + plotH} Z`;

  // Y-axis labels
  const yLabels = [0, 25, 50, 75, 100];

  // Color gradient based on classification
  const color = SENTIMENT_COLORS[currentClassification] || '#888';

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} className="w-full h-auto min-w-[600px]">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.25} />
            <stop offset="100%" stopColor={color} stopOpacity={0.02} />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {yLabels.map((v) => {
          const y = CHART_PAD.top + plotH - (v / 100) * plotH;
          return (
            <g key={v}>
              <line x1={CHART_PAD.left} y1={y} x2={CHART_W - CHART_PAD.right} y2={y} stroke="#e5e7eb" strokeWidth={1} strokeDasharray="4,4" />
              <text x={CHART_PAD.left - 8} y={y + 4} textAnchor="end" className="text-xs" fill="#9ca3af">
                {v}
              </text>
            </g>
          );
        })}

        {/* Fill area */}
        <path d={fillPath} fill="url(#areaGrad)" />

        {/* Line */}
        <path d={linePath} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />

        {/* Data points (show every 3rd to avoid clutter) */}
        {points
          .filter((_, i) => i % 3 === 0 || i === points.length - 1)
          .map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="#fff" stroke={color} strokeWidth={2} />
          ))}

        {/* Current value indicator */}
        {points.length > 0 && (
          <>
            <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r={6} fill={color} stroke="#fff" strokeWidth={2} />
            <text x={points[points.length - 1].x} y={points[points.length - 1].y - 10} textAnchor="middle" className="text-xs font-bold" fill={color}>
              {points[points.length - 1].value}
            </text>
          </>
        )}
      </svg>
    </div>
  );
}