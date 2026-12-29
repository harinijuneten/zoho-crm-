export type KpiId = 'openDeals' | 'revenueMonth' | 'newLeads' | 'conversionRate';

export interface KpiMetric {
  id: KpiId;
  label: string;
  value: number;
  formattedValue: string;
  subtext: string;
  deltaPercent: number;
  trend: 'up' | 'down';
}

export interface PipelineStage {
  stage: string;
  deals: number;
  amount: number;
  probability: number;
  color: string;
}

export interface LeadSourceItem {
  source: string;
  leads: number;
  percentage: number;
  color: string;
}

export type ActivityType = 'call' | 'email' | 'meeting' | 'deal' | 'lead';

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  account: string;
  owner: string;
  timestamp: string;
  amount?: string;
  isNew?: boolean;
}

export type TaskPriority = 'High' | 'Normal' | 'Low';
export type TaskCategory = 'Task' | 'Meeting' | 'Call';

export interface TaskItem {
  id: string;
  title: string;
  relatedTo: string;
  dueLabel: string;
  priority: TaskPriority;
  category: TaskCategory;
  completed: boolean;
}

export interface MonthlyRevenuePoint {
  month: string;
  revenue: number;
  target: number;
}

export interface DealSizeBucket {
  range: string;
  count: number;
  totalValue: number;
}

export interface HeatmapSlot {
  hour: string;
  count: number;
}

export interface HeatmapRow {
  day: string;
  slots: HeatmapSlot[];
}

export interface CrmDashboardSnapshot {
  kpis: KpiMetric[];
  pipeline: PipelineStage[];
  leadSources: LeadSourceItem[];
  monthlyRevenue: MonthlyRevenuePoint[];
  dealSizeHistogram: DealSizeBucket[];
  engagementHeatmap: HeatmapRow[];
  activities: ActivityItem[];
  tasks: TaskItem[];
  lastUpdated: Date;
}

/**
 * Abstraction for the CRM data stream.
 * Implement this interface with a WebSocket client or REST polling service
 * to replace the mock data source without modifying UI components.
 */
export interface CrmDataSource {
  getSnapshot(): Promise<CrmDashboardSnapshot>;
  subscribe(
    onUpdate: (snapshot: CrmDashboardSnapshot, changedIds: string[]) => void,
    intervalMs?: number
  ): () => void;
}
