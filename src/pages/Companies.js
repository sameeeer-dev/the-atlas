import companies from '../data/companies.js';

function renderCompanyDirectory() {
  if (companies.length === 0) {
    return '<p>No company records have been added yet.</p>';
  }

  return companies.map(company => `
    <article class="company-card">

      <div class="company-card-header">
        <span class="company-sector">${company.sector}</span>
        <span class="company-id">${company.id}</span>
      </div>

      <h3>${company.name}</h3>

      <p class="company-headquarters">
        ${company.headquarters}
      </p>

      <div class="company-details">
        <span>${company.profile.industry}</span>
        <span>${company.exchange}</span>
      </div>

      <div class="company-evidence">
        ${company.evidenceStatus}
      </div>

      <a
        href="${company.website}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Company website ↗
      </a>

    </article>
  `).join('');
}

function renderCompanyAssessment(company) {
  const pillars = company.assessment.pillars;

  return `
    <section class="company-assessment">

      <div class="section-heading">
        <div>
          <p class="eyebrow">CORPORATE CLIMATE MATURITY</p>
          <h2>Five-pillar assessment</h2>
        </div>
        <span class="section-note">
          ${company.assessment.status.toUpperCase()}
        </span>
      </div>

      <div class="assessment-pillars">

        ${[
          { id: 'emissions', name: 'Emissions measurement & disclosure', weight: 20 },
          { id: 'targets', name: 'Target quality', weight: 20 },
          { id: 'transition', name: 'Transition plan & capital allocation', weight: 20 },
          { id: 'reductions', name: 'Demonstrated emissions reduction', weight: 25 },
          { id: 'governance', name: 'Governance, accountability & assurance', weight: 15 }
        ].map(pillar => {
          const item = pillars[pillar.id];

          return `
            <article class="assessment-pillar">

              <div class="assessment-pillar-header">
                <h3>${pillar.name}</h3>
                <span>${pillar.weight}% weight</span>
              </div>

              <div class="assessment-pillar-result">
                <strong>
                  ${item.score === null ? 'Not assessed' : item.score}
                </strong>
                <span>${item.evidenceStatus}</span>
              </div>

              <p>${item.limitations}</p>

            </article>
          `;
        }).join('')}

      </div>

      <p class="assessment-methodology">
        Methodology version:
        ${company.assessment.methodologyVersion}
        · Overall score not yet calculated.
      </p>

    </section>
  `;
}

export function renderCompanies() {
  return `
    <section class="page-intro">
      <p class="eyebrow">03 / CORPORATE INTELLIGENCE</p>
      <h1>Understanding corporate climate transition.</h1>
      <p class="intro">
        Examine corporate emissions disclosure, climate targets,
        transition plans, governance and demonstrated progress.
      </p>
    </section>

    <section class="overview-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">CORPORATE MONITOR</p>
          <h2>Corporate intelligence landscape</h2>
        </div>
        <span class="section-note">COMPANY DATABASE</span>
      </div>

      <div class="metrics-grid">
        <article class="metric-card">
          <span class="metric-label">COMPANIES ASSESSED</span>
          <strong>In development</strong>
          <span class="metric-foot">Corporate database</span>
        </article>

        <article class="metric-card">
          <span class="metric-label">CLIMATE TARGETS</span>
          <strong>In development</strong>
          <span class="metric-foot">Target assessments</span>
        </article>

        <article class="metric-card">
          <span class="metric-label">TRANSITION PLANS</span>
          <strong>In development</strong>
          <span class="metric-foot">Transition monitoring</span>
        </article>

        <article class="metric-card">
          <span class="metric-label">ESG DISCLOSURES</span>
          <strong>In development</strong>
          <span class="metric-foot">Disclosure assessments</span>
        </article>
      </div>

      <div class="intelligence-card">
  <span class="card-index">CORPORATE RESEARCH</span>
  <h2>Company assessments</h2>
  <p>
    This workspace brings together company disclosures,
    emissions information, climate commitments and
    transition evidence.
  </p>
  <span class="module-status">COMPANY DATABASE</span>
</div>

<div class="company-directory-section">

  <div class="section-heading">
    <div>
      <p class="eyebrow">CORPORATE DIRECTORY</p>
      <h2>Explore companies</h2>
    </div>
    <span class="section-note">
      ${companies.length} COMPANY RECORD
    </span>
  </div>

  <div class="company-directory">
    ${renderCompanyDirectory()}
  </div>
${companies.map(company => `
  <div class="company-profile-section">
    ${renderCompanyAssessment(company)}
  </div>
`).join('')}
</div>
    </section>
  `;
}
