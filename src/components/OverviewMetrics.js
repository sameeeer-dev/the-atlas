
import countries from '../data/countries.js';

export function renderOverviewMetrics() {
  const totalJurisdictions = Object.keys(countries).length;

  const totalFrameworks = Object.values(countries).reduce(
    (total, profile) => total + profile.frameworks.length,
    0
  );

  return `
    <article class="metric-card">
      <span class="metric-label">JURISDICTIONS</span>
      <strong>${String(totalJurisdictions).padStart(2, '0')}</strong>
      <span class="metric-foot">
        Countries and regional bodies
      </span>
    </article>

    <article class="metric-card">
      <span class="metric-label">REGULATORY FRAMEWORKS</span>
      <strong>${totalFrameworks}</strong>
      <span class="metric-foot">
        Recorded in the current database
      </span>
    </article>

    <div class="research-status-strip">
      <div class="research-status-heading">
        <span class="research-status-indicator"></span>
        <span>RESEARCH LIBRARY</span>
      </div>

      <p>Research and publications</p>

      <span class="research-status-label">
        IN DEVELOPMENT
      </span>
    </div>
  `;
}
