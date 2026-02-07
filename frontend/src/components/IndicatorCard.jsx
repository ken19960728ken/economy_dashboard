import TimeSeriesChart from './TimeSeriesChart';
import StatValue from './StatValue';

const COLORS = [
  '#3b82f6', '#ef4444', '#10b981', '#f59e0b',
  '#8b5cf6', '#ec4899', '#06b6d4', '#f97316',
];

export default function IndicatorCard({ indicator, index = 0 }) {
  const color = COLORS[index % COLORS.length];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="mb-1 text-sm font-semibold text-gray-700">{indicator.name}</h3>
      <StatValue
        value={indicator.latest_value}
        unit={indicator.unit}
        date={indicator.latest_date}
      />
      <div className="mt-3">
        <TimeSeriesChart data={indicator.data} color={color} />
      </div>
    </div>
  );
}
