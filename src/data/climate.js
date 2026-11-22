
const climateData = {
  metadata: {
    name: "The Atlas Climate Intelligence Database",
    version: "1.0",
    perspective: "India-first, global coverage"
  },

  indicators: {
    
co2PerCapita: {
  name: "CO2 emissions excluding LULUCF per capita",
  code: "EN.GHG.CO2.PC.CE.AR5",
  unit: "tonnes CO2 equivalent per person",
  source: "World Bank — World Development Indicators",
  sourceUrl: "https://data.worldbank.org/indicator/EN.GHG.CO2.PC.CE.AR5",
  apiUrl:
    "https://api.worldbank.org/v2/country/IND/indicator/EN.GHG.CO2.PC.CE.AR5?format=json",
  scope: "CO2 emissions from agriculture, energy, waste and industrial sectors, excluding LULUCF",
        definition:
        "Annual carbon dioxide emissions per person, expressed in tonnes of CO2 equivalent.",

      coverage:
        "Includes emissions from agriculture, energy, waste and industrial sectors. Excludes land use, land-use change and forestry (LULUCF).",

      interpretation:
        "Measures territorial CO2 emissions per capita. It is not a measure of total greenhouse gas emissions, an individual's personal carbon footprint, or consumption-based emissions.",
  limitation: "Does not include land use, land-use change and forestry emissions or removals",
  verificationStatus: "Replacement indicator registered; API validation pending"
},


    renewableEnergy: {
      name: "Renewable energy consumption",
      code: "EG.FEC.RNEW.ZS",
      unit: "% of total final energy consumption",
      source: "World Bank / International Energy Agency",
        definition:
    "Renewable energy consumption expressed as a percentage of total final energy consumption.",

  coverage:
    "Measures renewable energy used across total final energy consumption, rather than renewable electricity generation alone.",

  interpretation:
    "Indicates the contribution of renewable sources to a country's overall final energy use. It should not be interpreted as the share of renewables in installed electricity capacity or electricity generation.",
      sourceUrl: "https://data.worldbank.org/indicator/EG.FEC.RNEW.ZS",
      apiUrl:
        "https://api.worldbank.org/v2/country/IND/indicator/EG.FEC.RNEW.ZS?format=json",
      limitation: "Latest available observation in the current API audit is 2021. Reporting periods may differ across countries and future API updates.",
      verificationStatus: "Official source registered"
    }
  },


countries: {
  IND: {
    identity: { code: "IND", name: "India", region: "South Asia" },
    observations: [],
    verification: {
      dataStatus: "API tested; observations retrieved dynamically",
      lastReviewed: null
    }
  },

  CHN: {
    identity: { code: "CHN", name: "China", region: "East Asia" },
    observations: [],
    verification: { dataStatus: "Pending API validation", lastReviewed: null }
  },

  USA: {
    identity: { code: "USA", name: "United States", region: "North America" },
    observations: [],
    verification: { dataStatus: "Pending API validation", lastReviewed: null }
  },

  GBR: {
    identity: { code: "GBR", name: "United Kingdom", region: "Europe" },
    observations: [],
    verification: { dataStatus: "Pending API validation", lastReviewed: null }
  },

  DEU: {
    identity: { code: "DEU", name: "Germany", region: "Europe" },
    observations: [],
    verification: { dataStatus: "Pending API validation", lastReviewed: null }
  },

  JPN: {
    identity: { code: "JPN", name: "Japan", region: "East Asia" },
    observations: [],
    verification: { dataStatus: "Pending API validation", lastReviewed: null }
  },

  BRA: {
    identity: { code: "BRA", name: "Brazil", region: "South America" },
    observations: [],
    verification: { dataStatus: "Pending API validation", lastReviewed: null }
  },

  IDN: {
    identity: { code: "IDN", name: "Indonesia", region: "Southeast Asia" },
    observations: [],
    verification: { dataStatus: "Pending API validation", lastReviewed: null }
  },

  AUS: {
    identity: { code: "AUS", name: "Australia", region: "Oceania" },
    observations: [],
    verification: { dataStatus: "Pending API validation", lastReviewed: null }
  },

  ZAF: {
    identity: { code: "ZAF", name: "South Africa", region: "Southern Africa" },
    observations: [],
    verification: { dataStatus: "Pending API validation", lastReviewed: null }
  }
}
};

export default climateData;
