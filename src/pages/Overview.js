
import { renderOverviewMetrics } from '../components/OverviewMetrics.js';
import developments from '../data/developments.js';

function renderLatestDevelopments() {
  if (developments.length === 0) {
    return `
      <div class="developments-empty">
        <p>No developments have been recorded yet.</p>
      </div>
    `;
  }

  return developments.map(item => `
    <article class="development-card">
      <div class="development-meta">
        <span>${item.jurisdictionCode}</span>
        <span>${item.developmentType}</span>
        <span>${item.regulatoryStatus}</span>
      </div>

      <h3>${item.title}</h3>
      <p>${item.summary}</p>

      <div class="development-footer">
        <span>${item.announcementDate}</span>
        <span>${item.evidenceStatus}</span>
      </div>

      <a href="${item.source.url}" target="_blank"
         rel="noopener noreferrer">
        Read the official source ↗
      </a>
    </article>
  `).join('');
}

export function renderOverview() {
  return `
    <section class="cinematic-hero">

      <div class="hero-atmosphere"></div>

      <div class="hero-topline">
        <span>THE GLOBAL ENVIRONMENTAL INTELLIGENCE PLATFORM</span>
        <span>EST. / THE ATLAS</span>
      </div>

      <div class="cinematic-hero-layout">

        <div class="cinematic-hero-content">
          <p class="eyebrow">A PLANET IN TRANSITION</p>

          <h1>
            Understanding<br>
            our <span>living planet.</span>
          </h1>

          <p class="cinematic-intro">
            An exploration of the environmental, economic and
            regulatory forces shaping our shared future.
          </p>

          <div class="cinematic-actions">
            <a class="cinematic-primary" href="/the-atlas/climate">
              Explore the atlas <span>↗</span>
            </a>

            <a class="cinematic-secondary"
               href="/the-atlas/methodology">
              Our approach
            </a>
          </div>

          <div class="hero-index">
            <span>01</span>
            <span>GLOBAL PERSPECTIVE / INDIA FIRST</span>
          </div>
        </div>

        <div class="hero-planet">
          <div class="planet-orbit orbit-one"></div>
          <div class="planet-orbit orbit-two"></div>

          <div class="planet-glow"></div>

          <div class="hero-globe-frame">
            <div id="planetary-globe"
                 role="img"
                 aria-label="Interactive three-dimensional Earth globe">
            </div>
          </div>

          <div class="planet-coordinate">
            <span>PLANET EARTH</span>
            <span>GLOBAL OBSERVATORY</span>
          </div>

          <div class="planet-side-label">OUR SHARED HOME</div>
        </div>

      </div>

      <div class="hero-bottomline">
        <span>CLIMATE</span>
        <span class="hero-bottom-divider"></span>
        <span>GOVERNANCE</span>
        <span class="hero-bottom-divider"></span>
        <span>CAPITAL</span>
        <span class="hero-bottom-divider"></span>
        <span>KNOWLEDGE</span>
        <a href="#atlas-discovery">SCROLL TO EXPLORE ↓</a>
      </div>

    </section>

    <section class="editorial-introduction" id="atlas-discovery" data-reveal>
      <div class="editorial-number">01 / THE ATLAS PERSPECTIVE</div>

      <div class="editorial-copy">
        <p class="eyebrow">A CONNECTED WORLD</p>

        <h2>
          The future of our planet
          is shaped by <span>connected systems.</span>
        </h2>

        <p>
          Climate, policy, finance and research are deeply
          interconnected. THE ATLAS brings these dimensions
          into one place to support a clearer understanding
          of the sustainability transition.
        </p>
      </div>
    </section>

    <section class="intelligence-overview" data-reveal>
      <div class="editorial-section-heading">
        <div>
          <p class="eyebrow">02 / THE INTELLIGENCE LANDSCAPE</p>
          <h2>Explore the evidence.</h2>
        </div>

        <p>
          A growing knowledge base of environmental data,
          regulatory frameworks and documented developments.
        </p>
      </div>

      <div id="overview-metrics" class="editorial-metrics">
        ${renderOverviewMetrics()}
      </div>
    </section>

    <section class="atlas-discovery" data-reveal>
      <div class="editorial-section-heading">
        <div>
          <p class="eyebrow">03 / EXPLORE THE ATLAS</p>
          <h2>Four lenses. One changing world.</h2>
        </div>
      </div>

      <div class="atlas-feature-list">

        <a class="atlas-feature" href="/the-atlas/climate">
          <span class="feature-number">01</span>
          <div class="feature-main">
            <span class="feature-category">PLANETARY SYSTEMS</span>
            <h3>Climate</h3>
            <p>
              Understand emissions, energy systems and
              the global climate transition.
            </p>
          </div>
          <span class="feature-arrow">↗</span>
        </a>

        <a class="atlas-feature" href="/the-atlas/regulations">
          <span class="feature-number">02</span>
          <div class="feature-main">
            <span class="feature-category">GLOBAL GOVERNANCE</span>
            <h3>Regulations</h3>
            <p>
              Explore the policies and frameworks shaping
              sustainability governance.
            </p>
          </div>
          <span class="feature-arrow">↗</span>
        </a>

        <a class="atlas-feature" href="/the-atlas/finance">
          <span class="feature-number">03</span>
          <div class="feature-main">
            <span class="feature-category">CAPITAL & TRANSITION</span>
            <h3>Finance</h3>
            <p>
              Follow the evolving relationship between
              capital and the climate transition.
            </p>
          </div>
          <span class="feature-arrow">↗</span>
        </a>

        <a class="atlas-feature" href="/the-atlas/research">
          <span class="feature-number">04</span>
          <div class="feature-main">
            <span class="feature-category">KNOWLEDGE & ANALYSIS</span>
            <h3>Research</h3>
            <p>
              Discover documented developments, analysis
              and sustainability research.
            </p>
          </div>
          <span class="feature-arrow">↗</span>
        </a>

      </div>
    </section>

    <section class="latest-intelligence" data-reveal>
      <div class="editorial-section-heading">
        <div>
          <p class="eyebrow">04 / RECENT DEVELOPMENTS</p>
          <h2>Signals of change.</h2>
        </div>

        <a class="editorial-text-link" href="/the-atlas/research">
          Explore research ↗
        </a>
      </div>

      <div id="overview-developments" class="developments-list">
        ${renderLatestDevelopments()}
      </div>
    </section>

    <section class="closing-statement" data-reveal>
      <p class="eyebrow">THE ATLAS / CLIMATE & ESG INTELLIGENCE</p>
      <h2>
        Understand the systems.<br>
        <span>See the bigger picture.</span>
      </h2>
      <a href="/the-atlas/methodology">
        Explore our methodology ↗
      </a>
    </section>
  `;
}

let overviewObserver;

export function initialiseOverviewExperience() {
  // Disconnect any previous observer.
  overviewObserver?.disconnect();

  const sections = document.querySelectorAll('[data-reveal]');

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    sections.forEach(section => {
      section.classList.add('is-visible');
    });
    return;
  }

  overviewObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          overviewObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -55px 0px'
    }
  );

  sections.forEach(section => {
    overviewObserver.observe(section);
  });
}
