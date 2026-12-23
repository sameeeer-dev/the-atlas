
export function renderClimate() {
  return `
    <section class="climate-page-heading">
      <div>
        <p class="eyebrow">01 / GLOBAL CLIMATE INTELLIGENCE</p>
        <h1>Understanding the climate transition.</h1>
        <p>
          Explore emissions, energy systems and national climate
          indicators through documented datasets.
        </p>
      </div>

      <div class="climate-heading-note">
        <span>THE ATLAS / OBSERVATORY 01</span>
        <span>GLOBAL DATA · INDIA FIRST</span>
      </div>
    </section>

    <section class="climate-section">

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
    <!-- COMPARATIVE ANALYSIS -->

    <section class="climate-comparison-section">

      <div class="comparison-intro">
        <div>
          <p class="eyebrow">02 / COMPARATIVE CLIMATE INTELLIGENCE</p>
          <h2>Climate outcomes, compared.</h2>
          <p>
            Explore how national emissions trajectories differ
            across countries and over time.
                    </p>
        </div>

        <span id="comparison-selected-period">
  1970 — 2024
</span>
      </div>

      <div class="comparison-explore">

        <div class="comparison-explore-heading">
          <div>
            <p class="eyebrow">EXPLORE THE DATA</p>
            <h3>Choose a historical period</h3>
          </div>

          <span id="comparison-selected-period">
            1970 — 2024
          </span>
        </div>

        <div class="comparison-period-controls">

          <label>
            FROM
            <select id="comparison-start-year">
              <option value="1970" selected>1970</option>
              <option value="1980">1980</option>
              <option value="1990">1990</option>
              <option value="2000">2000</option>
              <option value="2010">2010</option>
              <option value="2020">2020</option>
            </select>
          </label>

          <label>
            TO
            <select id="comparison-end-year">
              <option value="2024" selected>2024</option>
              <option value="2020">2020</option>
              <option value="2010">2010</option>
              <option value="2000">2000</option>
              <option value="1990">1990</option>
              <option value="1980">1980</option>
            </select>
          </label>

          <button type="button" id="comparison-period-reset">
            RESET PERIOD
          </button>

        </div>
      </div>


        <span class="comparison-period">1970 — 2024</span>
      </div>

      <div class="comparison-chart-panel">
        <div class="panel-heading">
          <span>CO₂ EMISSIONS PER CAPITA</span>
          <span>10 JURISDICTIONS</span>
        </div>

        <div id="comparison-chart">
          <p>Preparing comparative observations...</p>
        </div>

        <div id="comparison-legend" class="comparison-country-legend">
        </div>
      </div>

      <div class="comparison-note">
        <p class="eyebrow">READING THE EVIDENCE</p>
        <p>
          Values represent territorial CO₂ emissions per capita.
          Missing observations are shown as gaps rather than
          interpreted as zero.
        </p>
      </div>

    </section>
  `;
}