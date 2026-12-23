
import {
  fetchClimateComparisonData
} from './data/climateApi.js';

import {
  buildClimateComparison,
  getDefaultComparisonCountries
} from './data/climateComparison.js';

const COUNTRY_COLORS = {
  IND: '#e0bd78',
  BRA: '#83b8a5',
  DEU: '#8eadd8',
  CHN: '#d28b82',
  USA: '#b09bd8',
  JPN: '#dc91b2',
  GBR: '#83c4cf',
  AUS: '#c6a77f',
  ZAF: '#a8bd83',
  IDN: '#d68f70'
};

let activeCountries = new Set();
let highlightedCountry = null;
let currentComparison = null;
let selectedStartYear = 1970;
let selectedEndYear = 2024;

export async function initialiseClimateComparison() {
  const chart = document.getElementById('comparison-chart');
  const legend = document.getElementById('comparison-legend');

  if (!chart || !legend) return;

  chart.innerHTML = '<p>Retrieving comparison observations...</p>';

  try {
    const retrieval = await fetchClimateComparisonData(
      getDefaultComparisonCountries(),
      'co2PerCapita'
    );

    currentComparison = buildClimateComparison(retrieval, {
      startYear: 1970,
      endYear: 2024
    });

    if (!currentComparison.timeline.length) {
      throw new Error('No comparison observations are available.');
    }

    activeCountries = new Set(
      currentComparison.series.map(country => country.countryCode)
    );

    highlightedCountry = null;

    window.atlasClimateComparison = currentComparison;

    renderComparisonWorkspace();
        initialiseComparisonPeriodControls();

  } catch (error) {
    console.error('Climate comparison error:', error);

    chart.innerHTML = `
      <p>Unable to load the comparison dataset.</p>
      <p>${error.message}</p>
    `;
  }
}

function renderComparisonWorkspace() {
  const chart = document.getElementById('comparison-chart');
  const legend = document.getElementById('comparison-legend');

  if (!chart || !legend || !currentComparison) return;

  renderComparisonChart(currentComparison, chart);
  renderComparisonLegend(currentComparison, legend);
}

function renderComparisonChart(comparison, container) {
  const timeline = comparison.timeline.filter(item =>
  item.year >= selectedStartYear &&
  item.year <= selectedEndYear
);

  const width = 1100;
  const height = 480;

  const padding = {
    top: 35,
    right: 45,
    bottom: 65,
    left: 90
  };

  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const allValues = timeline.flatMap(item =>
    comparison.series
      .filter(country => activeCountries.has(country.countryCode))
      .map(country => item.values[country.countryCode])
      .filter(value => value !== null && value !== undefined)
  );

  if (!allValues.length) {
    container.textContent = 'No valid observations are available.';
    return;
  }

  const rawMax = Math.max(...allValues);
  const maxValue = Math.ceil(rawMax / 2) * 2 + 2;

  const firstYear = timeline[0].year;
  const lastYear = timeline[timeline.length - 1].year;

  const xPosition = year =>
    padding.left +
    ((year - firstYear) / (lastYear - firstYear)) * plotWidth;

  const yPosition = value =>
    padding.top +
    ((maxValue - value) / maxValue) * plotHeight;

  const yAxis = Array.from({ length: 6 }, (_, index) => {
    const value = maxValue - (maxValue / 5) * index;
    const y = yPosition(value);

    return `
      <line
        x1="${padding.left}"
        y1="${y}"
        x2="${width - padding.right}"
        y2="${y}"
        stroke="#34445a"
        stroke-dasharray="3 6"
      />

      <text
        x="${padding.left - 15}"
        y="${y + 4}"
        fill="#aebbd0"
        font-size="12"
        text-anchor="end"
      >${value.toFixed(0)}</text>
    `;
  }).join('');

  const yearTicks = [];

const tickInterval =
  selectedEndYear - selectedStartYear <= 20 ? 5 : 10;

for (
  let year = Math.ceil(selectedStartYear / tickInterval) * tickInterval;
  year <= selectedEndYear;
  year += tickInterval
) {
  yearTicks.push(year);
}

if (!yearTicks.includes(selectedStartYear)) {
  yearTicks.unshift(selectedStartYear);
}

if (!yearTicks.includes(selectedEndYear)) {
  yearTicks.push(selectedEndYear);
}

  const xAxis = yearTicks.map(year => `
    <text
      x="${xPosition(year)}"
      y="${height - 25}"
      fill="#a5b2aa"
      font-size="12"
      text-anchor="middle"
    >${year}</text>
  `).join('');

  const lines = comparison.series
    .filter(country => activeCountries.has(country.countryCode))
    .map(country => {
      const segments = [];
      let currentSegment = [];

      timeline.forEach(item => {
        const value = item.values[country.countryCode];

        if (value === null || value === undefined) {
          if (currentSegment.length) {
            segments.push(currentSegment);
            currentSegment = [];
          }
          return;
        }

        currentSegment.push({
          year: item.year,
          value
        });
      });

      if (currentSegment.length) {
        segments.push(currentSegment);
      }

      const isHighlighted =
        highlightedCountry === country.countryCode;

      const isAnotherHighlighted =
        highlightedCountry !== null && !isHighlighted;

      return segments.map(segment => {
        const points = segment.map(point =>
          `${xPosition(point.year)},${yPosition(point.value)}`
        ).join(' ');

        return `
          <polyline
            points="${points}"
            fill="none"
            stroke="${COUNTRY_COLORS[country.countryCode]}"
            stroke-width="${isHighlighted ? 4 : 2.5}"
            stroke-linecap="round"
            stroke-linejoin="round"
            opacity="${isAnotherHighlighted ? 0.18 : 0.95}"
            data-country="${country.countryCode}"
          />
        `;
      }).join('');
    }).join('');

  const tooltipPoints = comparison.series
    .filter(country => activeCountries.has(country.countryCode))
    .flatMap(country =>
      timeline.map(item => {
        const value = item.values[country.countryCode];

        if (value === null || value === undefined) return '';

        return `
          <circle
            class="comparison-data-point"
            cx="${xPosition(item.year)}"
            cy="${yPosition(value)}"
            r="7"
            fill="${COUNTRY_COLORS[country.countryCode]}"
            opacity="0"
            data-country="${country.countryCode}"
            data-name="${country.countryName}"
            data-year="${item.year}"
            data-value="${value}"
          />
        `;
      })
    ).join('');

  container.innerHTML = `
    <div class="comparison-chart-meta">
  <span>ANNUAL OBSERVATIONS · MISSING VALUES SHOWN AS GAPS</span>
</div>

    <div class="comparison-chart-wrapper">
      <svg
        viewBox="0 0 ${width} ${height}"
        role="img"
        aria-label="Historical comparison of CO2 emissions per capita across ten countries"
        width="100%"
      >
        ${yAxis}
        ${xAxis}
        ${lines}
        ${tooltipPoints}

        <text
          x="${padding.left}"
          y="18"
          fill="#a5b2aa"
          font-size="12"
        >Tonnes CO₂ equivalent per person</text>
      </svg>

      <div class="comparison-tooltip" id="comparison-tooltip">
      </div>
    </div>
  `;

  attachChartInteractions(container);
}

function renderComparisonLegend(comparison, container) {
  container.innerHTML = `
    <div class="comparison-legend-controls">
      <span>SELECT COUNTRIES TO DISPLAY</span>
      <button type="button" id="comparison-reset">
        SHOW ALL COUNTRIES ↺
      </button>
    </div>

    <div class="comparison-legend-grid">
      ${comparison.series.map(country => {
        const active = activeCountries.has(country.countryCode);

        return `
          <button
            type="button"
            class="comparison-legend-item ${active ? 'is-active' : 'is-hidden'}"
            data-country="${country.countryCode}"
            aria-pressed="${active}"
          >
            <span
              class="comparison-legend-dot"
              style="background:${COUNTRY_COLORS[country.countryCode]}"
            ></span>

            <span>${country.countryName}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('.comparison-legend-item')
    .forEach(button => {
      button.addEventListener('click', () => {
        const countryCode = button.dataset.country;

        if (activeCountries.has(countryCode)) {
          activeCountries.delete(countryCode);
        } else {
          activeCountries.add(countryCode);
        }

        highlightedCountry = null;
        renderComparisonWorkspace();
      });

      button.addEventListener('mouseenter', () => {
        highlightedCountry = button.dataset.country;
        renderComparisonChart(
          currentComparison,
          document.getElementById('comparison-chart')
        );
      });

      button.addEventListener('mouseleave', () => {
        highlightedCountry = null;
        renderComparisonChart(
          currentComparison,
          document.getElementById('comparison-chart')
        );
      });
    });

  container.querySelector('#comparison-reset')
    .addEventListener('click', () => {
      activeCountries = new Set(
        currentComparison.series.map(country => country.countryCode)
      );

      highlightedCountry = null;
      renderComparisonWorkspace();
    });
}

function attachChartInteractions(container) {
  const tooltip = container.querySelector('#comparison-tooltip');

  container.querySelectorAll('.comparison-data-point')
    .forEach(point => {
      point.addEventListener('mouseenter', () => {
        tooltip.innerHTML = `
          <strong>${point.dataset.name}</strong>
          <span>${point.dataset.year}</span>
          <strong>${Number(point.dataset.value).toFixed(3)}</strong>
          <small>tonnes CO₂e per person</small>
        `;

        tooltip.style.display = 'block';
      });

      point.addEventListener('mousemove', event => {
        const bounds = container
          .querySelector('.comparison-chart-wrapper')
          .getBoundingClientRect();

        tooltip.style.left = `${event.clientX - bounds.left + 12}px`;
        tooltip.style.top = `${event.clientY - bounds.top + 12}px`;
      });

      point.addEventListener('mouseleave', () => {
        tooltip.style.display = 'none';
      });
    });
}

function initialiseComparisonPeriodControls() {
  const startSelect = document.getElementById('comparison-start-year');
  const endSelect = document.getElementById('comparison-end-year');
  const periodLabel = document.getElementById('comparison-selected-period');
  const resetButton = document.getElementById('comparison-period-reset');

  if (!startSelect || !endSelect || !periodLabel || !resetButton) {
    return;
  }

  function updatePeriod() {
    selectedStartYear = Number(startSelect.value);
    selectedEndYear = Number(endSelect.value);

    if (selectedStartYear > selectedEndYear) {
      if (document.activeElement === startSelect) {
        selectedEndYear = selectedStartYear;
        endSelect.value = String(selectedEndYear);
      } else {
        selectedStartYear = selectedEndYear;
        startSelect.value = String(selectedStartYear);
      }
    }

    periodLabel.textContent =
      `${selectedStartYear} — ${selectedEndYear}`;

    renderComparisonChart(
      currentComparison,
      document.getElementById('comparison-chart')
    );
  }

  startSelect.addEventListener('change', updatePeriod);
  endSelect.addEventListener('change', updatePeriod);

  resetButton.addEventListener('click', () => {
    selectedStartYear = 1970;
    selectedEndYear = 2024;

    startSelect.value = '1970';
    endSelect.value = '2024';

    periodLabel.textContent = '1970 — 2024';

    renderComparisonChart(
      currentComparison,
      document.getElementById('comparison-chart')
    );
  });
}
