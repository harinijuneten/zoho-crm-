import React from 'react';
import {
  Briefcase,
  DollarSign,
  UserPlus,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { KpiId, KpiMetric } from '../../types/crm';

interface KpiRowProps {
  kpis: KpiMetric[];
  changedIds: string[];
}

const KPI_ICON_MAP: Record<
  KpiId,
  {
    icon: React.ComponentType<{ className?: string }>;
    bg: string;
    color: string;
    topBorder: string;
  }
> = {
  openDeals: {
    icon: Briefcase,
    bg: 'bg-blue-50',
    color: 'text-[#2563EB]',
    topBorder: 'border-t-[#2563EB]',
  },
  revenueMonth: {
    icon: DollarSign,
    bg: 'bg-emerald-50',
    color: 'text-emerald-600',
    topBorder: 'border-t-emerald-500',
  },
  newLeads: {
    icon: UserPlus,
    bg: 'bg-sky-50',
    color: 'text-sky-600',
    topBorder: 'border-t-sky-500',
  },
  conversionRate: {
    icon: TrendingUp,
    bg: 'bg-amber-50',
    color: 'text-amber-600',
    topBorder: 'border-t-amber-500',
  },
};

export const KpiRow: React.FC<KpiRowProps> = ({ kpis, changedIds }) => {
  return (
    <section
      aria-label="Key Performance Indicators"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {kpis.map((kpi) => {
        const meta = KPI_ICON_MAP[kpi.id];
        const Icon = meta.icon;
        const isUpdated = changedIds.includes(kpi.id);

        return (
          <div
            key={kpi.id}
            className={`bg-white rounded-[6px] border border-t-[3px] ${meta.topBorder} p-4 transition-all duration-300 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_12px_rgba(15,23,42,0.06)] ${
              isUpdated
                ? 'border-x-[#2563EB]/60 border-b-[#2563EB]/60 ring-2 ring-[#2563EB]/15'
                : 'border-x-[#E2E6ED] border-b-[#E2E6ED]'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-medium text-slate-500 uppercase tracking-wide">
                  {kpi.label}
                </p>
                <p className="mt-1.5 text-[26px] font-bold text-slate-900 tabular-nums leading-none">
                  {kpi.formattedValue}
                </p>
              </div>
              <div
                className={`w-10 h-10 rounded-lg ${meta.bg} ${meta.color} flex items-center justify-center shrink-0`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <span className="text-[12px] text-slate-500 truncate">{kpi.subtext}</span>
              <span
                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-semibold shrink-0 ${
                  kpi.trend === 'up'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-rose-50 text-rose-700'
                }`}
              >
                {kpi.trend === 'up' ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {kpi.deltaPercent.toFixed(1)}%
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
};
