import { SENTIMENT_COLORS, SENTIMENT_BG, SENTIMENT_TEXT } from '../types';

interface GaugeProps {
  value: number;
  classification: string;
  timestamp: string;
}

interface SegmentDef {
  label: string;
  start: number;
  end: number;
  color: string;
}

const SEGMENTS: SegmentDef[] = [
  { label: 'Extreme Fear', start: 0, end: 25, color: '#ea3943' },
  { label: 'Fear', start: 25, end: 45, color: '#f68a1c' },
  { label: 'Neutral', start: 45, end: 55, color: '#f9d423' },
  { label: 'Greed', start: 55, end: 75, color: '#93c54b' },
  { label: 'Extreme Greed', start: 75, end: 100, color: '#3cb878' },
];

const CX = 200;
const CY = 180;
const RADIUS = 140;
const ARC_WIDTH = 28;
const START_ANGLE = -Math.PI;
const END_ANGLE = 0;

function valueToAngle(value: number): number {
  return START_ANGLE + (value / 100) * (END_ANGLE - START_ANGLE);
}

function describeArc(
  startAngle: number,
  endAngle: number,
  r: number = RADIUS,
  cx: number = CX,
  cy: number = CY
): string {
  const x1 = cx + r * Math.cos(startAngle);
  const y1 = cy + r * Math.sin(startAngle);
  const x2 = cx + r * Math.cos(endAngle);
  const y2 = cy + r * Math.sin(endAngle);
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`;
}

export default function FearGreedGauge({ value, classification, timestamp }: GaugeProps) {
  const needleAngle = valueToAngle(value);
  const needleLen = RADIUS - ARC_WIDTH - 4;
  const nx = CX + needleLen * Math.cos(needleAngle);
  const ny = CY + needleLen * Math.sin(needleAngle);

  const outerR = RADIUS + ARC_WIDTH / 2;
  const innerR = RADIUS - ARC_WIDTH / 2;

  const color = SENTIMENT_COLORS[classification] || '#888';
  const bgClass = SENTIMENT_BG[classification] || 'bg-gray-50 border-gray-200';
  const textClass = SENTIMENT_TEXT[classification] || 'text-gray-700';

  const formattedDate = new Date(parseInt(timestamp) * 1000).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-md mx-auto">
        <svg viewBox="0 0 400 240" className="w-full h-auto">
          {/* Background arc segments */}
          {SEGMENTS.map((seg) => {
            const sa = valueToAngle(seg.start);
            const ea = valueToAngle(seg.end);
            const outerPath = describeArc(sa, ea, outerR);
            const innerPath = describeArc(ea, sa, innerR);
            return <path key={seg.label} d={`${outerPath} L ${CX + innerR * Math.cos(ea)} ${CY + innerR * Math.sin(ea)} ${innerPath} Z`} fill={seg.color} opacity={value >= seg.start && value <= seg.end ? 1 : 0.3} className="transition-opacity duration-500" />;
          })}

          {/* Segment dividers */}
          {SEGMENTS.slice(0, -1).map((seg) => {
            const a = valueToAngle(seg.end);
            const xo = CX + (outerR + 2) * Math.cos(a);
            const yo = CY + (outerR + 2) * Math.sin(a);
            const xi = CX + (innerR - 2) * Math.cos(a);
            const yi = CY + (innerR - 2) * Math.sin(a);
            return <line key={`div-${seg.end}`} x1={xo} y1={yo} x2={xi} y2={yi} stroke="#fff" strokeWidth={2} />;
          })}

          {/* Needle */}
          <line x1={CX} y1={CY} x2={nx} y2={ny} stroke="#1a1a2e" strokeWidth={3} strokeLinecap="round" className="transition-all duration-700 ease-out" />
          {/* Needle center dot */}
          <circle cx={CX} cy={CY} r={8} fill="#1a1a2e" />
          <circle cx={CX} cy={CY} r={4} fill="#fff" />

          {/* Center value text */}
          <text x={CX} y={CY + 40} textAnchor="middle" className="text-4xl font-bold" fill="#1a1a2e">
            {value}
          </text>
          <text x={CX} y={CY + 58} textAnchor="middle" className="text-sm" fill="#6b7280">
            Fear & Greed Index
          </text>
        </svg>
      </div>

      {/* Classification badge */}
      <div className={`mt-4 px-6 py-3 rounded-xl border-2 ${bgClass} shadow-sm`}>
        <span className={`text-xl font-bold ${textClass}`}>{classification}</span>
      </div>

      <p className="mt-3 text-sm text-gray-500">{formattedDate}</p>
    </div>
  );
}