const metrics = [
  { value: '$10M+', label: 'Capital Deployed',   highlight: true  },
  { value: '50+',   label: 'Projects Completed', highlight: false },
  { value: '40%+',  label: 'Avg. ROI Per Deal',  highlight: true  },
  { value: '5 mo',  label: 'Avg. Hold Time',     highlight: false },
];

export default function MetricsBar() {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4">
        {metrics.map((m, i) => (
          <div
            key={m.label}
            className={`text-center py-10 px-6 ${
              i < metrics.length - 1 ? 'border-r border-gray-200' : ''
            }`}
          >
            <p
              className={`text-4xl font-extrabold tracking-tight leading-none mb-2 ${
                m.highlight ? 'text-teal-500' : 'text-gray-900'
              }`}
            >
              {m.value}
            </p>
            <p className="text-gray-500 text-xs font-medium uppercase tracking-widest">
              {m.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
