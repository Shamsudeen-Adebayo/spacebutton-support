import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { categoryData, trendData } from '../../data/mockData';

const catChartData = categoryData.labels.map((label, i) => ({
  label,
  value: categoryData.values[i],
}));

const trendChartData = trendData.labels.map((label, i) => ({
  label,
  value: trendData.values[i],
}));

const BAR_COLORS = ['#378ADD', '#BA7517', '#1D9E75', '#D85A30'];

export default function MiniCharts() {
  return (
    <div className="analytics-row">
      <div className="chart-card">
        <div className="chart-title">Tickets by category</div>
        <ResponsiveContainer width="100%" height={110}>
          <BarChart data={catChartData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="label" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ fontSize: 12, borderRadius: 8, border: '0.5px solid #ccc' }}
              cursor={{ fill: 'rgba(0,0,0,0.04)' }}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {catChartData.map((_, i) => (
                <rect key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <div className="chart-title">Resolution trend (7 days)</div>
        <ResponsiveContainer width="100%" height={110}>
          <LineChart data={trendChartData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="label" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ fontSize: 12, borderRadius: 8, border: '0.5px solid #ccc' }}
              cursor={{ stroke: '#185FA5', strokeWidth: 1 }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#185FA5"
              strokeWidth={2}
              dot={{ r: 3, fill: '#185FA5' }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
