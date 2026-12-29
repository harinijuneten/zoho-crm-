import React, { useState } from 'react';
import {
  Home,
  Users,
  Contact,
  Building2,
  Briefcase,
  CheckSquare,
  Calendar,
  BarChart3,
  PieChart,
  TrendingUp,
  Settings,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';

export type NavModuleId =
  | 'home'
  | 'leads'
  | 'contacts'
  | 'accounts'
  | 'deals'
  | 'tasks'
  | 'meetings'
  | 'reports'
  | 'analytics'
  | 'forecasts';

interface NavItem {
  id: NavModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const PRIMARY_NAV: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'leads', label: 'Leads', icon: Users, badge: '14' },
  { id: 'contacts', label: 'Contacts', icon: Contact },
  { id: 'accounts', label: 'Accounts', icon: Building2 },
  { id: 'deals', label: 'Deals', icon: Briefcase },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: '4' },
  { id: 'meetings', label: 'Meetings', icon: Calendar },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'analytics', label: 'Analytics', icon: PieChart },
  { id: 'forecasts', label: 'Forecasts', icon: TrendingUp },
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  activeModule: NavModuleId;
  onSelectModule: (id: NavModuleId) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggleCollapse,
  activeModule,
  onSelectModule,
}) => {
  const [moduleFilter, setModuleFilter] = useState('');
  const visibleModules = PRIMARY_NAV.filter((item) =>
    item.label.toLowerCase().includes(moduleFilter.trim().toLowerCase())
  );

  return (
    <aside
      className={`flex flex-col bg-[#1A2233] text-slate-300 select-none transition-all duration-200 ease-in-out shrink-0 border-r border-slate-800/80 ${
        collapsed ? 'w-[60px]' : 'w-[214px]'
      }`}
    >
      {/* Original 4-tile geometric brand mark (Zoho-inspired layout, original PulseCRM branding) */}
      <div className="h-[52px] flex items-center justify-between px-3.5 border-b border-white/10">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-7 h-7 grid grid-cols-2 gap-0.5 p-0.5 rounded-md bg-white/10 shrink-0">
            <span className="rounded-[2px] bg-[#E11D48]" />
            <span className="rounded-[2px] bg-[#10B981]" />
            <span className="rounded-[2px] bg-[#2563EB]" />
            <span className="rounded-[2px] bg-[#F59E0B]" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="text-[14px] font-semibold text-white tracking-tight">
                PulseCRM
              </span>
              <span className="text-[10px] text-slate-400 tracking-wide">
                CRM Plus
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Zoho-style Module Search */}
      {!collapsed && (
        <div className="px-2.5 pt-2.5 pb-1">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              placeholder="Search Modules..."
              className="w-full h-7 pl-7 pr-2 rounded bg-white/8 border border-white/10 text-[12px] text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-[#3B82F6] focus:bg-white/12"
            />
          </div>
        </div>
      )}

      {/* Navigation Modules */}
      <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5" aria-label="CRM Modules">
        {visibleModules.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectModule(item.id)}
              title={collapsed ? item.label : undefined}
              className={`group relative w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[5px] text-[13px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-slate-300 hover:bg-white/8 hover:text-white'
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-white" />
              )}
              <Icon
                className={`w-[17px] h-[17px] shrink-0 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                }`}
              />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left truncate">{item.label}</span>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-700/80 text-slate-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Controls */}
      <div className="p-2 border-t border-white/10 space-y-1">
        <button
          type="button"
          title={collapsed ? 'Setup & Settings' : undefined}
          className="w-full flex items-center gap-3 px-2.5 py-2 rounded-md text-[13px] font-medium text-slate-300 hover:bg-white/8 hover:text-white transition-colors cursor-pointer"
        >
          <Settings className="w-[18px] h-[18px] text-slate-400 shrink-0" />
          {!collapsed && <span className="truncate">Setup</span>}
        </button>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="w-full flex items-center justify-center gap-2 px-2.5 py-1.5 rounded-md text-xs text-slate-400 hover:bg-white/8 hover:text-white transition-colors cursor-pointer"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
