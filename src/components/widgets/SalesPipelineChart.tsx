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
import { PipelineStage } from '../../types/crm';

interface SalesPipelineChartProps {
  stages: PipelineStage[];
  isUpdated: boolean;
}

const formatCompactCurrency = (val: number): string =>
  val >= 1000 ? `$${Math.round(val / 1000)}k` : `$${val}`;

export const SalesPipelineChart: React.FC<SalesPipelineChartProps> = ({
  stages,
  isUpdated,
}) => {
  const totalValue = stages.reduce((sum, s) => sum + s.amount, 0);
  const totalDeals = stages.reduce((sum, s) => sum + s.deals, 0);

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
            Sales Pipeline by Stage
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {totalDeals} active deals •{' '}
            <span className="font-semibold text-slate-700">
              ${totalValue.toLocaleString()}
            </span>{' '}
            open volume
          </p>
        </div>
        <span className="text-[11px] font-medium px-2 py-1 rounded bg-slate-100 text-slate-600">
          This Quarter
        </span>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={stages}
            layout="vertical"
            margin={{ top: 4, right: 24, left: 16, bottom: 4 }}
            barCategoryGap="22%"
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
            <XAxis
              type="number"
              tickFormatter={formatCompactCurrency}
              tick={{ fill: '#64748B', fontSize: 11 }}
              axisLine={{ stroke: '#E2E8F0' }}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="stage"
              width={118}
              tick={{ fill: '#334155', fontSize: 12, fontWeight: 500 }}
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
                const payload = props.payload as PipelineStage;
                return [
                  `$${value.toLocaleString()} (${payload.deals} deals • ${payload.probability}% prob.)`,
                  'Pipeline Value',
                ];
              }}
            />
            <Bar dataKey="amount" radius={[0, 5, 5, 0]} maxBarSize={26}>
              {stages.map((entry) => (
                <Cell key={entry.stage} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Stage summary pills */}
      <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-5 gap-2 text-center">
        {stages.map((s) => (
          <div key={s.stage} className="px-1">
            <p className="text-[11px] text-slate-500 truncate">{s.stage}</p>
            <p className="text-xs font-semibold text-slate-800 tabular-nums mt-0.5">
              {s.deals} deals
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
