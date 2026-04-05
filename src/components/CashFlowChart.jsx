import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Legend,
  ResponsiveContainer,
} from 'recharts'

function formatY(value) {
  if (Math.abs(value) >= 1000) return '$' + (value / 1000).toFixed(0) + 'k'
  return '$' + value
}

function CashFlowChart({ base, early }) {
  const data = base.map((d, i) => ({
    month: d.month,
    Base: d.value,
    ...(early ? { 'Early Return': early[i].value } : {}),
  }))

  return (
    <div className="card">
      <h2>Cumulative Cash Flow</h2>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="month"
            label={{ value: 'Month', position: 'insideBottom', offset: -4, fontSize: 12 }}
            tick={{ fontSize: 12 }}
          />
          <YAxis tickFormatter={formatY} tick={{ fontSize: 12 }} width={60} />
          <Tooltip
            formatter={(value, name) => ['$' + value.toLocaleString('en-US'), name]}
            labelFormatter={(label) => `Month ${label}`}
          />
          <Legend verticalAlign="top" height={28} />
          <ReferenceLine y={0} stroke="#9ca3af" strokeDasharray="6 3" />
          <Line
            type="monotone"
            dataKey="Base"
            stroke="#2563eb"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5 }}
          />
          {early && (
            <Line
              type="monotone"
              dataKey="Early Return"
              stroke="#16a34a"
              strokeWidth={2.5}
              strokeDasharray="6 3"
              dot={false}
              activeDot={{ r: 5 }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CashFlowChart
