import React from 'react';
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
  Layers,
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
  return (
    <aside
      className={`flex flex-col bg-[#192335] text-slate-300 select-none transition-all duration-200 ease-in-out shrink-0 border-r border-slate-800/80 ${
        collapsed ? 'w-[64px]' : 'w-[220px]'
      }`}
    >
      {/* Brand Header */}
      <div className="h-14 flex items-center justify-between px-3.5 border-b border-white/10">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center shrink-0 shadow-sm">
            <Layers className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="text-[15px] font-semibold text-white tracking-tight">
                PulseCRM
              </span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                Enterprise
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Modules */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5" aria-label="CRM Modules">
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectModule(item.id)}
              title={collapsed ? item.label : undefined}
              className={`group relative w-full flex items-center gap-3 px-2.5 py-2 rounded-md text-[13px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-300 hover:bg-white/8 hover:text-white'
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] shrink-0 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                }`}
              />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left truncate">{item.label}</span>
                  {item.badge && (
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-full font-medium ${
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
