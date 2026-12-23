
export function renderLayout(content, activePage = 'overview') {
  const navigation = [
    { id: 'overview', label: 'Overview', number: '00', path: '/the-atlas/' },
    { id: 'climate', label: 'Climate', number: '01', path: '/the-atlas/climate' },
    { id: 'regulations', label: 'Regulations', number: '02', path: '/the-atlas/regulations' },
    { id: 'finance', label: 'Finance', number: '03', path: '/the-atlas/finance' },
    { id: 'research', label: 'Research', number: '04', path: '/the-atlas/research' },
    { id: 'methodology', label: 'Methodology', number: '05', path: '/the-atlas/methodology' }
  ];

  const navigationHTML = navigation.map(item => `
    <a class="atlas-drawer-link ${activePage === item.id ? 'active' : ''}"
       href="${item.path}"
       ${activePage === item.id ? 'aria-current="page"' : ''}>
      <span class="drawer-number">${item.number}</span>
      <span class="drawer-label">${item.label}</span>
      <span class="drawer-arrow">↗</span>
    </a>
  `).join('');

  document.querySelector('#app').innerHTML = `
    <header class="site-header">

      <a class="brand" href="/the-atlas/">
        <img class="brand-logo"
             src="/the-atlas/brand/the-atlas-emblem.png"
             alt="THE ATLAS emblem"/>
        <span>
          THE ATLAS
          <small>CLIMATE &amp; ESG INTELLIGENCE</small>
        </span>
      </a>

      <button class="atlas-nav-toggle"
              type="button"
              aria-expanded="false"
              aria-controls="atlas-navigation">
        <span class="nav-toggle-label">EXPLORE</span>
        <span class="nav-toggle-icon" aria-hidden="true">
          <i></i><i></i>
        </span>
      </button>

      <nav class="atlas-drawer"
           id="atlas-navigation"
           aria-label="Main navigation">
        <div class="drawer-heading">
          <span>THE ATLAS INDEX</span>
          <span>DESTINATIONS / 06</span>
        </div>

        ${navigationHTML}

        <div class="drawer-footer">
          <span>CLIMATE &amp; ESG INTELLIGENCE</span>
          <span>RESEARCH-LED. EVIDENCE-DRIVEN.</span>
        </div>
      </nav>

    </header>

    <main class="dashboard">${content}</main>

    <footer>
      <span>THE ATLAS × CLIMATE &amp; ESG ATLAS</span>
      <span>Research-led. Evidence-driven.</span>
    </footer>
  `;
}
