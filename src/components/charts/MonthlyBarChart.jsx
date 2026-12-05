import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-xl px-4 py-3 shadow-glass">
        <p className="text-body-sm font-medium text-text-primary mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-caption text-text-primary">
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const MonthlyBarChart = ({ data = [], featured = false }) => {
  if (!data || data.length === 0) {
    return (
      <div className={`flex items-center justify-center h-[190px] text-body-sm ${featured ? "text-white" : "text-text-muted"}`}>
        No monthly data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={featured ? 190 : 300}>
      <BarChart data={data} barGap={4} barCategoryGap="20%">
        <CartesianGrid strokeDasharray="3 3" stroke={featured ? '#ffffff48' : '#dfd5ce'} vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fill: featured ? '#ffffff' : '#6e635b', fontSize: 12 }}
          axisLine={{ stroke: '#dfd5ce' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: featured ? '#ffffff' : '#6e635b', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(30, 41, 59, 0.5)' }} />
        <Legend
          wrapperStyle={{ paddingTop: '16px' }}
          formatter={(value) => (
            <span className={featured ? "text-caption text-white" : "text-caption text-text-secondary"}>{value}</span>
          )}
        />
        <Bar
          dataKey="income"
          name="Income"
          fill={featured ? '#fff4dd' : '#237555'}
          radius={[6, 6, 0, 0]}
          animationDuration={800}
        />
        <Bar
          dataKey="expense"
          name="Expense"
          fill={featured ? '#481510' : '#bc4c28'}
          radius={[6, 6, 0, 0]}
          animationDuration={800}
          animationBegin={200}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default MonthlyBarChart;
