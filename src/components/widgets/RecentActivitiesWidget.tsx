import React from 'react';
import { PhoneCall, Mail, Calendar, Briefcase, UserPlus } from 'lucide-react';
import { ActivityItem, ActivityType } from '../../types/crm';

interface RecentActivitiesWidgetProps {
  activities: ActivityItem[];
  isUpdated: boolean;
}

const ACTIVITY_STYLE: Record<
  ActivityType,
  { icon: React.ComponentType<{ className?: string }>; bg: string; color: string }
> = {
  call: { icon: PhoneCall, bg: 'bg-sky-50', color: 'text-sky-600' },
  email: { icon: Mail, bg: 'bg-indigo-50', color: 'text-indigo-600' },
  meeting: { icon: Calendar, bg: 'bg-amber-50', color: 'text-amber-600' },
  deal: { icon: Briefcase, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  lead: { icon: UserPlus, bg: 'bg-blue-50', color: 'text-[#2563EB]' },
};

export const RecentActivitiesWidget: React.FC<RecentActivitiesWidgetProps> = ({
  activities,
  isUpdated,
}) => {
  return (
    <div
      className={`bg-white rounded-lg border p-5 transition-all duration-300 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col ${
        isUpdated
          ? 'border-[#2563EB]/60 ring-2 ring-[#2563EB]/15'
          : 'border-slate-200/90'
      }`}
    >
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-800">
            Recent Activities
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time team touchpoints across accounts
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-1 rounded bg-emerald-50 text-emerald-700">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Streaming
        </span>
      </div>

      <div className="divide-y divide-slate-100 overflow-y-auto max-h-[320px] pr-1">
        {activities.map((item) => {
          const meta = ACTIVITY_STYLE[item.type];
          const Icon = meta.icon;

          return (
            <div
              key={item.id}
              className={`py-3 first:pt-1 last:pb-1 flex items-start gap-3 transition-colors ${
                item.isNew ? 'bg-blue-50/40 -mx-2 px-2 rounded-md' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full ${meta.bg} ${meta.color} flex items-center justify-center shrink-0 mt-0.5`}
              >
                <Icon className="w-4 h-4" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-medium text-slate-800 truncate">
                    {item.title}
                  </p>
                  <span
                    className={`text-[11px] shrink-0 ${
                      item.timestamp === 'Just now'
                        ? 'font-semibold text-[#2563EB]'
                        : 'text-slate-400'
                    }`}
                  >
                    {item.timestamp}
                  </span>
                </div>

                <div className="mt-0.5 flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{item.account}</span>
                  <span>•</span>
                  <span>Owner: {item.owner}</span>
                  {item.amount && (
                    <span className="ml-auto font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded text-[11px]">
                      {item.amount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
