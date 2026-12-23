import financeRecords from '../data/finance.js';
export function renderFinance() {
  return `
    <section class="page-intro">
      <p class="eyebrow">04 / CLIMATE FINANCE</p>
      <h1>Following the flow of climate capital.</h1>
      <p class="intro">
        Explore sustainable finance, transition investments,
        carbon markets and the evolving economics of
        the global climate transition.
      </p>
    </section>

    <section class="overview-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">CLIMATE CAPITAL MONITOR</p>
          <h2>The sustainable finance landscape</h2>
        </div>
        <span class="section-note">FINANCE INTELLIGENCE</span>
      </div>

      <div class="metrics-grid">
        <article class="metric-card">
          <span class="metric-label">GREEN FINANCE</span>
          <strong>In development</strong>
          <span class="metric-foot">Sustainable finance tracking</span>
        </article>

        <article class="metric-card">
          <span class="metric-label">TRANSITION CAPITAL</span>
          <strong>In development</strong>
          <span class="metric-foot">Transition investments</span>
        </article>

        <article class="metric-card">
          <span class="metric-label">CARBON MARKETS</span>
          <strong>In development</strong>
          <span class="metric-foot">Market developments</span>
        </article>

        <article class="metric-card">
          <span class="metric-label">CLIMATE INVESTMENT</span>
          <strong>In development</strong>
          <span class="metric-foot">Capital allocation research</span>
        </article>
      </div>

      <div class="intelligence-card">
        <span class="card-index">CLIMATE FINANCE RESEARCH</span>
        <h2>Capital and transition monitoring</h2>
        <p>
          This workspace will examine sustainable finance
          instruments, climate investment flows, transition
          finance and carbon market developments.
        </p>
        <span class="module-status">MODULE IN DEVELOPMENT</span>
      </div>
    </section>
  `;
}
