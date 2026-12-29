import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { DealSizeBucket } from '../../types/crm';

interface DealSizeHistogramProps {
  buckets: DealSizeBucket[];
  isUpdated: boolean;
}

const BUCKET_COLORS = ['#60A5FA', '#3B82F6', '#2563EB', '#1D4ED8', '#1E40AF'];

export const DealSizeHistogram: React.FC<DealSizeHistogramProps> = ({
  buckets,
  isUpdated,
}) => {
  const totalDeals = buckets.reduce((sum, b) => sum + b.count, 0);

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
            Deal Size Distribution
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Frequency across {totalDeals} active opportunities
          </p>
        </div>
        <span className="text-[11px] font-medium px-2 py-1 rounded bg-sky-50 text-sky-700">
          Histogram • Live
        </span>
      </div>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={buckets}
            margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
            barCategoryGap={1}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis
              dataKey="range"
              tick={{ fill: '#475569', fontSize: 11, fontWeight: 500 }}
              axisLine={{ stroke: '#E2E8F0' }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: '#64748B', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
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
              formatter={(value: number, _name: string, props) => {
                const payload = props.payload as DealSizeBucket;
                return [
                  `${value} deals ($${payload.totalValue.toLocaleString()})`,
                  payload.range,
                ];
              }}
            />
            <Bar dataKey="count" radius={[2, 2, 0, 0]}>
              {buckets.map((entry, idx) => (
                <Cell
                  key={entry.range}
                  fill={BUCKET_COLORS[idx % BUCKET_COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
