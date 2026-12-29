import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { MonthlyRevenuePoint } from '../../types/crm';

interface RevenueBarChartProps {
  data: MonthlyRevenuePoint[];
  isUpdated: boolean;
}

const formatCompact = (value: number): string => `$${Math.round(value / 1000)}k`;

export const RevenueBarChart: React.FC<RevenueBarChartProps> = ({
  data,
  isUpdated,
}) => {
  const totalRevenue = data.reduce((sum, d) => sum + d.revenue, 0);

  return (
    <div
      className={`bg-white rounded-lg border p-5 transition-all duration-300 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col ${
        isUpdated
          ? 'border-[#2563EB]/60 ring-2 ring-[#2563EB]/15'
          : 'border-slate-200/90'
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-800">
            Monthly Revenue vs Target
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            6-month closed-won total:{' '}
            <span className="font-semibold text-slate-700">
              ${totalRevenue.toLocaleString()}
            </span>
          </p>
        </div>
        <span className="text-[11px] font-medium px-2 py-1 rounded bg-blue-50 text-[#2563EB]">
          Bar Chart • Live
        </span>
      </div>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
            barGap={4}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis
              dataKey="month"
              tick={{ fill: '#475569', fontSize: 12, fontWeight: 500 }}
              axisLine={{ stroke: '#E2E8F0' }}
              tickLine={false}
            />
            <YAxis
              tickFormatter={formatCompact}
              tick={{ fill: '#64748B', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <Tooltip
              cursor={{ fill: '#F8FAFC' }}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#E2E8F0',
                borderRadius: '8px',
                fontSize: '12px',
                boxShadow: '0 4px 12px rgba(15,23,42,0.08)',
              }}
              formatter={(value: number, name: string) => [
                `$${value.toLocaleString()}`,
                name === 'revenue' ? 'Closed Revenue' : 'Quota Target',
              ]}
            />
            <Legend
              wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
              formatter={(value) =>
                value === 'revenue' ? 'Closed Revenue' : 'Quota Target'
              }
            />
            <Bar
              dataKey="revenue"
              fill="#2563EB"
              radius={[4, 4, 0, 0]}
              maxBarSize={26}
            />
            <Bar
              dataKey="target"
              fill="#CBD5E1"
              radius={[4, 4, 0, 0]}
              maxBarSize={26}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
