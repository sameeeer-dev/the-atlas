import { fetchCountryClimateData } from './data/climateApi.js';
import climateData from './data/climate.js';
import { initialiseClimateComparison } from './climate-comparison-engine.js';
export async function initialiseClimateWorkspace() {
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

  await initialiseClimateComparison();
}




/* HISTORICAL CLIMATE CHART RENDERER */


/* RESPONSIVE HISTORICAL CLIMATE CHART RENDERER */

function renderClimateChart(elementId, observations, lineColor, unit) {
  const container = document.getElementById(elementId);

  if (!container || !observations.length) return;

  const points = observations
    .filter(item => Number.isFinite(Number(item.value)))
    .slice(-12);

  if (!points.length) {
    container.textContent = 'No valid observations available.';
    return;
  }

  const width = 720;
  const height = 320;

  const padding = {
    top: 38,
    right: 28,
    bottom: 48,
    left: 78
  };

  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const values = points.map(item => Number(item.value));

  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const range = rawMax - rawMin;

  const buffer = range === 0
    ? Math.max(Math.abs(rawMax) * 0.1, 1)
    : range * 0.12;

  const minValue = Math.max(0, rawMin - buffer);
  const maxValue = rawMax + buffer;
  const yRange = maxValue - minValue || 1;

  const coordinates = points.map((item, index) => ({
    x: padding.left +
      (index / Math.max(points.length - 1, 1)) * plotWidth,

    y: padding.top +
      ((maxValue - Number(item.value)) / yRange) * plotHeight,

    value: Number(item.value),
    year: item.year
  }));

  const linePoints = coordinates
    .map(point => `${point.x},${point.y}`)
    .join(' ');

  /* Y-AXIS GRID AND LABELS */

  const yAxis = Array.from({ length: 5 }, (_, index) => {
    const value = maxValue - (yRange * index / 4);
    const y = padding.top + (plotHeight * index / 4);

    return `
      <line
        x1="${padding.left}"
        y1="${y}"
        x2="${width - padding.right}"
        y2="${y}"
        stroke="#53666A"
        stroke-opacity="0.45"
        stroke-dasharray="3 5"
      />

      <text
        x="${padding.left - 13}"
        y="${y + 4}"
        text-anchor="end"
        font-size="11"
        fill="#AAB9BA"
      >${value.toFixed(2)}</text>
    `;
  }).join('');

  /* YEAR LABELS */

  const labelIndexes = [
    0,
    Math.floor((coordinates.length - 1) / 2),
    coordinates.length - 1
  ];

  const yearLabels = [...new Set(labelIndexes)]
    .map(index => coordinates[index])
    .map(point => `
      <text
        x="${point.x}"
        y="${height - 14}"
        text-anchor="middle"
        font-size="11"
        fill="#AAB9BA"
      >${point.year}</text>
    `).join('');

  /* DATA POINTS */

  const circles = coordinates.map(point => `
    <circle
      cx="${point.x}"
      cy="${point.y}"
      r="4.5"
      fill="${lineColor}"
      stroke="#142333"
      stroke-width="2"
    >
      <title>${point.year}: ${point.value.toFixed(3)} ${unit}</title>
    </circle>
  `).join('');

  container.innerHTML = `
    <svg
      viewBox="0 0 ${width} ${height}"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Historical trend: ${unit}"
      width="100%"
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
        y="18"
        font-size="11"
        fill="#AAB9BA"
      >${unit}</text>
    </svg>
  `;
}


/* START CLIMATE DATA RETRIEVAL */


