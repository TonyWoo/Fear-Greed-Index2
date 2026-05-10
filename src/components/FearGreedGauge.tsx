import { SENTIMENT_COLORS, SENTIMENT_BG, SENTIMENT_TEXT } from '../types';

interface GaugeProps {
  value: number;
  classification: string;
  timestamp: string;
}

const CX = 200;
const CY = 170;
const RADIUS = 130;
const ARC_W = 24;
const GAP = 2;

const SEGMENTS = [
  { label: 'Extreme Fear', start: 0, end: 24, color: '#ea3943' },
  { label: 'Fear', start: 25, end: 49, color: '#f7931a' },
  { label: 'Neutral', start: 50, end: 50, color: '#f9d423' },
  { label: 'Greed', start: 51, end: 74, color: '#93c54b' },
  { label: 'Extreme Greed', start: 75, end: 100, color: '#3cb878' },
];

const START = Math.PI;
const END = 2 * Math.PI;

function v2a(v: number) {
  return START + (v / 100) * (END - START);
}

function polar(a: number, r: number) {
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) };
}

function arcPath(a1: number, a2: number, r: number): string {
  const p1 = polar(a1, r);
  const p2 = polar(a2, r);
  const large = a2 - a1 > Math.PI ? 1 : 0;
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 1 ${p2.x} ${p2.y}`;
}

function segmentPath(start: number, end: number): string {
  const ir = RADIUS - ARC_W / 2 + GAP;
  const or = RADIUS + ARC_W / 2 - GAP;
  const a1 = v2a(start);
  const a2 = v2a(end);
  return `${arcPath(a1, a2, or)} L ${polar(a2, ir).x} ${polar(a2, ir).y} ${arcPath(a2, a1, ir)} Z`;
}

export default function FearGreedGauge({ value, classification, timestamp }: GaugeProps) {
  const na = v2a(value);
  const nl = RADIUS - ARC_W / 2 - 12;
  const np = polar(na, nl);
  const color = SENTIMENT_COLORS[classification] || '#888';
  const bgClass = SENTIMENT_BG[classification] || 'bg-gray-50 border-gray-200';
  const textClass = SENTIMENT_TEXT[classification] || 'text-gray-700';

  const date = new Date(parseInt(timestamp) * 1000).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  });

  const activeSeg = SEGMENTS.find(s => value >= s.start && value <= s.end);

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 400 260" className="w-full max-w-md h-auto">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <linearGradient id="needleGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#374151" />
            <stop offset="100%" stopColor="#111827" />
          </linearGradient>
        </defs>

        {/* Track background */}
        <path
          d={segmentPath(0, 100)}
          fill="#e5e7eb"
          opacity={0.4}
        />

        {/* Colored segments */}
        {SEGMENTS.map((seg) => {
          const isActive = activeSeg?.label === seg.label;
          return (
            <path
              key={seg.label}
              d={segmentPath(seg.start, seg.end)}
              fill={seg.color}
              opacity={isActive ? 1 : 0.25}
              className="transition-all duration-500"
              filter={isActive ? 'url(#glow)' : undefined}
            />
          );
        })}

        {/* Segment labels */}
        {SEGMENTS.map((seg) => {
          const mid = v2a((seg.start + seg.end) / 2);
          const lr = RADIUS + ARC_W / 2 + 16;
          const lp = polar(mid, lr);
          return (
            <text
              key={`lbl-${seg.label}`}
              x={lp.x}
              y={lp.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-[10px] font-semibold fill-gray-500"
            >
              {seg.label === 'Extreme Fear' ? 'E.Fear' :
               seg.label === 'Extreme Greed' ? 'E.Greed' : seg.label}
            </text>
          );
        })}

        {/* Tick marks */}
        {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((v) => {
          const a = v2a(v);
          const outer = polar(a, RADIUS + ARC_W / 2 + 2);
          const inner = polar(a, RADIUS + ARC_W / 2 - 4);
          return (
            <line
              key={`tick-${v}`}
              x1={outer.x} y1={outer.y}
              x2={inner.x} y2={inner.y}
              stroke="#fff"
              strokeWidth={v % 25 === 0 ? 2.5 : 1}
              opacity={v % 25 === 0 ? 1 : 0.5}
            />
          );
        })}

        {/* Needle shadow */}
        <line x1={CX + 1} y1={CY + 1} x2={np.x + 1} y2={np.y + 1}
          stroke="rgba(0,0,0,0.15)" strokeWidth={4} strokeLinecap="round" />

        {/* Needle */}
        <line x1={CX} y1={CY} x2={np.x} y2={np.y}
          stroke="url(#needleGrad)" strokeWidth={3.5} strokeLinecap="round"
          className="transition-all duration-700 ease-out" />

        {/* Center hub */}
        <circle cx={CX} cy={CY} r={10} fill="#1f2937" />
        <circle cx={CX} cy={CY} r={5} fill="#fff" />

        {/* Center value */}
        <text x={CX} y={CY + 48} textAnchor="middle" className="text-[36px] font-extrabold" fill="#111827">
          {value}
        </text>
        <text x={CX} y={CY + 64} textAnchor="middle" className="text-[11px]" fill="#9ca3af">
          Fear & Greed Index
        </text>
      </svg>

      {/* Classification badge */}
      <div className={`mt-2 px-6 py-2.5 rounded-xl border-2 ${bgClass} shadow-sm`}>
        <span className={`text-xl font-bold ${textClass}`}>{classification}</span>
      </div>

      <p className="mt-2 text-sm text-gray-400">{date}</p>
    </div>
  );
}
