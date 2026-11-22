
            import './style.css'
            import L from 'leaflet'
            import { fetchCountryClimateData } from './data/climateApi.js'
            import climateData from './data/climate.js'
            import 'leaflet/dist/leaflet.css'
            import countries from '../node_modules/world-atlas/countries-10m.json'
            import { feature } from 'topojson-client'
            import codes from 'country-codes-list'
            import countryProfiles from './data/countries.js'
            import developments, { validateDevelopments } from './data/developments.js'
            import regulatorySources, { validateSourceRegistry } from './data/sources.js' 
function validateCountryProfiles(profiles) {
  const issues = []

  for (const [countryCode, profile] of Object.entries(profiles)) {

    // Check country identity
    if (!profile.identity?.name) {
      issues.push(`${countryCode}: Missing country name.`)
    }

    if (!profile.identity?.region) {
      issues.push(`${countryCode}: Missing region.`)
    }

    // Check overview
    if (!profile.overview?.summary) {
      issues.push(`${countryCode}: Missing regulatory overview.`)
    }

    // Check regulatory authorities
    if (!Array.isArray(profile.authorities) || profile.authorities.length === 0) {
      issues.push(`${countryCode}: Missing regulatory authorities.`)
    }

    // Check regulatory frameworks
    if (!Array.isArray(profile.frameworks) || profile.frameworks.length === 0) {
      issues.push(`${countryCode}: No regulatory frameworks found.`)
      continue
    }

    for (const framework of profile.frameworks) {

      if (!framework.id) {
        issues.push(`${countryCode}: Framework missing ID.`)
      }

      if (!framework.name) {
        issues.push(`${countryCode}: Framework missing name.`)
      }

      if (!framework.status) {
        issues.push(`${countryCode}: ${framework.name || 'Framework'} missing status.`)
      }

      if (!Array.isArray(framework.sources) || framework.sources.length === 0) {
        issues.push(`${countryCode}: ${framework.name} has no source references.`)
      }

      if (Array.isArray(framework.sources)) {
        for (const source of framework.sources) {
          if (!source.title || !source.issuer || !source.url) {
            issues.push(`${countryCode}: Incomplete source record in ${framework.name}.`)
          }
        }
      }

      if (!framework.evidenceStatus) {
        issues.push(`${countryCode}: ${framework.name} missing evidence status.`)
      }
    }

    // Check verification metadata
    if (!profile.verification?.dataStatus) {
      issues.push(`${countryCode}: Missing verification status.`)
    }

    // Check research limitations
    if (!Array.isArray(profile.evidence?.limitations)) {
      issues.push(`${countryCode}: Missing research limitations.`)
    }
  }

  if (issues.length === 0) {
    console.info('The Atlas DATABASE VALIDATION: PASSED')
    console.info(`Countries checked: ${Object.keys(profiles).length}`)
  } else {
    console.warn('The Atlas DATABASE VALIDATION: ISSUES FOUND')
    issues.forEach(issue => console.warn(issue))
  }

  return issues
}

const validationIssues = validateCountryProfiles(countryProfiles)
const developmentValidationIssues = validateDevelopments(developments)
const sourceValidationIssues = validateSourceRegistry(
  regulatorySources,
  countryProfiles
)


            
const totalJurisdictions = Object.keys(countryProfiles).length

const totalFrameworks = Object.values(countryProfiles)
  .reduce((total, profile) => total + profile.frameworks.length, 0)

document.querySelector('#app').innerHTML = `
  
  <aside class="sidebar">
    <a class="brand" href="#overview">
      <span class="brand-icon">◎</span>
      <span>THE ATLAS
        <small>CLIMATE & ESG INTELLIGENCE</small>
      </span>
    </a>

    <div class="sidebar-label">WORKSPACE</div>

    <nav class="sidebar-nav">
      <a class="nav-link active" href="#overview">
        <span>◈</span> Overview
      </a>

      <a class="nav-link" href="#global-climate">
         <span>◉</span> Global Climate Intelligence
      </a>

      <a class="nav-link" href="#regulations">
        <span>◎</span> Regulatory Intelligence
      </a>

      <a class="nav-link" href="#companies">
        <span>◉</span> Corporate Intelligence
      </a>

      <a class="nav-link" href="#climate-finance">
        <span>◇</span> Climate Finance
      </a>

      <a class="nav-link" href="#research">
        <span>▤</span> Research & Insights
      </a>

      <a class="nav-link" href="#methodology">
        <span>⌘</span> Methodology & Sources
      </a>
    </nav>

    <div class="sidebar-footer">
      <span class="status"><i></i> INTELLIGENCE PLATFORM</span>
      <small>THE ATLAS · VERSION 1.0</small>
    </div>
  </aside>

  <header class="topbar">
    <span>CLIMATE & ESG INTELLIGENCE ATLAS</span>
    <span>GLOBAL COVERAGE / INDIA-FIRST PERSPECTIVE</span>
  </header>


  <main class="dashboard">

    <section class="hero" id="overview">
      <div class="hero-content">
        <p class="eyebrow">THE GLOBAL CLIMATE TRANSITION</p>

        <h1>
          Intelligence for a<br>
          <span>changing climate economy.</span>
        </h1>

        <p class="intro">
          An independent intelligence platform tracking climate regulation,
          corporate transition, sustainable finance and the global
          sustainability landscape.
        </p>

        <div class="actions">
          <a class="primary" href="#regulations">Explore the atlas ↗</a>
          <a class="secondary" href="#methodology">Our methodology</a>
        </div>
      </div>

      <div class="hero-note">
        <span>INDIA-FIRST PERSPECTIVE</span>
        <span>GLOBAL RESEARCH COVERAGE</span>
        <span>EVIDENCE-LED INTELLIGENCE</span>
      </div>
    </section>

    <section class="overview-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">PLATFORM OVERVIEW</p>
          <h2>The intelligence landscape</h2>
        </div>
        <span class="section-note">LIVE DATABASE INDICATORS</span>
      </div>

      <div class="metrics-grid">
        <article class="metric-card">
          <span class="metric-label">JURISDICTIONS</span>
          <strong>${totalJurisdictions}</strong>
          <span class="metric-foot">Countries and regional bodies</span>
        </article>

        <article class="metric-card">
          <span class="metric-label">REGULATORY FRAMEWORKS</span>
          <strong>${totalFrameworks}</strong>
          <span class="metric-foot">Recorded in the current database</span>
        </article>

        <article class="metric-card metric-planned">
          <span class="metric-label">COMPANIES ASSESSED</span>
          <strong>In development</strong>
          <span class="metric-foot">Corporate intelligence module</span>
        </article>

        <article class="metric-card metric-planned">
          <span class="metric-label">RESEARCH PUBLICATIONS</span>
          <strong>In development</strong>
          <span class="metric-foot">Research and insights library</span>
        </article>
      </div>
    </section>

<section class="atlas-section climate-section" id="global-climate">

  <div class="section-heading">
    <div>
      <p class="eyebrow">01 / GLOBAL CLIMATE INTELLIGENCE</p>
      <h2>Understanding the climate transition.</h2>
      <p class="section-description">
        Explore national climate indicators, emissions trends
        and the global energy transition through verified datasets.
      </p>
    </div>
    <span class="section-note">WORLD BANK DATA</span>
  </div>

  <div class="climate-toolbar">
    <div>
      <label for="climate-country">SELECT JURISDICTION</label>
      <select id="climate-country">
        <option value="IND">India</option>
      </select>
    </div>

    <span id="climate-data-status">
      Awaiting data retrieval
    </span>
  </div>

<div class="climate-metrics" id="climate-metrics">

  <article class="climate-metric">
    <span>CO₂ EMISSIONS PER CAPITA</span>
    <strong id="co2-latest">Loading...</strong>
    <small id="co2-period">Retrieving observations</small>
    <span id="co2-status" class="data-status">Checking source...</span>
    <small id="co2-retrieved">Retrieval time pending</small>
  </article>

  <article class="climate-metric">
    <span>RENEWABLE ENERGY SHARE</span>
    <strong id="renewable-latest">Loading...</strong>
    <small id="renewable-period">Retrieving observations</small>
    <span id="renewable-status" class="data-status">Checking source...</span>
    <small id="renewable-retrieved">Retrieval time pending</small>
  </article>

  <article class="climate-metric">
    <span>CO₂ DATA COVERAGE</span>
    <strong id="co2-coverage">—</strong>
    <small>Historical observations</small>
  </article>

  <article class="climate-metric">
    <span>ENERGY DATA COVERAGE</span>
    <strong id="renewable-coverage">—</strong>
    <small>Historical observations</small>
  </article>

</div>

  <div class="climate-charts">

    <article class="climate-chart-panel">
      <div class="panel-heading">
        <span>CO₂ EMISSIONS PER CAPITA</span>
        <span>HISTORICAL TREND</span>
      </div>
      <div id="co2-chart" class="climate-chart">
        <p>Loading climate observations...</p>
      </div>
      <div id="co2-source" class="climate-source"></div>
    </article>

    <article class="climate-chart-panel">
      <div class="panel-heading">
        <span>RENEWABLE ENERGY CONSUMPTION</span>
        <span>HISTORICAL TREND</span>
      </div>
      <div id="renewable-chart" class="climate-chart">
        <p>Loading energy observations...</p>
      </div>
      <div id="renewable-source" class="climate-source"></div>
    </article>

  </div>

  <div class="indicator-provenance">

    <div class="provenance-heading">
      <div>
        <p class="eyebrow">DATA DOCUMENTATION / INDICATOR 01</p>
        <h3>Understanding the CO₂ indicator</h3>
      </div>
      <span class="provenance-status">SOURCE REGISTERED</span>
    </div>

    <div class="provenance-grid">

      <article>
        <span>DEFINITION</span>
        <p id="co2-definition">Loading indicator definition...</p>
      </article>

      <article>
        <span>DATA COVERAGE</span>
        <p id="co2-coverage-detail">Loading data coverage...</p>
      </article>

      <article>
        <span>INTERPRETATION</span>
        <p id="co2-interpretation">Loading interpretation...</p>
      </article>

      <article>
        <span>LIMITATIONS</span>
        <p id="co2-limitation">Loading limitations...</p>
      </article>

    </div>

    <div class="provenance-footer">
      <span id="co2-indicator-code">INDICATOR CODE</span>
      <a
        id="co2-source-link"
        href="https://data.worldbank.org/indicator/EN.GHG.CO2.PC.CE.AR5"
        target="_blank"
        rel="noopener noreferrer"
      >
        VIEW OFFICIAL DATASET ↗
      </a>
    </div>

  </div>

</section>

    <section class="atlas-section" id="regulations">
      <div class="section-heading">
        <div>
          <p class="eyebrow">01 / REGULATORY INTELLIGENCE</p>
          <h2>Explore the global landscape.</h2>
          <p class="section-description">
            Investigate how jurisdictions regulate corporate sustainability
            disclosure, emissions and climate-related risks.
          </p>
        </div>
        <span class="section-note">GLOBAL COVERAGE</span>
      </div>

      <div class="map-layout">
        <div class="map-panel">
          <div class="panel-heading">
            <span>GLOBAL REGULATORY MAP</span>
            <span>SELECT A JURISDICTION ↗</span>
          </div>
          <div id="world-map" role="application"
            aria-label="Interactive world map"></div>
        </div>

        <div class="country-panel">
          <div class="panel-heading">
            <span>JURISDICTION PROFILE</span>
            <span>DATABASE</span>
          </div>
          <div id="country-details">
            <p>Select a country on the map to explore its profile.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="intelligence-grid">
      <article class="intelligence-card" id="companies">
        <span class="card-index">02 / CORPORATE INTELLIGENCE</span>
        <div class="card-symbol">↗</div>
        <h2>Corporate climate intelligence</h2>
        <p>
          Assess corporate emissions disclosure, climate targets,
          transition plans, governance and demonstrated progress.
        </p>
        <span class="module-status">MODULE IN DEVELOPMENT</span>
      </article>

      <article class="intelligence-card" id="climate-finance">
        <span class="card-index">03 / CLIMATE FINANCE</span>
        <div class="card-symbol">◈</div>
        <h2>Climate finance monitor</h2>
        <p>
          Explore green finance, transition capital, carbon markets
          and investment developments.
        </p>
        <span class="module-status">MODULE IN DEVELOPMENT</span>
      </article>

      <article class="intelligence-card" id="research">
        <span class="card-index">04 / RESEARCH & INSIGHTS</span>
        <div class="card-symbol">⌁</div>
        <h2>Research and publications</h2>
        <p>
          Discover jurisdiction briefs, sector analysis,
          policy explainers and comparative research.
        </p>
        <span class="module-status">MODULE IN DEVELOPMENT</span>
      </article>
    </section>

    <section class="methodology" id="methodology">
      <p class="eyebrow">EVIDENCE BEFORE RANKINGS</p>
      <h2>Climate claims deserve scrutiny.</h2>
      <p>
        Every assessment will be grounded in published evidence,
        transparent criteria and clearly identified data limitations.
        The Atlas distinguishes verified information, developing
        research and methodological interpretation.
      </p>

      <div class="principles">
        <span>01 / SOURCE-BACKED</span>
        <span>02 / COMPARABLE</span>
        <span>03 / TRANSPARENT</span>
        <span>04 / TRACEABLE</span>
      </div>
    </section>

  </main>

  <footer>
    <span>The Atlas × CLIMATE & ESG ATLAS</span>
    <span>Research-led. Evidence-driven.</span>
  </footer>
`

            try {
              const mapElement = document.getElementById('world-map')
              const detailsElement = document.getElementById('country-details')

              if (!mapElement) {
                throw new Error('Map container not found.')
              }

            const map = L.map(mapElement, {
              worldCopyJump: true
            }).setView([20, 15], 2)
            const countryData = feature(countries, countries.objects.countries)

            const countryNames = codes.customList(
              'countryCodeNumeric',
              '{countryNameEn}'
            )

            const countryCodes = codes.customList(
              'countryCodeNumeric',
              '{countryCodeAlpha3}'
            ) 
            console.log('Singapore code:', countryCodes['702'])
console.log('Malaysia code:', countryCodes['458'])

function showCountryProfile(countryId) {
const isNumericId = /^\d+$/.test(String(countryId))
const numericId = isNumericId
  ? String(countryId).padStart(3, '0')
  : null

const countryName = numericId
  ? countryNames[numericId]
  : countryId

const alpha3Code = numericId
  ? countryCodes[numericId]
  : String(countryId)

const profile = countryProfiles[alpha3Code]
  const details = document.getElementById('country-details')

  if (!profile) {
    details.innerHTML = `
      <h2>${countryName || 'Country profile'}</h2>
      <p>Country profile is currently being developed.</p>
    `
    return
  }

  details.innerHTML = `
    <h2>${profile.identity.name}</h2>
    <p>${profile.identity.region} — Corporate ESG & Climate Regulatory Profile</p>

    <h3>01 — Regulatory Overview</h3>
    <p>${profile.overview.summary || 'Regulatory overview is being developed.'}</p>
    <p><strong>Approach:</strong> ${profile.overview.regulatoryApproach || 'Under research'}</p>

    <h3>02 — Regulatory Frameworks</h3>

    ${profile.frameworks.map(item => `
      <div class="framework-item">
        <h4>${item.name}</h4>
        <p><strong>Category:</strong> ${item.category}</p>
        <p><strong>Status:</strong> ${item.status}</p>
        <p><strong>Coverage:</strong> ${item.entitiesCovered}</p>
        <p><strong>Implementation:</strong> ${item.implementationTimeline || 'Under research'}</p>
        <p><strong>Evidence:</strong> ${item.evidenceStatus}</p>
      </div>
    `).join('')}

    <h3>03 — Regulatory Authorities</h3>

    ${profile.authorities.map(authority => `
      <div class="framework-item">
        <h4>${authority.name}</h4>
        <p>${authority.role || 'Role details under research.'}</p>
      </div>
    `).join('')}

    <h3>04 — Verification</h3>
    <p><strong>Data status:</strong> ${profile.verification.dataStatus}</p>
    <p><strong>Last reviewed:</strong> ${profile.verification.lastReviewed || 'Not yet reviewed'}</p>

    <h3>05 — Research Limitations</h3>
    ${profile.evidence.limitations.map(item => `<p>${item}</p>`).join('')}
  `
}


            L.geoJSON(countryData, {
              style: {
                color: '#9bb58a',
                weight: 1,
                fillColor: '#234b3a',
                fillOpacity: 0.25
              },

              
onEachFeature: (country, layer) => {
  layer.on('click', () => {
    showCountryProfile(country.id)
  })
}

            }).addTo(map)
            // Dedicated selectable marker for Singapore
const singaporeMarker = L.circleMarker([1.3521, 103.8198], {
  radius: 8,
  color: '#ffffff',
  weight: 2,
  fillColor: '#d6b66a',
  fillOpacity: 1
}).addTo(map)

singaporeMarker.bindTooltip('Singapore')

singaporeMarker.on('click', () => {
  showCountryProfile('702')
})
// Dedicated selectable marker for the European Union
const euMarker = L.circleMarker([50.8503, 4.3517], {
  radius: 9,
  color: '#ffffff',
  weight: 2,
  fillColor: '#d6b66a',
  fillOpacity: 1
}).addTo(map)

euMarker.bindTooltip('European Union')

euMarker.on('click', () => {
  showCountryProfile('EU')
})


            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
              attribution: '&copy; OpenStreetMap contributors',
              maxZoom: 19
            }).addTo(map)


            map.whenReady(() => {
              setTimeout(() => {
                map.invalidateSize()
              }, 200)
            })
            } catch (error) {
              console.error(                                  'Atlas map error:', error)

              const detailsElement = document.getElementById('country-details')
              if (detailsElement) {
                detailsElement.textContent =
                  'Map initialization failed: ' + error.message
              }
            }

/* SIDEBAR ACTIVE NAVIGATION */

const navigationLinks = document.querySelectorAll('.nav-link');

const navigationSections = document.querySelectorAll(
  '#overview, #global-climate, #regulations, #companies, #climate-finance, #research, #methodology'
);

const navigationObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navigationLinks.forEach((link) => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  {
    rootMargin: '-20% 0px -65% 0px'
  }
);

navigationSections.forEach((section) => {
  navigationObserver.observe(section);
});

/* =========================================
   GLOBAL CLIMATE INTELLIGENCE — DATA ENGINE
========================================= */


async function initialiseClimateWorkspace() {
  const status = document.getElementById('climate-data-status');
  const countrySelector = document.getElementById('climate-country');

  if (!status || !countrySelector) return;

  // Populate the jurisdiction selector from the country database
  countrySelector.innerHTML = Object.values(climateData.countries)
    .map(country => `
      <option value="${country.identity.code}">
        ${country.identity.name}
      </option>
    `)
    .join('');

  async function loadCountry(countryCode) {
    try {
      status.textContent = 'Retrieving climate observations...';

      const data = await fetchCountryClimateData(countryCode);

      const co2 = data.indicators.co2PerCapita;
      const renewable = data.indicators.renewableEnergy;

      if (!co2.length || !renewable.length) {
        throw new Error('One or more datasets contain no observations.');
      }

      const latestCO2 = co2[co2.length - 1];
      const latestRenewable = renewable[renewable.length - 1];

      // Update retrieval status
      function updateDataStatus(prefix, observation) {
        const statusElement = document.getElementById(`${prefix}-status`);
        const retrievedElement = document.getElementById(`${prefix}-retrieved`);

        const isLive = observation.retrievalStatus === 'Live API retrieval';

        statusElement.textContent = isLive ? 'LIVE DATA' : 'CACHED DATA';
        statusElement.className = isLive
          ? 'data-status data-live'
          : 'data-status data-cached';

        const timestamp = observation.retrievedAt || observation.cacheSavedAt;

        retrievedElement.textContent = timestamp
          ? `Last retrieved: ${new Date(timestamp).toLocaleString('en-IN')}`
          : 'Retrieval time unavailable';
      }

      updateDataStatus('co2', latestCO2);
      updateDataStatus('renewable', latestRenewable);

      // Update indicator provenance
      const co2Indicator = climateData.indicators.co2PerCapita;

      document.getElementById('co2-definition').textContent =
        co2Indicator.definition;

      document.getElementById('co2-coverage-detail').textContent =
        co2Indicator.coverage;

      document.getElementById('co2-interpretation').textContent =
        co2Indicator.interpretation;

      document.getElementById('co2-limitation').textContent =
        co2Indicator.limitation;

      document.getElementById('co2-indicator-code').textContent =
        `INDICATOR: ${co2Indicator.code}`;

      document.getElementById('co2-source-link').href =
        co2Indicator.sourceUrl;

      // Update metrics
      document.getElementById('co2-latest').textContent =
        latestCO2.value.toFixed(3);

      document.getElementById('co2-period').textContent =
        `${latestCO2.year} · Tonnes CO₂e per person`;

      document.getElementById('renewable-latest').textContent =
        `${latestRenewable.value}%`;

      document.getElementById('renewable-period').textContent =
        `${latestRenewable.year} · Final energy consumption`;

      document.getElementById('co2-coverage').textContent = co2.length;
      document.getElementById('renewable-coverage').textContent = renewable.length;

      // Update charts
      renderClimateChart(
        'co2-chart',
        co2,
        '#b8d5a4',
        'Tonnes CO₂e per person'
      );

      renderClimateChart(
        'renewable-chart',
        renewable,
        '#c6ae78',
        'Percentage of final energy consumption'
      );

      // Update source information
      document.getElementById('co2-source').textContent =
        `Source: ${latestCO2.source} · Indicator: ${latestCO2.indicatorCode} · Latest observation: ${latestCO2.year}`;

      document.getElementById('renewable-source').textContent =
        `Source: ${latestRenewable.source} · Indicator: ${latestRenewable.indicatorCode} · Latest observation: ${latestRenewable.year}`;

      status.textContent =
        `${data.country.toUpperCase()} · DATA RETRIEVED`;

    } catch (error) {
      console.error('Climate workspace error:', error);

      status.textContent = 'DATA RETRIEVAL FAILED';

      document.getElementById('co2-chart').textContent =
        'Unable to retrieve CO₂ observations. Please try again later.';

      document.getElementById('renewable-chart').textContent =
        'Unable to retrieve renewable energy observations. Please try again later.';
    }
  }

  // Load the selected country whenever the selection changes
  countrySelector.addEventListener('change', () => {
    loadCountry(countrySelector.value);
  });

  // India remains the default jurisdiction
  countrySelector.value = 'IND';
  await loadCountry('IND');
}




/* HISTORICAL CLIMATE CHART RENDERER */

function renderClimateChart(elementId, observations, lineColor, unit) {
  const container = document.getElementById(elementId);

  if (!container || !observations.length) return;

  const points = observations.slice(-12);

  const width = 600;
  const height = 270;

  const padding = {
    top: 25,
    right: 25,
    bottom: 48,
    left: 75
  };

  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const values = points.map(item => item.value);

  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);

  const range = rawMax - rawMin || 1;
  const minValue = Math.max(0, rawMin - range * 0.1);
  const maxValue = rawMax + range * 0.1;

  const yRange = maxValue - minValue;

  const coordinates = points.map((item, index) => {
    const x = padding.left +
      (index / Math.max(points.length - 1, 1)) * plotWidth;

    const y = padding.top +
      ((maxValue - item.value) / yRange) * plotHeight;

    return {
      x,
      y,
      value: item.value,
      year: item.year
    };
  });

  const linePoints = coordinates
    .map(point => `${point.x},${point.y}`)
    .join(' ');

  // VERTICAL VALUE SCALE

  const yAxis = Array.from({ length: 5 }, (_, index) => {
    const value = minValue + (yRange * index / 4);

    const y = padding.top +
      plotHeight - (plotHeight * index / 4);

    return `
      <line
        x1="${padding.left}"
        y1="${y}"
        x2="${width - padding.right}"
        y2="${y}"
        stroke="#2c3a30"
        stroke-dasharray="3 4"
      />

      <text
        x="${padding.left - 12}"
        y="${y + 4}"
        fill="#9aaa9e"
        font-size="11"
        text-anchor="end"
      >${value.toFixed(2)}</text>
    `;
  }).join('');

  // HORIZONTAL YEAR SCALE

  const yearLabels = coordinates
    .filter((point, index) =>
      index === 0 ||
      index === Math.floor((coordinates.length - 1) / 2) ||
      index === coordinates.length - 1
    )
    .map(point => `
      <text
        x="${point.x}"
        y="${height - 15}"
        fill="#9aaa9e"
        font-size="11"
        text-anchor="middle"
      >${point.year}</text>
    `).join('');

  // DATA POINTS AND TOOLTIP DETAILS

  const circles = coordinates.map(point => `
    <circle
      cx="${point.x}"
      cy="${point.y}"
      r="4"
      fill="${lineColor}"
      stroke="#101a14"
      stroke-width="2"
    >
      <title>${point.year}: ${point.value.toFixed(3)} ${unit}</title>
    </circle>
  `).join('');

  container.innerHTML = `
    <svg
      viewBox="0 0 ${width} ${height}"
      role="img"
      aria-label="CO2 emissions per capita historical trend"
      width="100%"
      height="250"
    >

      ${yAxis}

      <polyline
        points="${linePoints}"
        fill="none"
        stroke="${lineColor}"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />

      ${circles}

      ${yearLabels}

      <text
        x="${padding.left}"
        y="13"
        fill="#9aaa9e"
        font-size="10"
      >${unit}</text>

    </svg>
  `;
}

/* START CLIMATE DATA RETRIEVAL */

initialiseClimateWorkspace();
