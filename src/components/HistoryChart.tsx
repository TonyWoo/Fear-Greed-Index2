import { useEffect, useState } from 'react';
import type { FearGreedHistory } from '../types';
import { fetchHistory } from '../hooks/useFearGreedIndex';

interface HistoryChartProps {
  currentValue: number;
  currentClassification: string;
}

const W = 900;
const H = 280;
const PAD = { top: 24, right: 24, bottom: 48, left: 48 };

const ZONES = [
  { label: 'Extreme Greed', y0: 75, y1: 100, color: '#3cb878', bg: 'rgba(60,184,120,0.08)' },
  { label: 'Greed', y0: 51, y1: 74, color: '#93c54b', bg: 'rgba(147,197,75,0.06)' },
  { label: 'Neutral', y0: 46, y1: 55, color: '#f9d423', bg: 'rgba(249,212,35,0.04)' },
  { label: 'Fear', y0: 25, y1: 49, color: '#f7931a', bg: 'rgba(247,147,26,0.06)' },
  { label: 'Extreme Fear', y0: 0, y1: 24, color: '#ea3943', bg: 'rgba(234,57,67,0.08)' },
];

function yPos(v: number, plotH: number) {
  return PAD.top + plotH - (v / 100) * plotH;
}

function fmtDate(ts: string) {
  const d = new Date(parseInt(ts) * 1000);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export default function HistoryChart({ currentValue, currentClassification }: HistoryChartProps) {
  const [history, setHistory] = useState<FearGreedHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    fetchHistory(30)
      .then((data) => setHistory(data.reverse()))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-gray-400 text-sm">Loading history...</div>
      </div>
    );
  }

  if (history.length === 0) return null;

  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const points = history.map((d, i) => ({
    x: PAD.left + (i / Math.max(history.length - 1, 1)) * plotW,
    y: yPos(Number(d.value), plotH),
    value: Number(d.value),
    classification: d.value_classification,
    timestamp: d.timestamp,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${PAD.top + plotH} L ${points[0].x.toFixed(1)} ${PAD.top + plotH} Z`;

  // Smooth step for x-axis labels (show ~7 dates)
  const labelInterval = Math.max(1, Math.floor(history.length / 7));

  // Color for the line — based on latest classification but we use a consistent blue
  const lineColor = '#3b82f6';
  const areaGrad = 'areaGrad';

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto min-w-[600px]">
        <defs>
          <linearGradient id={areaGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lineColor} stopOpacity={0.2} />
            <stop offset="100%" stopColor={lineColor} stopOpacity={0.02} />
          </linearGradient>
        </defs>

        {/* Sentiment zone backgrounds */}
        {ZONES.map((z) => (
          <rect
            key={z.label}
            x={PAD.left}
            y={yPos(z.y1, plotH)}
            width={plotW}
            height={yPos(z.y0, plotH) - yPos(z.y1, plotH)}
            fill={z.bg}
          />
        ))}

        {/* Zone labels */}
        {ZONES.filter((_, i) => i % 2 === 0).map((z) => {
          const y = yPos((z.y0 + z.y1) / 2, plotH);
          return (
            <text
              key={`zl-${z.label}`}
              x={PAD.left + plotW + 2}
              y={y}
              fontSize={9}
              fill={z.color}
              opacity={0.5}
              dominantBaseline="middle"
            >
              {z.label === 'Extreme Fear' ? 'E.Fear' :
               z.label === 'Extreme Greed' ? 'E.Greed' : z.label}
            </text>
          );
        })}

        {/* Horizontal grid lines */}
        {[0, 25, 50, 75, 100].map((v) => {
          const y = yPos(v, plotH);
          return (
            <g key={`grid-${v}`}>
              <line x1={PAD.left} y1={y} x2={PAD.left + plotW} y2={y}
                stroke={v === 50 ? '#d1d5db' : '#f3f4f6'} strokeWidth={v === 50 ? 1.5 : 1}
                strokeDasharray={v === 50 ? undefined : '4,4'} />
              <text x={PAD.left - 6} y={y + 3} textAnchor="end" fontSize={10} fill="#9ca3af">
                {v}
              </text>
            </g>
          );
        })}

        {/* X-axis date labels */}
        {history.map((d, i) => {
          if (i % labelInterval !== 0 && i !== history.length - 1) return null;
          const x = PAD.left + (i / Math.max(history.length - 1, 1)) * plotW;
          return (
            <text key={`dt-${i}`} x={x} y={H - 16} textAnchor="middle" fontSize={10} fill="#9ca3af">
              {fmtDate(d.timestamp)}
            </text>
          );
        })}

        {/* X-axis line */}
        <line x1={PAD.left} y1={PAD.top + plotH} x2={PAD.left + plotW} y2={PAD.top + plotH}
          stroke="#e5e7eb" strokeWidth={1} />

        {/* Area fill */}
        <path d={areaPath} fill={`url(#${areaGrad})`} />

        {/* Line */}
        <path d={linePath} fill="none" stroke={lineColor} strokeWidth={2.5}
          strokeLinejoin="round" strokeLinecap="round" />

        {/* Data dots */}
        {points.map((p, i) => {
          if (i % 3 !== 0 && i !== points.length - 1) return null;
          const isHover = hovered === i;
          return (
            <g key={`dot-${i}`}>
              {isHover && (
                <circle cx={p.x} cy={p.y} r={18} fill="rgba(59,130,246,0.1)" />
              )}
              <circle cx={p.x} cy={p.y} r={isHover ? 6 : 4}
                fill="#fff" stroke={lineColor} strokeWidth={2}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="cursor-pointer transition-all duration-150"
              />
              {isHover && (
                <g>
                  <rect x={p.x - 32} y={p.y - 32} width={64} height={24} rx={6}
                    fill="#1f2937" />
                  <text x={p.x} y={p.y - 16} textAnchor="middle" fontSize={11}
                    fill="#fff" fontWeight={600}>
                    {p.value}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Current value highlight (last point) */}
        {points.length > 0 && (
          <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y}
            r={6} fill={lineColor} stroke="#fff" strokeWidth={2.5} />
        )}
      </svg>
    </div>
  );
}
