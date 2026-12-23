
export const assessmentPillars = [
  {
    id: 'emissions',
    name: 'Emissions measurement & disclosure',
    weight: 20
  },
  {
    id: 'targets',
    name: 'Target quality',
    weight: 20
  },
  {
    id: 'transition',
    name: 'Transition plan & capital allocation',
    weight: 20
  },
  {
    id: 'reductions',
    name: 'Demonstrated emissions reduction',
    weight: 25
  },
  {
    id: 'governance',
    name: 'Governance, accountability & assurance',
    weight: 15
  }
];

export const evidenceClassifications = [
  'Verified fact',
  'Company-reported',
  'Atlas analysis',
  'Estimate',
  'Unavailable'
];

const companies = [
  {
    id: 'IND-COMP-001',
    name: 'Tata Steel Limited',
    sector: 'Materials',
    headquarters: 'Mumbai, Maharashtra, India',
    website: 'https://www.tatasteel.com/',
    exchange: 'BSE: 500470 | NSE: TATASTEEL',
    profile: {
      founded: 1907,
      industry: 'Steel manufacturing',
      reportingPeriod: 'FY2025-26'
    },

    assessment: {
      status: 'Not yet assessed',
      methodologyVersion: '1.0',
      pillars: {
        emissions: {
          score: null,
          evidenceStatus: 'Unavailable',
          reportingPeriod: null,
          sources: [],
          limitations: 'Assessment pending.'
        },
        targets: {
          score: null,
          evidenceStatus: 'Company-reported',
          reportingPeriod: null,
          sources: [],
          limitations: 'Published commitments require further assessment.'
        },
        transition: {
          score: null,
          evidenceStatus: 'Unavailable',
          reportingPeriod: null,
          sources: [],
          limitations: 'Assessment pending.'
        },
        reductions: {
          score: null,
          evidenceStatus: 'Unavailable',
          reportingPeriod: null,
          sources: [],
          limitations: 'Comparable historical emissions evidence is required.'
        },
        governance: {
          score: null,
          evidenceStatus: 'Unavailable',
          reportingPeriod: null,
          sources: [],
          limitations: 'Assessment pending.'
        }
      }
    },

    climateTargets: [
      {
        target: 'Net zero emissions',
        targetYear: 2045,
        boundary: 'Tata Steel Group',
        status: 'Company commitment'
      },
      {
        target: '10–15% reduction in emission intensity',
        targetYear: 2030,
        boundary: 'Tata Steel Limited',
        baseline: 'FY2024-25',
        status: 'Company commitment'
      }
    ],
    source: {
      title: 'Business Responsibility and Sustainability Report FY2025-26',
      url: 'https://www.tatasteel.com/investors/integrated-report-2025-26/pdf/Business%20Responsibility%20and%20Sustainability%20Report.pdf'
    },
    evidenceStatus: 'Company-reported — official disclosure'
  }
];

export const companySectors = [
  'Energy',
  'Utilities',
  'Materials',
  'Industrials',
  'Consumer Goods',
  'Technology',
  'Financial Services',
  'Other'
];

export function validateCompanies(records) {
  const issues = [];
  const ids = new Set();

  for (const company of records) {
    if (!company.id) {
      issues.push('Company record is missing an ID.');
    } else if (ids.has(company.id)) {
      issues.push(`Duplicate company ID: ${company.id}`);
    } else {
      ids.add(company.id);
    }

    if (!company.name) {
      issues.push(`${company.id}: Missing company name.`);
    }

    if (!company.sector || !companySectors.includes(company.sector)) {
      issues.push(`${company.id}: Invalid or missing sector.`);
    }

    if (!company.headquarters) {
      issues.push(`${company.id}: Missing headquarters.`);
    }

    if (!company.source?.title || !company.source?.url) {
      issues.push(`${company.id}: Incomplete source information.`);
    }

    if (!company.evidenceStatus) {
      issues.push(`${company.id}: Missing evidence status.`);
    }
  }

  if (issues.length === 0) {
    console.info('THE ATLAS COMPANY VALIDATION: PASSED');
    console.info(`Companies checked: ${records.length}`);
  } else {
    console.warn('THE ATLAS COMPANY VALIDATION: ISSUES FOUND');
    issues.forEach(issue => console.warn(issue));
  }

  return issues;
}

export default companies;
