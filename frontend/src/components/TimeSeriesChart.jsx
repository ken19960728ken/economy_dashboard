import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

function downsample(data, maxPoints = 500) {
  if (data.length <= maxPoints) return data;
  const step = Math.ceil(data.length / maxPoints);
  const result = [];
  for (let i = 0; i < data.length; i += step) {
    result.push(data[i]);
  }
  // Always include the last point
  if (result[result.length - 1] !== data[data.length - 1]) {
    result.push(data[data.length - 1]);
  }
  return result;
}

export default function TimeSeriesChart({ data, color = '#3b82f6' }) {
  const chartData = downsample(data);

  if (chartData.length === 0) {
    return <div className="py-8 text-center text-sm text-gray-400">No data available</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11 }}
          tickFormatter={(d) => d.slice(0, 7)}
          minTickGap={40}
        />
        <YAxis
          tick={{ fontSize: 11 }}
          width={60}
          tickFormatter={(v) => v.toLocaleString()}
        />
        <Tooltip
          labelFormatter={(d) => d}
          formatter={(v) => [v.toLocaleString(), 'Value']}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          dot={false}
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
