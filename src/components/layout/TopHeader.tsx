import React, { useState } from 'react';
import {
  Search,
  Plus,
  Bell,
  RefreshCw,
  Pause,
  Play,
  ChevronDown,
  LogOut,
  User as UserIcon,
  Settings,
  CheckCircle2,
} from 'lucide-react';
import { CURRENT_USER } from '../../config/user';

interface TopHeaderProps {
  activeModuleLabel: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isLive: boolean;
  onToggleLive: () => void;
  onManualRefresh: () => void;
  lastUpdated: Date | null;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeModuleLabel,
  searchQuery,
  onSearchChange,
  isLive,
  onToggleLive,
  onManualRefresh,
  lastUpdated,
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const formattedTime = lastUpdated
    ? lastUpdated.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : '--:--:--';

  return (
    <header className="h-[52px] bg-white border-b border-[#E2E6ED] px-4 lg:px-5 flex items-center justify-between gap-4 shrink-0 z-20">
      {/* Left: Active View Title */}
      <div className="flex items-center gap-2.5 min-w-0">
        <h1 className="text-[15px] font-semibold text-slate-800 truncate">
          {activeModuleLabel}
        </h1>
        <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-[#EFF6FF] text-[#2563EB] border border-blue-200/70">
          Analyst&apos;s Home
        </span>
      </div>

      {/* Center: Global Search */}
      <div className="flex-1 max-w-md hidden md:block">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search leads, deals, accounts, or activities..."
            className="w-full h-9 pl-9 pr-12 rounded-md bg-[#F3F5F8] border border-slate-200/80 text-[13px] text-slate-700 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-medium text-slate-400 bg-white border border-slate-200 rounded px-1.5 py-0.5">
            /
          </kbd>
        </div>
      </div>

      {/* Right: Live Controls, Quick Add, Notifications, User Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Live Stream Indicator + Pause/Play */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs text-slate-600">
          <span className="relative flex h-2 w-2">
            {isLive && (
              <span className="live-dot-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            )}
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                isLive ? 'bg-emerald-500' : 'bg-amber-400'
              }`}
            />
          </span>
          <span className="font-medium text-slate-700">
            {isLive ? 'Live' : 'Paused'}
          </span>
          <span className="text-slate-400 tabular-nums">• {formattedTime}</span>
          <button
            type="button"
            onClick={onToggleLive}
            title={isLive ? 'Pause live updates' : 'Resume live updates'}
            className="ml-1 p-0.5 rounded hover:bg-slate-200/70 text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            {isLive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
          <button
            type="button"
            onClick={onManualRefresh}
            title="Refresh now"
            className="p-0.5 rounded hover:bg-slate-200/70 text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>

        {/* Quick Create */}
        <button
          type="button"
          title="Quick Create"
          className="h-8 w-8 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications((v) => !v);
              setShowProfileMenu(false);
            }}
            aria-label="Notifications"
            className="relative h-8 w-8 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-semibold flex items-center justify-center">
              3
            </span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-slate-200 py-2 z-30">
              <div className="px-3.5 py-2 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  Notifications
                </span>
                <span className="text-[11px] text-[#2563EB] font-medium">
                  3 unread
                </span>
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="px-3.5 py-2.5 hover:bg-slate-50 flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-slate-700 font-medium">
                      Zylker Cloud Systems moved to Negotiation
                    </p>
                    <p className="text-slate-400 mt-0.5">2 mins ago</p>
                  </div>
                </div>
                <div className="px-3.5 py-2.5 hover:bg-slate-50 flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-slate-700 font-medium">
                      New enterprise lead assigned to {CURRENT_USER.name}
                    </p>
                    <p className="text-slate-400 mt-0.5">18 mins ago</p>
                  </div>
                </div>
                <div className="px-3.5 py-2.5 hover:bg-slate-50 flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-slate-700 font-medium">
                      Reminder: MSA redlines due at 3:00 PM
                    </p>
                    <p className="text-slate-400 mt-0.5">35 mins ago</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfileMenu((v) => !v);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {CURRENT_USER.avatarUrl ? (
              <img
                src={CURRENT_USER.avatarUrl}
                alt={CURRENT_USER.name}
                className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#2563EB] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                {CURRENT_USER.initials}
              </div>
            )}
            <div className="hidden sm:flex flex-col items-start leading-tight text-left">
              <span className="text-[13px] font-semibold text-slate-800">
                {CURRENT_USER.name}
              </span>
              <span className="text-[11px] text-slate-500">{CURRENT_USER.role}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-60 bg-white rounded-lg shadow-lg border border-slate-200 py-1.5 z-30">
              <div className="px-3.5 py-2.5 border-b border-slate-100">
                <p className="text-[13px] font-semibold text-slate-800">
                  {CURRENT_USER.name}
                </p>
                <p className="text-xs text-slate-500 truncate">{CURRENT_USER.email}</p>
                <p className="text-[11px] text-[#2563EB] mt-1 font-medium">
                  {CURRENT_USER.team}
                </p>
              </div>
              <button
                type="button"
                className="w-full px-3.5 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
              >
                <UserIcon className="w-3.5 h-3.5 text-slate-400" />
                My Profile
              </button>
              <button
                type="button"
                className="w-full px-3.5 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5 text-slate-400" />
                Preferences
              </button>
              <div className="my-1 border-t border-slate-100" />
              <button
                type="button"
                className="w-full px-3.5 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
