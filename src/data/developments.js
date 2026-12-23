export const developmentTypes = [
  'New regulation',
  'Amendment',
  'Consultation',
  'Implementation update',
  'Deadline',
  'Regulatory guidance'
]

export const regulatoryStatuses = [
  'Proposed',
  'Consultation open',
  'Final',
  'In force',
  'Superseded',
  'Withdrawn'
]

const developments = [
  {
    id: 'IND-DEV-001',
    jurisdictionCode: 'IND',
    title: 'SEBI clarifies sustainability reporting and value-chain disclosure requirements',
    developmentType: 'Amendment',
    regulatoryStatus: 'Final',
    announcementDate: '2025-03-28',
    summary:
      'SEBI introduced measures concerning the framework for BRSR Core assessment or assurance, value-chain ESG disclosures and voluntary green-credit disclosures.',
    source: {
      title:
        'Measures to facilitate ease of doing business with respect to framework for assurance or assessment, ESG disclosures for value chain, and introduction of voluntary disclosure on green credits',
      issuer: 'Securities and Exchange Board of India',
      url: 'https://www.sebi.gov.in/legal/circulars/mar-2025/measures-to-facilitate-ease-of-doing-business-with-respect-to-framework-for-assurance-or-assessment-esg-disclosures-for-value-chain-and-introduction-of-voluntary-disclosure-on-green-credits_93102.html'
    },
    evidenceStatus: 'Verified — official SEBI circular'
  }
]

export function validateDevelopments(records) {
  const issues = []
  const ids = new Set()

  for (const item of records) {
    if (!item.id) {
      issues.push('Development record is missing an ID.')
    } else if (ids.has(item.id)) {
      issues.push(`Duplicate development ID: ${item.id}`)
    } else {
      ids.add(item.id)
    }

    if (!item.jurisdictionCode) {
      issues.push(`${item.id}: Missing jurisdiction code.`)
    }

    if (!item.title) {
      issues.push(`${item.id}: Missing title.`)
    }

    if (!developmentTypes.includes(item.developmentType)) {
      issues.push(`${item.id}: Invalid development type.`)
    }

    if (!regulatoryStatuses.includes(item.regulatoryStatus)) {
      issues.push(`${item.id}: Invalid regulatory status.`)
    }

    if (!item.announcementDate) {
      issues.push(`${item.id}: Missing announcement date.`)
    }

    if (!item.summary) {
      issues.push(`${item.id}: Missing summary.`)
    }

    if (!item.source?.title || !item.source?.issuer || !item.source?.url) {
      issues.push(`${item.id}: Incomplete source information.`)
    }

    if (!item.evidenceStatus) {
      issues.push(`${item.id}: Missing evidence status.`)
    }
  }

  if (issues.length === 0) {
    console.info('The Atlas DEVELOPMENTS VALIDATION: PASSED')
    console.info(`Developments checked: ${records.length}`)
  } else {
    console.warn('The Atlas DEVELOPMENTS VALIDATION: ISSUES FOUND')
    issues.forEach(issue => console.warn(issue))
  }

  return issues
}

export default developments