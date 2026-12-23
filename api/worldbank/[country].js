
const ALLOWED_INDICATORS = [
  'EN.GHG.CO2.PC.CE.AR5',
  'EG.FEC.RNEW.ZS'
];

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      error: 'Method not allowed'
    });
  }

  const country = String(req.query.country || '')
    .toUpperCase();

  const indicator = String(req.query.indicator || '');

  if (!/^[A-Z]{3}$/.test(country)) {
    return res.status(400).json({
      error: 'Invalid country code'
    });
  }

  if (!ALLOWED_INDICATORS.includes(indicator)) {
    return res.status(400).json({
      error: 'Unsupported climate indicator'
    });
  }

  try {
    const worldBankUrl =
      `https://api.worldbank.org/v2/country/${country}/indicator/${indicator}?format=json&per_page=100`;

    const response = await fetch(worldBankUrl);

    if (!response.ok) {
      return res.status(response.status).json({
        error: 'World Bank API request failed'
      });
    }

    const data = await response.json();

    return res.status(200).json(data);

  } catch (error) {
    console.error('World Bank proxy error:', error);

    return res.status(502).json({
      error: 'Unable to retrieve World Bank data'
    });
  }
}
