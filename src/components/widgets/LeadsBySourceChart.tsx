import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { LeadSourceItem } from '../../types/crm';

interface LeadsBySourceChartProps {
  sources: LeadSourceItem[];
  isUpdated: boolean;
}

export const LeadsBySourceChart: React.FC<LeadsBySourceChartProps> = ({
  sources,
  isUpdated,
}) => {
  const totalLeads = sources.reduce((sum, item) => sum + item.leads, 0);

  return (
    <div
      className={`bg-white rounded-lg border p-5 transition-all duration-300 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col ${
        isUpdated
          ? 'border-[#2563EB]/60 ring-2 ring-[#2563EB]/15'
          : 'border-slate-200/90'
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-2">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-800">Leads by Source</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Channel attribution across {totalLeads} leads
          </p>
        </div>
        <span className="text-[11px] font-medium px-2 py-1 rounded bg-blue-50 text-[#2563EB]">
          Last 30 Days
        </span>
      </div>

      <div className="relative h-[195px] w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={sources}
              dataKey="leads"
              nameKey="source"
              cx="50%"
              cy="50%"
              innerRadius={54}
              outerRadius={80}
              paddingAngle={2}
              stroke="none"
            >
              {sources.map((entry) => (
                <Cell key={entry.source} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#E2E8F0',
                borderRadius: '8px',
                fontSize: '12px',
                boxShadow: '0 4px 12px rgba(15,23,42,0.08)',
              }}
              formatter={(value: number, name: string) => [`${value} leads`, name]}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Donut Total */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[22px] font-bold text-slate-900 tabular-nums leading-none">
            {totalLeads}
          </span>
          <span className="text-[11px] text-slate-500 mt-1">Total Leads</span>
        </div>
      </div>

      {/* Custom Legend */}
      <div className="mt-2 space-y-2">
        {sources.map((item) => (
          <div key={item.source} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-slate-700 font-medium truncate">{item.source}</span>
            </div>
            <div className="flex items-center gap-3 shrink-0 tabular-nums">
              <span className="font-semibold text-slate-800">{item.leads}</span>
              <span className="w-9 text-right text-slate-500">{item.percentage}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
