/*
THE ORB — CLIMATE & ESG INTELLIGENCE ATLAS

DOCUMENT CLASSIFICATION ARCHITECTURE — VERSION 1.2

Three independent classification dimensions:

1. Topic Relevance
   Identifies climate, ESG, sustainability and environmental subjects.

2. Regulatory Context
   Identifies mandatory, non-mandatory, negated,
   exempted and unidentified obligations.

3. Regulatory Development Status
   Identifies new regulations, amendments, consultations,
   guidance, enforcement, announcements and other developments.

All classifications require human verification.
Rule-based scores are not confidence probabilities.
*/
const classificationCategories = {
  'ESG disclosure': {
    strong: [
      'business responsibility and sustainability report',
      'brsr core',
      'business responsibility report',
      'sustainability reporting',
      'esg disclosure',
      'sustainability disclosure',
      'non-financial disclosure'
    ],
    supporting: [
      'materiality assessment',
      'sustainability performance',
      'non-financial reporting',
      'corporate sustainability'
    ]
  },

  'Climate regulation': {
    strong: [
      'climate-related financial disclosure',
      'climate change disclosure',
      'climate risk',
      'climate transition plan',
      'net zero emissions',
      'decarbonisation',
      'decarbonization'
    ],
    supporting: [
      'climate change',
      'transition risk',
      'physical risk',
      'climate resilience',
      'low-carbon transition',
      'climate-related risks',
      'climate related risks'
    ]
  },
  'Carbon markets and pricing': {
    strong: [
      'carbon credit trading',
      'carbon credit certificate',
      'carbon market',
      'emissions trading scheme',
      'emission trading scheme',
      'carbon offset'
    ],
    supporting: [
      'carbon credits',
      'carbon pricing',
      'carbon trading',
      'green credits',
      'carbon registry'
    ]
  },

  'Green and sustainable finance': {
    strong: [
      'green bond framework',
      'sustainable finance framework',
      'sustainability-linked bond',
      'transition finance',
      'green finance'
    ],
    supporting: [
      'green bonds',
      'social bonds',
      'blue bonds',
      'sustainable investment',
      'climate finance'
    ]
  },

  'Emissions and environment': {
    strong: [
      'greenhouse gas emissions',
      'scope 1 emissions',
      'scope 2 emissions',
      'scope 3 emissions',
      'emissions disclosure',
      'carbon footprint'
    ],
    supporting: [
      'renewable energy',
      'energy transition',
      'environmental impact',
      'environmental reporting',
      'pollution control',
      'resource efficiency'
    ]
  }
}

const regulatoryObligationTerms = [
  'shall',
  'must',
  'required to',
  'mandatory',
  'obligated to',
  'obligation to'
]


function findEvidence(text, keyword) {
  const index = text.indexOf(keyword)

  if (index === -1) return null

  const start = Math.max(0, index - 100)
  const end = Math.min(text.length, index + keyword.length + 150)

  return text.slice(start, end).trim()
}



export function classifyDocument({
  title = '',
  documentText = ''
}) {
  const fullText = `${title} ${documentText}`
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()

  const bodyText = documentText
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()

  const matchedCategories = []
  const matchedKeywords = []
  const evidence = []
  const matchedRegulatoryIndicators = []

  let topicScore = 0
  let regulatoryScore = 0
  let strongMatchCount = 0

  // STEP 1: Identify climate and ESG topics

  for (const [category, keywords] of Object.entries(
    classificationCategories
  )) {
    const categoryMatches = []

    for (const keyword of keywords.strong) {
      if (fullText.includes(keyword.toLowerCase())) {
        categoryMatches.push(keyword)
        matchedKeywords.push(keyword)
        strongMatchCount++
        topicScore += 3  

        const excerpt = findEvidence(fullText, keyword.toLowerCase())

        if (excerpt) {
          evidence.push({
            category,
            keyword,
            excerpt
          })
        }
      }
    }

    for (const keyword of keywords.supporting) {
      if (fullText.includes(keyword.toLowerCase())) {
        categoryMatches.push(keyword)
        matchedKeywords.push(keyword)
        topicScore += 1

        const excerpt = findEvidence(fullText, keyword.toLowerCase())

        if (excerpt) {
          evidence.push({
            category,
            keyword,
            excerpt
          })
        }
      }
    }

    if (categoryMatches.length > 0) {
      matchedCategories.push({
        category,
        matches: categoryMatches
      })
    }
  }

  // STEP 2: Detect negation and non-mandatory wording

  const negationTerms = [
    'not required',
    'not obligated',
    'no obligation',
    'not mandatory',
    'not necessary',
    'exempt from',
    'exempted from',
    'excluded from',
    'does not apply',
    'do not apply',
    'shall not',
    'must not',
    'need not'
  ]

  const nonMandatoryTerms = [
    'may consider',
    'may introduce',
    'may require',
    'proposed',
    'proposal',
    'voluntary',
    'recommended',
    'encouraged',
    'could introduce',
    'might introduce'
  ]

  // STEP 3: Check regulatory obligations sentence by sentence

  const sentences = bodyText.split(/[.!?]+/)

  for (const sentence of sentences) {
    const hasNegation = negationTerms.some(term =>
      sentence.includes(term)
    )

    const hasNonMandatoryLanguage = nonMandatoryTerms.some(term =>
      sentence.includes(term)
    )

    if (hasNegation || hasNonMandatoryLanguage) {
      continue
    }

    const matchedObligation = regulatoryObligationTerms.find(term =>
      sentence.includes(term)
    )

    if (!matchedObligation) continue

    for (const [category, keywords] of Object.entries(
      classificationCategories
    )) {
      const topicKeywords = [
        ...keywords.strong,
        ...keywords.supporting
      ]

      const matchedTopic = topicKeywords.find(keyword =>
        sentence.includes(keyword.toLowerCase())
      )

      if (!matchedTopic) continue

      const indicator = `${matchedObligation} + ${matchedTopic}`

      if (matchedRegulatoryIndicators.includes(indicator)) {
        continue
      }

      regulatoryScore += 3
      matchedRegulatoryIndicators.push(indicator)

      const existingCategory = matchedCategories.find(
        item => item.category === category
      )

      if (existingCategory) {
        existingCategory.matches.push(indicator)
      } else {
        matchedCategories.push({
          category,
          matches: [indicator]
        })
      }

      evidence.push({
        category,
        keyword: indicator,
        excerpt: sentence.trim()
      })

      break
    }
  }

  // STEP 4: Determine classification
  // STEP 4: Determine the three classification dimensions

  let topicRelevance

  if (topicScore >= 6 || strongMatchCount >= 2) {
    topicRelevance = 'Relevant'
  } else if (topicScore >= 2) {
    topicRelevance = 'Potentially relevant'
  } else {
    topicRelevance = 'Not identified as relevant'
  }

  let regulatoryContext

  if (matchedRegulatoryIndicators.length > 0) {
    regulatoryContext = 'Mandatory obligation identified'
  } else {
    regulatoryContext = 'No obligation identified'
  }

  let regulatoryDevelopmentStatus

  if (matchedRegulatoryIndicators.length > 0) {
    regulatoryDevelopmentStatus = 'Potential regulatory requirement'
  } else {
    regulatoryDevelopmentStatus = 'No new regulatory development identified'
  }

  return {
    classificationVersion: '1.2',
    documentTitle: title,

    topicRelevance,
    topicScore,

    regulatoryContext,
    regulatoryScore,
    matchedRegulatoryIndicators,

    regulatoryDevelopmentStatus,

    strongMatchCount,
    matchedCategories,
    matchedKeywords,
    evidence,

    reviewStatus: 'Requires human verification',
    methodology: 'Three-dimensional rule-based climate and ESG document classification',

    classifiedAt: new Date().toISOString()
  }
}