import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { QuizResponse } from '../types';

interface RatingChartProps {
  responses: QuizResponse[];
}

const COLORS = [
  '#ef4444', // 1  - red
  '#f97316', // 2  - orange
  '#f59e0b', // 3  - amber
  '#eab308', // 4  - yellow
  '#84cc16', // 5  - lime
  '#22c55e', // 6  - green
  '#14b8a6', // 7  - teal
  '#06b6d4', // 8  - cyan
  '#6366f1', // 9  - indigo
  '#8b5cf6', // 10 - violet
];

export default function RatingChart({ responses }: RatingChartProps) {
  // Build distribution: count per rating 1–10
  const distribution = Array.from({ length: 10 }, (_, i) => ({
    rating: i + 1,
    count: responses.filter((r) => r.rating === i + 1).length,
  }));

  const maxCount = Math.max(...distribution.map((d) => d.count), 1);

  return (
    <div className="w-full">
      {responses.length === 0 ? (
        <div className="flex items-center justify-center h-72 text-gray-400 text-sm">
          No responses yet — be the first!
        </div>
      ) : (
        <>
        <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={distribution} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="rating"
              tick={{ fontSize: 13, fill: '#6b7280' }}
              axisLine={{ stroke: '#d1d5db' }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              domain={[0, maxCount + 1]}
              tick={{ fontSize: 13, fill: '#6b7280' }}
              axisLine={{ stroke: '#d1d5db' }}
              tickLine={false}
              label={{ value: 'Votes', angle: -90, position: 'insideLeft', offset: 24, fontSize: 12, fill: '#9ca3af' }}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '0.75rem',
                border: 'none',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                fontSize: '0.8rem',
              }}
              formatter={(value: number | undefined) => [`${value ?? 0} vote${value !== 1 ? 's' : ''}`, 'Count']}
              labelFormatter={(label) => `Rating: ${label}`}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={48}>
              {distribution.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        </div>
        <div className="flex justify-between px-6 mt-1 text-xs font-medium text-gray-400">
          <span>← Bonkers</span>
          <span>In-Production →</span>
        </div>
        </>
      )}
    </div>
  );
}
