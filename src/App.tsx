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

type HomeTab = 'overview' | 'pipeline' | 'analytics' | 'activities';

export function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeModule, setActiveModule] = useState<NavModuleId>('home');
  const [activeTab, setActiveTab] = useState<HomeTab>('overview');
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

        {/* Zoho-style Sub-header Bar */}
        <div className="bg-white border-b border-[#E2E6ED] px-4 lg:px-6 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 shrink-0">
          <div className="flex items-center gap-4 flex-wrap">
            <div>
              <h2 className="text-[17px] font-semibold text-slate-900 tracking-tight">
                Welcome back, {CURRENT_USER.name}
              </h2>
              <p className="text-[12px] text-slate-500">
                {CURRENT_USER.role} • {CURRENT_USER.team}
                {activeModule !== 'home' && (
                  <span className="ml-2 text-[#2563EB] font-medium">
                    • {MODULE_LABELS[activeModule]} View
                  </span>
                )}
              </p>
            </div>

            <div className="hidden md:flex items-center gap-1 ml-4 border-l border-slate-200 pl-4">
              {(
                [
                  { id: 'overview', label: 'Overview' },
                  { id: 'pipeline', label: 'Pipeline & Pie' },
                  { id: 'analytics', label: 'Bar, Histogram & Heatmap' },
                  { id: 'activities', label: 'Activities & Tasks' },
                ] as { id: HomeTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-2.5 py-1 rounded text-[12px] font-medium transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#EFF6FF] text-[#2563EB]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F8FAFC] border border-[#E2E6ED] text-[12px] font-medium text-slate-600">
              <CalendarDays className="w-3.5 h-3.5 text-slate-400" />
              <span>{todayLabel}</span>
            </div>
            <button
              type="button"
              onClick={() => void refreshNow()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white border border-[#2563EB]/40 hover:bg-blue-50 text-[12px] font-medium text-[#2563EB] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize</span>
            </button>
          </div>
        </div>

        {/* Scrollable Workspace Canvas */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-5">
          <div className="max-w-[1440px] mx-auto space-y-4">
            {!snapshot ? (
              <div className="bg-white rounded-[6px] border border-[#E2E6ED] p-10 text-center text-sm text-slate-500">
                Loading live CRM telemetry...
              </div>
            ) : (
              <>
                {/* KPI Row */}
                <KpiRow kpis={snapshot.kpis} changedIds={changedIds} />

                {/* Charts Row */}
                {(activeTab === 'overview' || activeTab === 'pipeline') && (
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
                )}

                {/* Revenue Bar Chart & Deal Size Histogram Row */}
                {(activeTab === 'overview' || activeTab === 'analytics') && (
                  <>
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
                  </>
                )}

                {/* Activities & Tasks Row */}
                {(activeTab === 'overview' || activeTab === 'activities') && (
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
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
