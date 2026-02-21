# Cavista Dashboard — UI Design & Component Hierarchy

This file describes the exact dashboard layout (desktop + mobile), the React component hierarchy, props/contracts and where each UI piece maps to data sources and APIs.

1) High-level pages
- /dashboard — Overview landing with KPI cards, risk distribution, recent alerts, regional heatmap
- /patients — Filterable/sortable patient list
- /patients/:patientId — Patient detail (risk summary, 14-day chart + 3-day forecast, vitals, assistant log, alert panel)
- /community — Community health index map & regional trend charts
- /alerts — Alerts feed + actions

2) Component hierarchy (recommended file locations)

- src/layout
  - `Topbar.tsx` — global header, search, user menu
  - `Sidebar.tsx` — nav, red badge count for critical alerts
  - `PageShell.tsx` — layout wrapper (sidebar + content)
- src/components
  - `KpiCard.tsx` — small card: title, value, optional badge
  - `RiskBadge.tsx` — colored pill for risk levels (Low/Moderate/High/Critical)
  - `PatientRow.tsx` — single row in patient table (highlights when conditions met)
  - `RiskDistributionChart.tsx` — donut / bar for risk buckets (wraps Recharts)
  - `TrendChart.tsx` — time-series (actual vs forecast, dashed forecast, anomaly markers)
  - `HeatmapRegion.tsx` — small choropleth map component (ECharts or simple SVG)
  - `AlertItem.tsx` — single alert with status/actions
  - `AssistantLogItem.tsx` — virtual assistant entry with escalation tag
- src/pages
  - `Dashboard.tsx`, `Patients.tsx`, `PatientDetail.tsx`, `Community.tsx`, `Alerts.tsx`
- src/hooks
  - `useAlertsSocket.ts` — socket/io or polling wrapper
  - `usePatientStream.ts` — real-time patient refresh for detail page
- src/services
  - `api.ts` — axios wrappers for GET /patients, GET /patients/:id, GET /community-risk
- src/types
  - `patient.ts` `alert.ts` `risk.ts` — shared TypeScript interfaces matching API contracts

3) Exact dashboard layout (desktop)

- Page grid: left fixed `Sidebar` (260px), content area with stacked vertical flow.
- Dashboard content layout:
  - Row 1 (KPI row): 4 KPI cards, wrap on small screens (gap 12px).
  - Row 2: two-column split (70% left / 30% right):
    - Left: Risk Distribution + Recent Alerts feed stacked
    - Right: Regional Heatmap (card) + Top At-Risk Regions table

Patient detail layout (desktop):
- 3-column responsive grid:
  - Left (300px): `Risk Summary Card` (index, predicted trend, anomaly flag, contributing factors)
  - Middle (flex): `TrendChart` (14-day actual + 3-day forecast). Chart supports zoom + tooltip. Anomalies marked as red spikes.
  - Right (300px): `Vital Snapshot` + `Assistant Interaction Log` + `Alert Panel` with action buttons.

4) Mobile layout (breakpoints)
- Breakpoint values: mobile < 640px, tablet 640–1024px, desktop >1024px.
- On mobile: single-column stack order for `PatientDetail` — Risk Summary, TrendChart, Vitals, Assistant Log, Alerts.
- Condense KPI cards to a horizontally scrollable strip on very small screens.

5) Visual rules / color mapping
- Risk buckets and thresholds:
  - 0–30 Low (green)
  - 31–60 Moderate (yellow)
  - 61–80 High (orange)
  - 81–100 Critical (red)
- Community heatmap: regions >70 → red overlay; 41–70 yellow; <=40 green.

6) Interaction & real-time behavior (frontend responsibilities)
- Alerts: connect to WebSocket `/alerts` with `useAlertsSocket`. Fallback to polling every 30s.
- On receiving critical alert:
  - show toast and increment red badge in `Sidebar`.
  - If user is on `/patients`, auto-sort patient list to surface patients with CRITICAL alerts at top.
  - Show non-dismissible modal for CRITICAL alerts until acknowledged.
- Patient detail must refresh live data < 2s using socket or short-polling; fallback to 2s polling if socket unavailable.

7) Accessibility & UX
- Use ARIA roles for alerts and live regions (`role="status"` / `aria-live="polite"`).
- Keyboard focus on modal acknowledge action.
- Sufficient color contrast for badges and risk indicators.

8) API mapping & data dependencies
- `GET /patients` — summary list for `Patients` page (Patient + latest RiskAssessment summary)
- `GET /patients/:id` — used on `PatientDetail` (Patient, HealthRecords last 14 days, RiskAssessments, AssistantInteractions, ClinicalAlerts)
- `GET /community-risk` — `Community` page and heatmap
- WebSocket `/alerts` — push `ClinicalAlert` events

9) Implementation priorities (MVP)
1. Wireframe + `KpiCard`, `Sidebar`, `Dashboard` page skeleton.
2. `Patients` list with sorting/filtering and `PatientDetail` layout with mock `TrendChart`.
3. Alerts socket with toast + acknowledgment flow.
4. Community heatmap placeholder and `community-risk` mapping.

10) Files added in scaffold for reference
- See `frontend/README.md` for run steps and `frontend/src/mocks/data.ts` for mock fixtures.

---

If you want, I can now:
- scaffold the remaining components (`TrendChart`, `RiskBadge`, `PatientRow`, `AlertItem`) with props and small unit tests, or
- produce pixel-perfect CSS for desktop + mobile (Tailwind or CSS modules).

Tell me which of those to implement next.
