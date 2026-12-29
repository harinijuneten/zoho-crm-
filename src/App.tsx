import { useMemo, useState } from 'react';
import { Sidebar, NavModuleId } from './components/layout/Sidebar';
import { TopHeader } from './components/layout/TopHeader';
import { KpiRow } from './components/widgets/KpiRow';
import { SalesPipelineChart } from './components/widgets/SalesPipelineChart';
import { LeadsBySourceChart } from './components/widgets/LeadsBySourceChart';
import { RevenueBarChart } from './components/widgets/RevenueBarChart';
import { DealSizeHistogram } from './components/widgets/DealSizeHistogram';
import { EngagementHeatmapWidget } from './components/widgets/EngagementHeatmapWidget';
import { RecentActivitiesWidget } from './components/widgets/RecentActivitiesWidget';
import { UpcomingTasksWidget } from './components/widgets/UpcomingTasksWidget';
import { useLiveCrmData } from './hooks/useLiveCrmData';
import { CURRENT_USER } from './config/user';
import { CalendarDays, SlidersHorizontal } from 'lucide-react';

const MODULE_LABELS: Record<NavModuleId, string> = {
  home: 'Home',
  leads: 'Leads',
  contacts: 'Contacts',
  accounts: 'Accounts',
  deals: 'Deals',
  tasks: 'Tasks',
  meetings: 'Meetings',
  reports: 'Reports',
  analytics: 'Analytics',
  forecasts: 'Forecasts',
};

export function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeModule, setActiveModule] = useState<NavModuleId>('home');
  const [searchQuery, setSearchQuery] = useState('');

  const {
    snapshot,
    isLive,
    setIsLive,
    changedIds,
    refreshNow,
    toggleTaskCompletion,
  } = useLiveCrmData();

  const filteredActivities = useMemo(() => {
    if (!snapshot) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return snapshot.activities;
    return snapshot.activities.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.account.toLowerCase().includes(q) ||
        a.owner.toLowerCase().includes(q)
    );
  }, [snapshot, searchQuery]);

  const filteredTasks = useMemo(() => {
    if (!snapshot) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return snapshot.tasks;
    return snapshot.tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.relatedTo.toLowerCase().includes(q)
    );
  }, [snapshot, searchQuery]);

  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-[#F3F5F8] text-slate-800">
      {/* Left Navigation Rail */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        activeModule={activeModule}
        onSelectModule={setActiveModule}
      />

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopHeader
          activeModuleLabel={MODULE_LABELS[activeModule]}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          isLive={isLive}
          onToggleLive={() => setIsLive(!isLive)}
          onManualRefresh={() => void refreshNow()}
          lastUpdated={snapshot?.lastUpdated ?? null}
        />

        {/* Scrollable Workspace Canvas */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-[1440px] mx-auto space-y-5">
            {/* Greeting & Context Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-[20px] font-semibold text-slate-900 tracking-tight">
                  Welcome back, {CURRENT_USER.name}
                </h2>
                <p className="text-[13px] text-slate-500 mt-0.5">
                  Real-time CRM overview for{' '}
                  <span className="font-medium text-slate-700">{CURRENT_USER.team}</span>
                  {activeModule !== 'home' && (
                    <span className="ml-2 text-[#2563EB] font-medium">
                      • Previewing {MODULE_LABELS[activeModule]} metrics
                    </span>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-200 text-xs font-medium text-slate-600 shadow-2xs">
                  <CalendarDays className="w-3.5 h-3.5 text-slate-400" />
                  <span>{todayLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => void refreshNow()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 shadow-2xs transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                  <span>Customize</span>
                </button>
              </div>
            </div>

            {!snapshot ? (
              <div className="bg-white rounded-lg border border-slate-200 p-10 text-center text-sm text-slate-500">
                Loading live CRM telemetry...
              </div>
            ) : (
              <>
                {/* KPI Row */}
                <KpiRow kpis={snapshot.kpis} changedIds={changedIds} />

                {/* Charts Row */}
                <section
                  aria-label="Pipeline and Lead Analytics"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4"
                >
                  <div className="lg:col-span-7">
                    <SalesPipelineChart
                      stages={snapshot.pipeline}
                      isUpdated={changedIds.includes('pipeline')}
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <LeadsBySourceChart
                      sources={snapshot.leadSources}
                      isUpdated={changedIds.includes('leadSources')}
                    />
                  </div>
                </section>

                {/* Revenue Bar Chart & Deal Size Histogram Row */}
                <section
                  aria-label="Revenue Bar Chart and Deal Size Histogram"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4"
                >
                  <div className="lg:col-span-6">
                    <RevenueBarChart
                      data={snapshot.monthlyRevenue}
                      isUpdated={changedIds.includes('monthlyRevenue')}
                    />
                  </div>
                  <div className="lg:col-span-6">
                    <DealSizeHistogram
                      buckets={snapshot.dealSizeHistogram}
                      isUpdated={changedIds.includes('dealSizeHistogram')}
                    />
                  </div>
                </section>

                {/* Engagement Heatmap Row */}
                <section aria-label="Engagement Activity Heatmap">
                  <EngagementHeatmapWidget
                    rows={snapshot.engagementHeatmap}
                    isUpdated={changedIds.includes('engagementHeatmap')}
                  />
                </section>

                {/* Activities & Tasks Row */}
                <section
                  aria-label="Activities and Upcoming Tasks"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4"
                >
                  <div className="lg:col-span-6">
                    <RecentActivitiesWidget
                      activities={filteredActivities}
                      isUpdated={changedIds.includes('activities')}
                    />
                  </div>
                  <div className="lg:col-span-6">
                    <UpcomingTasksWidget
                      tasks={filteredTasks}
                      onToggleTask={toggleTaskCompletion}
                    />
                  </div>
                </section>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
