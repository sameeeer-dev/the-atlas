
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

import { setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

setWorkerUrl(workerUrl);

import countries from '../node_modules/world-atlas/countries-10m.json';
import { feature } from 'topojson-client';
import codes from 'country-codes-list';

import countryProfiles from './data/countries.js';
import developments, {
  validateDevelopments
} from './data/developments.js';

import regulatorySources, {
  validateSourceRegistry
} from './data/sources.js';

export function initialiseRegulatoryMap() {
  const mapElement = document.getElementById('world-map');
  const detailsElement = document.getElementById('country-details');

  if (!mapElement || !detailsElement) return;

  try {
    // Validate the regulatory data
    validateDevelopments(developments);
    validateSourceRegistry(regulatorySources, countryProfiles);

    // Prepare geographical data
    const countryData = feature(
      countries,
      countries.objects.countries
    );

    const countryNames = codes.customList(
      'countryCodeNumeric',
      '{countryNameEn}'
    );

    const countryCodes = codes.customList(
      'countryCodeNumeric',
      '{countryCodeAlpha3}'
    );

    // Display selected country profile
    function showCountryProfile(countryId) {
      const isNumericId = /^\d+$/.test(String(countryId));

      const numericId = isNumericId
        ? String(countryId).padStart(3, '0')
        : null;

      const countryName = numericId
        ? countryNames[numericId]
        : countryId;

      const alpha3Code = numericId
        ? countryCodes[numericId]
        : String(countryId);

      const profile = countryProfiles[alpha3Code];

      if (!profile) {
        detailsElement.innerHTML = `
          <h2>${countryName || 'Country profile'}</h2>
          <p>Country profile is currently being developed.</p>
        `;
        return;
      }

      detailsElement.innerHTML = `
        <h2>${profile.identity.name}</h2>
        <p>${profile.identity.region} — Corporate ESG & Climate Regulatory Profile</p>

        <h3>01 — Regulatory Overview</h3>
        <p>${profile.overview.summary || 'Regulatory overview is being developed.'}</p>
        <p><strong>Approach:</strong> ${profile.overview.regulatoryApproach || 'Under research'}</p>

        <h3>02 — Regulatory Frameworks</h3>

        ${profile.frameworks.map(item => `
          <div class="framework-item">
            <h4>${item.name}</h4>
            <p><strong class="framework-label">Category:</strong> ${item.category}</p>
<p><strong class="framework-label">Status:</strong> ${item.status}</p>
<p><strong class="framework-label">Coverage:</strong> ${item.entitiesCovered}</p>
<p><strong class="framework-label">Implementation:</strong> ${item.implementationTimeline || 'Under research'}</p>
<p><strong class="framework-label">Evidence:</strong> ${item.evidenceStatus}</p>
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
      `;
    }

    
    // Initialise the MapLibre world map
    const map = new maplibregl.Map({
      container: mapElement,
      style: 'https://tiles.openfreemap.org/styles/positron',
      center: [15, 20],
      zoom: 2,
      renderWorldCopies: false,
      attributionControl: true
    });

    // Add navigation controls
    map.addControl(
      new maplibregl.NavigationControl(),
      'top-left'
    );

    // Add country boundaries after the map loads
    map.on('load', () => {
      map.addSource('atlas-countries', {
        type: 'geojson',
        data: countryData
      });

      map.addLayer({
  id: 'atlas-country-fills',
  type: 'fill',
  source: 'atlas-countries',
  paint: {
    'fill-color': '#A9C7B5',
    'fill-opacity': 0
  }
});

      map.addLayer({
        id: 'atlas-country-borders',
        type: 'line',
        source: 'atlas-countries',
        layout: {
         visibility: 'none'
        },
        paint: {
          'line-color': '#789078',
          'line-width': 0.8
        }
      });

      // Highlight countries when the pointer moves over them
      map.on('mouseenter', 'atlas-country-fills', () => {
        map.getCanvas().style.cursor = 'pointer';
      });

      map.on('mouseleave', 'atlas-country-fills', () => {
        map.getCanvas().style.cursor = '';
      });

      // Open the selected country's profile
      map.on('click', 'atlas-country-fills', event => {
        const country = event.features?.[0];

        if (country?.id !== undefined) {
          showCountryProfile(country.id);
        }
      });

      map.resize();
    });

    // Singapore marker
    const singaporeMarker = new maplibregl.Marker({
      color: '#9F493B'
    })
      .setLngLat([103.8198, 1.3521])
      .setPopup(
        new maplibregl.Popup({ offset: 25 })
          .setText('Singapore')
      )
      .addTo(map);

    singaporeMarker.getElement().addEventListener('click', () => {
      showCountryProfile('702');
    });

    // European Union marker
    const euMarker = new maplibregl.Marker({
      color: '#9F493B'
    })
      .setLngLat([4.3517, 50.8503])
      .setPopup(
        new maplibregl.Popup({ offset: 25 })
          .setText('European Union')
      )
      .addTo(map);

    euMarker.getElement().addEventListener('click', () => {
      showCountryProfile('EU');
    });

    // Resize after the page has settled
    setTimeout(() => map.resize(), 300);

    return map;


  } catch (error) {
    console.error('Atlas map error:', error);

    detailsElement.textContent =
      'Map initialization failed: ' + error.message;
  }
}
