
import climateData from './climate.js';

const WORLD_BANK_API = '/worldbank/v2';

function buildClimateApiUrl(countryCode, indicatorCode) {
  if (import.meta.env.DEV) {
    return `${WORLD_BANK_API}/country/${countryCode}/indicator/${indicatorCode}?format=json&per_page=100`;
  }

  return `/api/worldbank/${countryCode}?indicator=${encodeURIComponent(indicatorCode)}`;
}
const CACHE_PREFIX = 'atlas_climate_';

function saveClimateCache(key, observations) {
  try {
    const cacheEntry = {
      observations,
      savedAt: new Date().toISOString()
    };

    localStorage.setItem(
      `${CACHE_PREFIX}${key}`,
      JSON.stringify(cacheEntry)
    );
  } catch (error) {
    console.warn('Climate cache could not be saved:', error);
  }
}

function readClimateCache(key) {
  try {
    const stored = localStorage.getItem(
      `${CACHE_PREFIX}${key}`
    );

    if (!stored) return null;

    const cacheEntry = JSON.parse(stored);

    if (
      !Array.isArray(cacheEntry.observations) ||
      !cacheEntry.savedAt
    ) {
      return null;
    }

    return cacheEntry;
  } catch (error) {
    console.warn('Climate cache could not be read:', error);
    return null;
  }
}

export async function fetchClimateIndicator(
  countryCode,
  indicatorKey
) {
  const country = climateData.countries[countryCode];
  const indicator = climateData.indicators[indicatorKey];

  if (!country || !indicator) {
    throw new Error('Country or climate indicator not found.');
  }

  const cacheKey = `${countryCode}_${indicatorKey}`;

  try {
    const response = await fetch(
  buildClimateApiUrl(countryCode, indicator.code)
);

    if (!response.ok) {
      throw new Error(`World Bank API error: ${response.status}`);
    }

    const result = await response.json();

    if (!Array.isArray(result) || !Array.isArray(result[1])) {
      throw new Error('Unexpected World Bank API response.');
    }
    const apiMetadata = result[0];
    const validRecords = result[1].filter(item => item.value !== null);
    const validObservationCount = validRecords.length;

    const observations = validRecords
      .map(item => ({
        countryCode,
        countryName: country.identity.name,
        indicator: indicator.name,
        indicatorCode: indicator.code,
        value: item.value,
        year: Number(item.date),
        unit: indicator.unit,
        source: indicator.source,
        sourceUrl: indicator.sourceUrl,

        sourceTotalRecords: apiMetadata.total,
        sourcePageCount: apiMetadata.pages,
        sourceLastUpdated: apiMetadata.lastupdated,
        validObservationCount
      }))
      .sort((a, b) => a.year - b.year);

    const retrievedAt = new Date().toISOString();

    saveClimateCache(cacheKey, observations);

    return observations.map(item => ({
      ...item,
      retrievalStatus: 'Live API retrieval',
      retrievedAt,
      cacheSavedAt: retrievedAt
    }));

  } catch (error) {
    console.warn(
      `Live retrieval failed for ${indicatorKey}:`,
      error
    );

    const cached = readClimateCache(cacheKey);

    if (!cached) {
      throw new Error(
        `${indicator.name}: API unavailable and no cached observations exist.`
      );
    }

    return cached.observations.map(item => ({
      ...item,
      retrievalStatus: 'Cached observation',
      retrievedAt: null,
      cacheSavedAt: cached.savedAt
    }));
  }
}

export async function fetchCountryClimateData(countryCode) {
  const country = climateData.countries[countryCode];

  if (!country) {
    throw new Error(`Country ${countryCode} is not registered.`);
  }

  const [co2, renewableEnergy] = await Promise.all([
    fetchClimateIndicator(countryCode, 'co2PerCapita'),
    fetchClimateIndicator(countryCode, 'renewableEnergy')
  ]);

  return {
    country: country.identity.name,
    countryCode,
    indicators: {
      co2PerCapita: co2,
      renewableEnergy
    }
  };
}

// Backward compatibility with existing India-based functionality
export async function fetchIndiaClimateData() {
  return fetchCountryClimateData('IND');
}
