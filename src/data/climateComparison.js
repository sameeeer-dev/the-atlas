
import climateData from './climate.js';

const DEFAULT_COUNTRIES = [
  'IND', 'BRA', 'DEU', 'CHN', 'USA',
  'JPN', 'GBR', 'AUS', 'ZAF', 'IDN'
];

/**
 * Build a year-indexed comparison dataset.
 *
 * Missing observations remain null.
 * No interpolation or zero substitution is performed.
 */
export function buildClimateComparison(
  retrievalResult,
  options = {}
) {
  const {
    startYear = null,
    endYear = null
  } = options;

  if (!retrievalResult ||
      !Array.isArray(retrievalResult.countries)) {
    throw new Error('Invalid climate comparison retrieval result.');
  }

  const indicator = climateData.indicators[
    retrievalResult.indicatorKey
  ];

  if (!indicator) {
    throw new Error('Unknown climate indicator.');
  }

  const successfulCountries = retrievalResult.countries.filter(
    country => country.success
  );

  const failedCountries = retrievalResult.countries.filter(
    country => !country.success
  );

  const allYears = new Set();

  const series = successfulCountries.map(countryResult => {
    const country = climateData.countries[
      countryResult.countryCode
    ];

    if (!country) {
      throw new Error(
        `Unregistered country: ${countryResult.countryCode}`
      );
    }

    const observations = countryResult.observations;

    const observationByYear = new Map();

    observations.forEach(observation => {
      const year = Number(observation.year);

      if (!Number.isInteger(year)) return;

      allYears.add(year);

      observationByYear.set(year, observation);
    });

    const validObservations = observations.filter(
      observation =>
        Number.isFinite(Number(observation.value)) &&
        observation.value !== null
    );

    const validYears = validObservations.map(
      observation => Number(observation.year)
    );

    const sortedValidYears = [...validYears].sort(
      (a, b) => a - b
    );

    return {
      countryCode: country.identity.code,
      countryName: country.identity.name,
      region: country.identity.region,

      observations: observationByYear,

      coverage: {
        totalRecords: observations.length,
        validObservations: validObservations.length,
        missingObservations:
          observations.length - validObservations.length,

        earliestYear: sortedValidYears.length
          ? sortedValidYears[0]
          : null,

        latestYear: sortedValidYears.length
          ? sortedValidYears[sortedValidYears.length - 1]
          : null
      }
    };
  });

  const years = [...allYears]
    .filter(year =>
      (startYear === null || year >= startYear) &&
      (endYear === null || year <= endYear)
    )
    .sort((a, b) => a - b);

  const timeline = years.map(year => ({
    year,

    values: Object.fromEntries(
      series.map(countrySeries => {
        const observation =
          countrySeries.observations.get(year);

        return [
          countrySeries.countryCode,
          observation && observation.value !== null
            ? Number(observation.value)
            : null
        ];
      })
    )
  }));

  return {
    metadata: {
      indicatorKey: retrievalResult.indicatorKey,
      indicatorName: indicator.name,
      indicatorCode: indicator.code,
      unit: indicator.unit,
      source: indicator.source,
      sourceUrl: indicator.sourceUrl,
      retrievedAt: retrievalResult.retrievedAt,

      requestedCountries: retrievalResult.countries.length,
      successfulCountries: successfulCountries.length,
      failedCountries: failedCountries.length
    },

    years,
    series: series.map(({ observations, ...country }) => country),
    timeline,

    failures: failedCountries.map(country => ({
      countryCode: country.countryCode,
      error: country.error
    }))
  };
}

export function getDefaultComparisonCountries() {
  return [...DEFAULT_COUNTRIES];
}
