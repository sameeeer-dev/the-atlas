
export function renderRegulations() {
  return `
    <section class="page-intro">
      <p class="eyebrow">02 / REGULATORY INTELLIGENCE</p>
      <h1>Explore the global regulatory landscape.</h1>
      <p class="intro">
        Investigate how jurisdictions regulate corporate sustainability
        disclosure, emissions and climate-related risks.
      </p>
    </section>

    <section class="atlas-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">GLOBAL COVERAGE</p>
          <h2>Regulatory jurisdictions</h2>
        </div>
        <span class="section-note">SELECT A JURISDICTION</span>
      </div>

      <!-- FULL-WIDTH WORLD MAP -->
      <div class="map-panel">
        <div class="panel-heading">
          <span>GLOBAL REGULATORY MAP</span>
          <span>SELECT A COUNTRY TO EXPLORE ↗</span>
        </div>

        <div
          id="world-map"
          role="application"
          aria-label="Interactive world map"
        ></div>
      </div>

      <!-- COUNTRY PROFILE BELOW MAP -->
      <div class="country-panel">
        <div class="panel-heading">
          <span>JURISDICTION PROFILE</span>
          <span id="profile-region">AWAITING SELECTION</span>
        </div>

        <div id="country-details">
          <div class="profile-empty">
            <p class="eyebrow">REGULATORY DATABASE</p>
            <h3>Select a jurisdiction on the map.</h3>
            <p>
              Explore regulatory frameworks, authorities,
              implementation status and research limitations.
            </p>
          </div>
        </div>
      </div>
    </section>
  `;
}
  