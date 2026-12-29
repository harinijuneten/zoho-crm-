import React from 'react';
import { HeatmapRow } from '../../types/crm';

interface EngagementHeatmapWidgetProps {
  rows: HeatmapRow[];
  isUpdated: boolean;
}

const getCellStyle = (count: number, maxCount: number): string => {
  const ratio = maxCount > 0 ? count / maxCount : 0;
  if (ratio >= 0.8) return 'bg-[#1D4ED8] text-white';
  if (ratio >= 0.6) return 'bg-[#2563EB] text-white';
  if (ratio >= 0.4) return 'bg-[#60A5FA] text-slate-900';
  if (ratio >= 0.2) return 'bg-[#BFDBFE] text-slate-800';
  return 'bg-[#EFF6FF] text-slate-600';
};

export const EngagementHeatmapWidget: React.FC<EngagementHeatmapWidgetProps> = ({
  rows,
  isUpdated,
}) => {
  const allCounts = rows.flatMap((r) => r.slots.map((s) => s.count));
  const maxCount = Math.max(...allCounts, 1);
  const totalTouchpoints = allCounts.reduce((sum, c) => sum + c, 0);
  const hours = rows[0]?.slots.map((s) => s.hour) ?? [];

  return (
    <div
      className={`bg-white rounded-lg border p-5 transition-all duration-300 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
        isUpdated
          ? 'border-[#2563EB]/60 ring-2 ring-[#2563EB]/15'
          : 'border-slate-200/90'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-800">
            Lead &amp; Deal Engagement Heatmap
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Hourly customer touchpoints ({totalTouchpoints.toLocaleString()} total this week)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <span>Low</span>
            <span className="w-3.5 h-3.5 rounded-xs bg-[#EFF6FF] border border-slate-200" />
            <span className="w-3.5 h-3.5 rounded-xs bg-[#BFDBFE]" />
            <span className="w-3.5 h-3.5 rounded-xs bg-[#60A5FA]" />
            <span className="w-3.5 h-3.5 rounded-xs bg-[#2563EB]" />
            <span className="w-3.5 h-3.5 rounded-xs bg-[#1D4ED8]" />
            <span>High</span>
          </div>
          <span className="text-[11px] font-medium px-2 py-1 rounded bg-indigo-50 text-indigo-700">
            Heatmap • Live
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[540px]">
          {/* Hour Headers */}
          <div className="grid grid-cols-[56px_repeat(9,minmax(0,1fr))] gap-1.5 mb-1.5">
            <div />
            {hours.map((hour) => (
              <div
                key={hour}
                className="text-center text-[11px] font-medium text-slate-500"
              >
                {hour}
              </div>
            ))}
          </div>

          {/* Day Rows */}
          <div className="space-y-1.5">
            {rows.map((row) => (
              <div
                key={row.day}
                className="grid grid-cols-[56px_repeat(9,minmax(0,1fr))] gap-1.5 items-center"
              >
                <span className="text-xs font-medium text-slate-600 pr-2 text-right">
                  {row.day}
                </span>
                {row.slots.map((slot) => (
                  <div
                    key={`${row.day}-${slot.hour}`}
                    title={`${row.day} @ ${slot.hour}: ${slot.count} touchpoints`}
                    className={`h-8 rounded-sm flex items-center justify-center text-[11px] font-semibold tabular-nums transition-colors duration-300 cursor-default ${getCellStyle(
                      slot.count,
                      maxCount
                    )}`}
                  >
                    {slot.count}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
