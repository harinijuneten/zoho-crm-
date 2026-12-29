import {
  ActivityItem,
  ActivityType,
  CrmDashboardSnapshot,
  CrmDataSource,
  DealSizeBucket,
  HeatmapRow,
  KpiMetric,
  LeadSourceItem,
  MonthlyRevenuePoint,
  PipelineStage,
  TaskItem,
} from '../types/crm';
import { CURRENT_USER } from '../config/user';

const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

const INITIAL_PIPELINE: PipelineStage[] = [
  { stage: 'Qualification', deals: 42, amount: 184000, probability: 20, color: '#3B82F6' },
  { stage: 'Needs Analysis', deals: 31, amount: 246000, probability: 40, color: '#2563EB' },
  { stage: 'Value Proposition', deals: 24, amount: 312000, probability: 60, color: '#1D4ED8' },
  { stage: 'Proposal / Quote', deals: 18, amount: 278000, probability: 75, color: '#0EA5E9' },
  { stage: 'Negotiation', deals: 11, amount: 195000, probability: 90, color: '#10B981' },
];

const INITIAL_LEAD_SOURCES: LeadSourceItem[] = [
  { source: 'Website Organic', leads: 148, percentage: 36, color: '#2563EB' },
  { source: 'Partner Referral', leads: 96, percentage: 23, color: '#0EA5E9' },
  { source: 'Outbound Email', leads: 74, percentage: 18, color: '#10B981' },
  { source: 'LinkedIn Ads', leads: 58, percentage: 14, color: '#F59E0B' },
  { source: 'Webinars & Events', leads: 37, percentage: 9, color: '#8B5CF6' },
];

const INITIAL_MONTHLY_REVENUE: MonthlyRevenuePoint[] = [
  { month: 'Jul', revenue: 295000, target: 310000 },
  { month: 'Aug', revenue: 328000, target: 330000 },
  { month: 'Sep', revenue: 356000, target: 350000 },
  { month: 'Oct', revenue: 342000, target: 365000 },
  { month: 'Nov', revenue: 412000, target: 400000 },
  { month: 'Dec', revenue: 384200, target: 450000 },
];

const INITIAL_DEAL_HISTOGRAM: DealSizeBucket[] = [
  { range: '<$10k', count: 28, totalValue: 182000 },
  { range: '$10k–25k', count: 44, totalValue: 748000 },
  { range: '$25k–50k', count: 31, totalValue: 1116000 },
  { range: '$50k–100k', count: 16, totalValue: 1152000 },
  { range: '$100k+', count: 7, totalValue: 945000 },
];

const HEATMAP_HOURS = ['9a', '10a', '11a', '12p', '1p', '2p', '3p', '4p', '5p'];
const INITIAL_HEATMAP: HeatmapRow[] = [
  { day: 'Mon', slots: [12, 24, 31, 18, 15, 29, 34, 22, 11].map((c, i) => ({ hour: HEATMAP_HOURS[i], count: c })) },
  { day: 'Tue', slots: [16, 33, 42, 21, 19, 38, 41, 27, 14].map((c, i) => ({ hour: HEATMAP_HOURS[i], count: c })) },
  { day: 'Wed', slots: [19, 29, 37, 25, 22, 35, 39, 30, 16].map((c, i) => ({ hour: HEATMAP_HOURS[i], count: c })) },
  { day: 'Thu', slots: [14, 27, 35, 20, 17, 31, 36, 25, 13].map((c, i) => ({ hour: HEATMAP_HOURS[i], count: c })) },
  { day: 'Fri', slots: [11, 22, 28, 16, 12, 24, 21, 15, 8].map((c, i) => ({ hour: HEATMAP_HOURS[i], count: c })) },
  { day: 'Sat', slots: [4, 7, 9, 6, 5, 8, 7, 4, 2].map((c, i) => ({ hour: HEATMAP_HOURS[i], count: c })) },
];

const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    type: 'deal',
    title: 'Moved deal to Negotiation stage',
    account: 'Zylker Cloud Systems',
    owner: CURRENT_USER.name,
    timestamp: '2 mins ago',
    amount: '$48,500',
  },
  {
    id: 'act-2',
    type: 'call',
    title: 'Discovery call completed (24m)',
    account: 'Vanguard Logistics',
    owner: 'Ananya Rao',
    timestamp: '11 mins ago',
  },
  {
    id: 'act-3',
    type: 'email',
    title: 'Sent revised Q4 enterprise quote',
    account: 'Meridian HealthTech',
    owner: CURRENT_USER.name,
    timestamp: '28 mins ago',
    amount: '$62,000',
  },
  {
    id: 'act-4',
    type: 'lead',
    title: 'New inbound lead assigned',
    account: 'Kestrel FinServe',
    owner: 'Vikram Patel',
    timestamp: '45 mins ago',
  },
  {
    id: 'act-5',
    type: 'meeting',
    title: 'Technical architecture walkthrough',
    account: 'Northstar Retail',
    owner: 'Meera Nair',
    timestamp: '1 hr ago',
  },
];

const INITIAL_TASKS: TaskItem[] = [
  {
    id: 'tsk-1',
    title: 'Finalize MSA redlines with legal team',
    relatedTo: 'Zylker Cloud Systems',
    dueLabel: 'Today, 3:00 PM',
    priority: 'High',
    category: 'Task',
    completed: false,
  },
  {
    id: 'tsk-2',
    title: 'Executive sponsor alignment call',
    relatedTo: 'Meridian HealthTech',
    dueLabel: 'Today, 4:30 PM',
    priority: 'High',
    category: 'Meeting',
    completed: false,
  },
  {
    id: 'tsk-3',
    title: 'Follow up on security questionnaire',
    relatedTo: 'Vanguard Logistics',
    dueLabel: 'Tomorrow, 10:30 AM',
    priority: 'Normal',
    category: 'Call',
    completed: false,
  },
  {
    id: 'tsk-4',
    title: 'Prepare Q1 renewal forecast deck',
    relatedTo: 'Enterprise Revenue',
    dueLabel: 'Tomorrow, 2:00 PM',
    priority: 'Normal',
    category: 'Task',
    completed: true,
  },
  {
    id: 'tsk-5',
    title: 'Product demo for APAC regional leads',
    relatedTo: 'Kestrel FinServe',
    dueLabel: 'Thu, 11:00 AM',
    priority: 'Low',
    category: 'Meeting',
    completed: false,
  },
];

const LIVE_EVENT_POOL: Array<{
  type: ActivityType;
  title: string;
  account: string;
  owner: string;
  amount?: string;
}> = [
  {
    type: 'lead',
    title: 'New MQL captured from pricing page',
    account: 'Solstice Robotics',
    owner: CURRENT_USER.name,
  },
  {
    type: 'deal',
    title: 'Proposal viewed by procurement',
    account: 'Apex BioLabs',
    owner: 'Ananya Rao',
    amount: '$34,200',
  },
  {
    type: 'call',
    title: 'Follow-up call connected',
    account: 'Crestline Manufacturing',
    owner: CURRENT_USER.name,
  },
  {
    type: 'email',
    title: 'Contract signature link opened',
    account: 'Zylker Cloud Systems',
    owner: CURRENT_USER.name,
    amount: '$48,500',
  },
  {
    type: 'meeting',
    title: 'Quarterly business review scheduled',
    account: 'Horizon Telecom',
    owner: 'Vikram Patel',
  },
  {
    type: 'deal',
    title: 'Deal closed won — Annual Plan',
    account: 'BluePeak Analytics',
    owner: CURRENT_USER.name,
    amount: '$28,900',
  },
];

class MockCrmDataSource implements CrmDataSource {
  private openDealsCount = 126;
  private openDealsPipelineValue = 1215000;
  private revenueMonth = 384200;
  private newLeads = 413;
  private conversionRate = 24.8;
  private pipeline: PipelineStage[] = INITIAL_PIPELINE.map((s) => ({ ...s }));
  private leadSources: LeadSourceItem[] = INITIAL_LEAD_SOURCES.map((l) => ({ ...l }));
  private monthlyRevenue: MonthlyRevenuePoint[] = INITIAL_MONTHLY_REVENUE.map((m) => ({ ...m }));
  private dealSizeHistogram: DealSizeBucket[] = INITIAL_DEAL_HISTOGRAM.map((b) => ({ ...b }));
  private engagementHeatmap: HeatmapRow[] = INITIAL_HEATMAP.map((row) => ({
    day: row.day,
    slots: row.slots.map((s) => ({ ...s })),
  }));
  private activities: ActivityItem[] = INITIAL_ACTIVITIES.map((a) => ({ ...a }));
  private tasks: TaskItem[] = INITIAL_TASKS.map((t) => ({ ...t }));
  private eventCursor = 0;

  private buildKpis(): KpiMetric[] {
    return [
      {
        id: 'openDeals',
        label: 'Open Deals',
        value: this.openDealsCount,
        formattedValue: `${this.openDealsCount}`,
        subtext: `${formatCurrency(this.openDealsPipelineValue)} total pipeline`,
        deltaPercent: 8.4,
        trend: 'up',
      },
      {
        id: 'revenueMonth',
        label: 'Revenue This Month',
        value: this.revenueMonth,
        formattedValue: formatCurrency(this.revenueMonth),
        subtext: 'Target: $450,000 (85%)',
        deltaPercent: 12.6,
        trend: 'up',
      },
      {
        id: 'newLeads',
        label: 'New Leads',
        value: this.newLeads,
        formattedValue: `${this.newLeads}`,
        subtext: 'Last 30 days across 5 channels',
        deltaPercent: 5.2,
        trend: 'up',
      },
      {
        id: 'conversionRate',
        label: 'Conversion Rate',
        value: this.conversionRate,
        formattedValue: `${this.conversionRate.toFixed(1)}%`,
        subtext: 'Lead-to-opportunity velocity',
        deltaPercent: 1.3,
        trend: 'up',
      },
    ];
  }

  private createSnapshot(): CrmDashboardSnapshot {
    return {
      kpis: this.buildKpis(),
      pipeline: this.pipeline.map((s) => ({ ...s })),
      leadSources: this.leadSources.map((l) => ({ ...l })),
      monthlyRevenue: this.monthlyRevenue.map((m) => ({ ...m })),
      dealSizeHistogram: this.dealSizeHistogram.map((b) => ({ ...b })),
      engagementHeatmap: this.engagementHeatmap.map((row) => ({
        day: row.day,
        slots: row.slots.map((s) => ({ ...s })),
      })),
      activities: this.activities.map((a) => ({ ...a })),
      tasks: this.tasks.map((t) => ({ ...t })),
      lastUpdated: new Date(),
    };
  }

  async getSnapshot(): Promise<CrmDashboardSnapshot> {
    return this.createSnapshot();
  }

  private applyLiveTick(): string[] {
    const changedIds: string[] = [];
    const roll = Math.random();

    // 1. Update leads & lead source distribution
    if (roll < 0.75) {
      const sourceIdx = Math.floor(Math.random() * this.leadSources.length);
      const increment = Math.random() > 0.6 ? 2 : 1;
      this.leadSources[sourceIdx].leads += increment;
      this.newLeads += increment;

      const totalLeads = this.leadSources.reduce((sum, item) => sum + item.leads, 0);
      this.leadSources = this.leadSources.map((item) => ({
        ...item,
        percentage: Math.round((item.leads / totalLeads) * 100),
      }));
      changedIds.push('newLeads', 'leadSources');
    }

    // 2. Update pipeline stage & open deals
    if (roll > 0.25) {
      const stageIdx = Math.floor(Math.random() * this.pipeline.length);
      const deltaDeals = Math.random() > 0.35 ? 1 : -1;
      const nextDeals = Math.max(4, this.pipeline[stageIdx].deals + deltaDeals);
      const avgDealSize = 14500;
      this.pipeline[stageIdx].deals = nextDeals;
      this.pipeline[stageIdx].amount = Math.max(
        35000,
        this.pipeline[stageIdx].amount + deltaDeals * avgDealSize
      );

      this.openDealsCount = this.pipeline.reduce((sum, s) => sum + s.deals, 0);
      this.openDealsPipelineValue = this.pipeline.reduce((sum, s) => sum + s.amount, 0);
      changedIds.push('openDeals', 'pipeline');
    }

    // 3. Occasional revenue & conversion tick (also updates Dec bar)
    if (roll > 0.45) {
      const dealWonIncrement = Math.floor(4200 + Math.random() * 8800);
      this.revenueMonth += dealWonIncrement;
      const decPoint = this.monthlyRevenue[this.monthlyRevenue.length - 1];
      if (decPoint) {
        decPoint.revenue = this.revenueMonth;
      }
      const deltaConv = (Math.random() - 0.35) * 0.2;
      this.conversionRate = Math.min(34.0, Math.max(18.0, +(this.conversionRate + deltaConv).toFixed(1)));
      changedIds.push('revenueMonth', 'conversionRate', 'monthlyRevenue');
    }

    // 4. Update Deal Size Histogram bucket
    const bucketIdx = Math.floor(Math.random() * this.dealSizeHistogram.length);
    const bucketDelta = Math.random() > 0.3 ? 1 : -1;
    const targetBucket = this.dealSizeHistogram[bucketIdx];
    targetBucket.count = Math.max(2, targetBucket.count + bucketDelta);
    targetBucket.totalValue = Math.max(20000, targetBucket.totalValue + bucketDelta * 18500);
    changedIds.push('dealSizeHistogram');

    // 5. Update Engagement Heatmap cell
    const dayIdx = Math.floor(Math.random() * this.engagementHeatmap.length);
    const hourIdx = Math.floor(Math.random() * HEATMAP_HOURS.length);
    this.engagementHeatmap[dayIdx].slots[hourIdx].count += Math.random() > 0.25 ? 1 : 2;
    changedIds.push('engagementHeatmap');

    // 4. Prepend a fresh live activity event
    const template = LIVE_EVENT_POOL[this.eventCursor % LIVE_EVENT_POOL.length];
    this.eventCursor += 1;

    const newActivity: ActivityItem = {
      id: `act-${Date.now()}-${this.eventCursor}`,
      type: template.type,
      title: template.title,
      account: template.account,
      owner: template.owner,
      timestamp: 'Just now',
      amount: template.amount,
      isNew: true,
    };

    const aged = this.activities.slice(0, 7).map((item, idx) => ({
      ...item,
      isNew: false,
      timestamp:
        item.timestamp === 'Just now'
          ? '1 min ago'
          : idx === 1 && item.timestamp === '1 min ago'
            ? '3 mins ago'
            : item.timestamp,
    }));

    this.activities = [newActivity, ...aged];
    changedIds.push('activities');

    return Array.from(new Set(changedIds));
  }

  subscribe(
    onUpdate: (snapshot: CrmDashboardSnapshot, changedIds: string[]) => void,
    intervalMs = 4500
  ): () => void {
    const timer = window.setInterval(() => {
      const changedIds = this.applyLiveTick();
      onUpdate(this.createSnapshot(), changedIds);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }
}

export const crmDataSource: CrmDataSource = new MockCrmDataSource();
