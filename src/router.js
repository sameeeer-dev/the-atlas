
import { renderLayout } from './layout.js';
import { initialiseClimateWorkspace } from './climate-engine.js';
import {
  renderOverview,
  initialiseOverviewExperience
} from './pages/Overview.js';
import { renderClimate } from './pages/Climate.js';
import { renderRegulations } from './pages/Regulations.js';
import { renderFinance } from './pages/Finance.js';
import { renderResearch } from './pages/Research.js';
import { renderMethodology } from './pages/Methodology.js';
import { initialiseRegulatoryMap } from './regulatory-engine.js';
import { createPlanetaryGlobe } from './components/PlanetaryGlobe.js';


const pages = {
  '/the-atlas/': {
  id: 'overview',
  render: renderOverview,
  onEnter: () => {
    const container = document.querySelector('#planetary-globe');

    if (container) {
      createPlanetaryGlobe(container);
    }
     initialiseOverviewExperience();
  }
},
  '/the-atlas/climate': {
  id: 'climate',
  render: renderClimate,
  onEnter: initialiseClimateWorkspace
},

  '/the-atlas/regulations': {
  id: 'regulations',
  render: renderRegulations,
  onEnter: initialiseRegulatoryMap
},

  '/the-atlas/finance': {
    id: 'finance',
    render: renderFinance
  },
  '/the-atlas/research': {
    id: 'research',
    render: renderResearch
  },
  '/the-atlas/methodology': {
    id: 'methodology',
    render: renderMethodology
  }
};

function getCurrentPath() {
  const path = window.location.pathname;

  if (path === '/the-atlas') {
    return '/the-atlas/';
  }

  return path;
}

export function renderCurrentPage() {
  const path = getCurrentPath();
  const page = pages[path] || pages['/the-atlas/'];

  renderLayout(page.render(), page.id);
page.onEnter?.();
window.scrollTo(0, 0);
}

export function initialiseRouter() {
  
document.addEventListener('click', event => {
  const toggle = event.target.closest('.atlas-nav-toggle');

  if (toggle) {
    const header = document.querySelector('.site-header');
    const isOpen = header.classList.toggle('nav-open');

    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.querySelector('.nav-toggle-label').textContent =
      isOpen ? 'CLOSE' : 'EXPLORE';

    return;
  }

  const link = event.target.closest('.atlas-drawer a, .brand');

  if (!link) {
    return;
  }

  const url = new URL(link.href);

  if (url.origin !== window.location.origin) {
    return;
  }

  if (!url.pathname.startsWith('/the-atlas')) {
    return;
  }

  event.preventDefault();

  document.querySelector('.site-header')?.classList.remove('nav-open');

  const toggleButton = document.querySelector('.atlas-nav-toggle');

  if (toggleButton) {
    toggleButton.setAttribute('aria-expanded', 'false');
    toggleButton.querySelector('.nav-toggle-label').textContent = 'EXPLORE';
  }

  window.history.pushState({}, '', url.pathname);
  renderCurrentPage();
});


  window.addEventListener('popstate', renderCurrentPage);

  renderCurrentPage();
}
