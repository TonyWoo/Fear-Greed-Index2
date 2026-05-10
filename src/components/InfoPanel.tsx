const CATEGORIES = [
  {
    range: '0 – 24',
    label: 'Extreme Fear',
    color: '#ea3943',
    description:
      'Investors are panicking. Markets are oversold and may be due for a reversal. Historically, this is when the best buying opportunities emerge.',
  },
  {
    range: '25 – 49',
    label: 'Fear',
    color: '#f7931a',
    description:
      'Investors are worried. Caution prevails and prices may continue to drop, but sentiment is turning bearish.',
  },
  {
    range: '50',
    label: 'Neutral',
    color: '#f9d423',
    description: 'Sentiment is perfectly balanced. No extreme emotions driving the market in either direction.',
  },
  {
    range: '51 – 74',
    label: 'Greed',
    color: '#93c54b',
    description: 'Investors are getting bullish. Momentum is building and risk appetite is increasing.',
  },
  {
    range: '75 – 100',
    label: 'Extreme Greed',
    color: '#3cb878',
    description:
      'FOMO is in full swing. Markets may be overbought and a correction could be near. Caution is warranted.',
  },
];

export default function InfoPanel() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 w-full">
      {CATEGORIES.map((cat) => (
        <div
          key={cat.label}
          className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-2 mb-2">
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ backgroundColor: cat.color }}
            />
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              {cat.range}
            </span>
          </div>
          <h4 className="text-sm font-bold text-gray-800 mb-1.5">{cat.label}</h4>
          <p className="text-xs text-gray-500 leading-relaxed">{cat.description}</p>
        </div>
      ))}
    </div>
  );
}