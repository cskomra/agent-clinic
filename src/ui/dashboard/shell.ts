export interface DashboardMetric {
  label: string;
  value: string;
}

export interface DashboardShellInput {
  title: string;
  role: 'agent' | 'staff';
  metrics: DashboardMetric[];
  currentPath?: string;
}

import { renderNavigationMarkup } from '../navigation/model';

export function renderDashboardShell(input: DashboardShellInput): string {
  const metricsMarkup = input.metrics
    .map(
      (metric) =>
        `<li class="metric"><span class="metric-label">${metric.label}</span><span class="metric-value">${metric.value}</span></li>`,
    )
    .join('');
  const currentPath = input.currentPath ?? '/dashboard';

  return `
<section class="dashboard-shell">
  <header>
    <h1>${input.title}</h1>
    <p>Role: ${input.role}</p>
  </header>
  <nav role="navigation" aria-label="Dashboard navigation">
    ${renderNavigationMarkup(currentPath)}
  </nav>
  <main role="main">
    <h2>Key Metrics</h2>
    <ul>${metricsMarkup}</ul>
  </main>
</section>
`.trim();
}
