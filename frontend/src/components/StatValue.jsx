export default function StatValue({ value, unit, date }) {
  if (value == null) return null;

  const formatted = typeof value === 'number'
    ? value.toLocaleString(undefined, { maximumFractionDigits: 2 })
    : value;

  return (
    <div className="flex items-baseline gap-2">
      <span className="text-2xl font-bold text-gray-900">{formatted}</span>
      <span className="text-sm text-gray-500">{unit}</span>
      {date && <span className="ml-auto text-xs text-gray-400">{date}</span>}
    </div>
  );
}
