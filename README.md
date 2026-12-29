# PulseCRM — Live CRM Dashboard

A Zoho CRM-inspired live SaaS dashboard built with **React**, **TypeScript**, **Tailwind CSS**, **Recharts**, and **Lucide Icons**.

## Features

- **Zoho-Style Visual Architecture:** Collapsible dark-navy left navigation rail, crisp white top header bar with global search, quick-create, notifications, live-stream status pill, and user profile menu.
- **Configured User Identity:** Displays `"Preethiv kanth"` in the top-right user menu, profile dropdown, and dashboard greeting (`src/config/user.ts`).
- **Near Real-Time Live Updates:** A decoupled mock data layer (`src/services/crmDataSource.ts`) refreshes KPIs, pipeline stages, lead sources, and the activity feed every 4.5 seconds, with a Pause/Resume toggle and subtle highlight rings on updated widgets.
- **Core Widgets:**
  - KPI Row (`Open Deals`, `Revenue This Month`, `New Leads`, `Conversion Rate`)
  - Sales Pipeline by Stage (Recharts horizontal bar chart)
  - Leads by Source (Recharts donut chart + legend)
  - Recent Activities (live streaming feed)
  - Upcoming Tasks & Meetings (interactive checklist)

## Setup & Run

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Replacing the Mock Data Source with a Live API

All data fetching and live updates are abstracted behind the `CrmDataSource` interface in `src/types/crm.ts`:

```ts
export interface CrmDataSource {
  getSnapshot(): Promise<CrmDashboardSnapshot>;
  subscribe(
    onUpdate: (snapshot: CrmDashboardSnapshot, changedIds: string[]) => void,
    intervalMs?: number
  ): () => void;
}
```

To connect a real backend:
1. Implement `CrmDataSource` in a new service (e.g., `src/services/apiCrmDataSource.ts`) using `fetch` for `getSnapshot()` and either a `WebSocket` / Server-Sent Events (`EventSource`) or polling `setInterval` inside `subscribe()`.
2. Export your new implementation as `crmDataSource` (or pass it into `useLiveCrmData(apiDataSource)` in `src/App.tsx`).
3. Swap `CURRENT_USER` in `src/config/user.ts` with your auth provider's session user object.
