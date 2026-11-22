
const regulatorySources = [
  {
    id: 'IND-SEBI',
    jurisdictionCode: 'IND',
    institution: 'Securities and Exchange Board of India',
    sourceName: 'SEBI RSS Feed',
    sourceType: 'RSS',
    url: 'https://www.sebi.gov.in/sebirss.xml',
    accessMethod: 'RSS',
    automationReadiness: 'Confirmed',
    monitoringFrequency: 'Daily',
    enabled: true,
    coverage: ['Circulars', 'Press releases', 'Orders and rulings'],
    notes: 'Official RSS feed. Relevant items must be filtered for sustainability and climate regulation.',
    lastChecked: null
  },
  {
    id: 'IND-RBI',
    jurisdictionCode: 'IND',
    institution: 'Reserve Bank of India',
    sourceName: 'RBI RSS Feeds',
    sourceType: 'RSS',
    url: 'https://www.rbi.org.in/Scripts/rss.aspx',
    accessMethod: 'RSS',
    automationReadiness: 'Confirmed',
    monitoringFrequency: 'Daily',
    enabled: true,
    coverage: ['Notifications', 'Press releases', 'Publications'],
    notes: 'Official RSS feed directory. Individual relevant feeds need to be selected.',
    lastChecked: null
  },
  {
    id: 'EU-EURLEX',
    jurisdictionCode: 'EU',
    institution: 'Publications Office of the European Union',
    sourceName: 'EUR-Lex',
    sourceType: 'API and RSS',
    url: 'https://eur-lex.europa.eu/',
    accessMethod: 'API and RSS',
    automationReadiness: 'Confirmed',
    monitoringFrequency: 'Daily',
    enabled: true,
    coverage: ['EU legislation', 'Official Journal', 'Commission proposals'],
    notes: 'Web service requires registration. RSS alerts are available for selected document categories.',
    lastChecked: null
  },
  {
    id: 'GBR-LEGISLATION',
    jurisdictionCode: 'GBR',
    institution: 'The National Archives',
    sourceName: 'Legislation.gov.uk',
    sourceType: 'REST API and Atom',
    url: 'https://www.legislation.gov.uk/',
    accessMethod: 'API and Atom',
    automationReadiness: 'Confirmed',
    monitoringFrequency: 'Daily',
    enabled: true,
    coverage: ['Acts', 'Statutory instruments', 'Draft legislation', 'Amendments'],
    notes: 'Official legislation API and publication feeds.',
    lastChecked: null
  },
  {
    id: 'USA-FEDREGISTER',
    jurisdictionCode: 'USA',
    institution: 'U.S. Government Publishing Office',
    sourceName: 'Federal Register API',
    sourceType: 'REST API',
    url: 'https://www.federalregister.gov/developers/documentation/api/v1',
    accessMethod: 'API',
    automationReadiness: 'Confirmed',
    monitoringFrequency: 'Daily',
    enabled: true,
    coverage: ['Proposed rules', 'Final rules', 'Notices'],
    notes: 'Useful for federal regulatory developments. Filter relevant agencies and climate-related topics.',
    lastChecked: null
  },
  {
    id: 'USA-SEC',
    jurisdictionCode: 'USA',
    institution: 'U.S. Securities and Exchange Commission',
    sourceName: 'SEC EDGAR APIs',
    sourceType: 'REST API',
    url: 'https://www.sec.gov/edgar/sec-api-documentation',
    accessMethod: 'API',
    automationReadiness: 'Confirmed',
    monitoringFrequency: 'Daily',
    enabled: true,
    coverage: ['Corporate filings', 'Company disclosures', 'Extracted XBRL data'],
    notes: 'Primarily corporate filing data, not a complete regulatory rulemaking feed.',
    lastChecked: null
  },
  {
    id: 'CHN-STATECOUNCIL',
    jurisdictionCode: 'CHN',
    institution: 'General Office of the State Council',
    sourceName: 'State Council Gazette',
    sourceType: 'Official publication portal',
    url: 'https://english.www.gov.cn/archive/statecouncilgazette/',
    accessMethod: 'Website monitoring',
    automationReadiness: 'Partial',
    monitoringFrequency: 'Daily',
    enabled: true,
    coverage: ['Administrative regulations', 'Government decisions', 'Department rules'],
    notes: 'Official publication channel. A suitable structured public API has not yet been confirmed.',
    lastChecked: null
  },
  {
    id: 'JPN-EGOV',
    jurisdictionCode: 'JPN',
    institution: 'Government of Japan',
    sourceName: 'e-Gov Legal and Regulatory Information',
    sourceType: 'Official legal information portal',
    url: 'https://elaws.e-gov.go.jp/',
    accessMethod: 'Research required',
    automationReadiness: 'Under investigation',
    monitoringFrequency: 'Daily',
    enabled: false,
    coverage: ['Laws', 'Cabinet orders', 'Ministerial ordinances'],
    notes: 'Official portal identified. API availability, access conditions and suitable feeds require verification.',
    lastChecked: null
  },
  {
    id: 'SGP-MAS',
    jurisdictionCode: 'SGP',
    institution: 'Monetary Authority of Singapore',
    sourceName: 'MAS Regulatory Publications',
    sourceType: 'Official regulatory portal',
    url: 'https://www.mas.gov.sg/',
    accessMethod: 'Research required',
    automationReadiness: 'Under investigation',
    monitoringFrequency: 'Daily',
    enabled: false,
    coverage: ['Consultations', 'Regulatory notices', 'Guidelines', 'Circulars'],
    notes: 'Official portal identified. Structured feed or API access requires investigation.',
    lastChecked: null
  },
  {
    id: 'AUS-FRL',
    jurisdictionCode: 'AUS',
    institution: 'Office of Parliamentary Counsel',
    sourceName: 'Federal Register of Legislation API',
    sourceType: 'REST API',
    url: 'https://api.prod.legislation.gov.au/v1/',
    accessMethod: 'API',
    automationReadiness: 'Confirmed',
    monitoringFrequency: 'Daily',
    enabled: true,
    coverage: ['Acts', 'Legislative instruments', 'Gazettes', 'Amendments'],
    notes: 'Free public API. Respect published crawl-delay and usage guidance.',
    lastChecked: null
  },
  {
    id: 'BRA-DOU',
    jurisdictionCode: 'BRA',
    institution: 'Imprensa Nacional',
    sourceName: 'Diário Oficial da União',
    sourceType: 'Official gazette',
    url: 'https://www.in.gov.br/',
    accessMethod: 'Website monitoring',
    automationReadiness: 'Partial',
    monitoringFrequency: 'Daily',
    enabled: true,
    coverage: ['Federal official acts', 'Regulatory publications', 'Government notices'],
    notes: 'Official publication portal identified. The listed WS-INCom API is for submitting publications, not a confirmed public read API.',
    lastChecked: null
  }
]

export function validateSourceRegistry(records, countryProfiles) {
  const issues = []
  const ids = new Set()

  for (const source of records) {
    if (!source.id) {
      issues.push('Source record is missing an ID.')
    } else if (ids.has(source.id)) {
      issues.push(`Duplicate source ID: ${source.id}`)
    } else {
      ids.add(source.id)
    }

    if (!countryProfiles[source.jurisdictionCode]) {
      issues.push(`${source.id}: Unknown jurisdiction code.`)
    }

    if (!source.institution || !source.sourceName) {
      issues.push(`${source.id}: Missing institution or source name.`)
    }

    if (!source.url || !/^https?:\/\//.test(source.url)) {
      issues.push(`${source.id}: Invalid source URL.`)
    }

    if (!source.accessMethod) {
      issues.push(`${source.id}: Missing access method.`)
    }

    if (!source.monitoringFrequency) {
      issues.push(`${source.id}: Missing monitoring frequency.`)
    }

    if (!Array.isArray(source.coverage) || source.coverage.length === 0) {
      issues.push(`${source.id}: Missing source coverage.`)
    }
  }

  if (issues.length === 0) {
    console.info('The Atlas SOURCE REGISTRY VALIDATION: PASSED')
    console.info(`Sources checked: ${records.length}`)
    console.info(
      `Jurisdictions covered: ${
        new Set(records.map(source => source.jurisdictionCode)).size
      }`
    )
  } else {
    console.warn('The Atlas SOURCE REGISTRY VALIDATION: ISSUES FOUND')
    issues.forEach(issue => console.warn(issue))
  }

  return issues
}

export default regulatorySources
