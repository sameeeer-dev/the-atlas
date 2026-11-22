
import express from 'express'
import Parser from 'rss-parser'
import { load } from 'cheerio'
import { PDFParse } from 'pdf-parse'
import { classifyDocument } from './services/classifier.js'

const app = express()
const PORT = 3000
const parser = new Parser()

app.use(express.json())

// Backend health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'The Atlas — Climate & ESG Intelligence Atlas',
    service: 'Regulatory Intelligence Backend',
    timestamp: new Date().toISOString()
  })
})


// Climate and ESG relevance detection

const relevanceCategories = {
  'ESG disclosure': [
    'BRSR',
    'BRSR Core',
    'business responsibility and sustainability report',
    'business responsibility report',
    'ESG disclosure',
    'sustainability disclosure',
    'sustainability reporting',
    'non-financial disclosure',
    'non financial disclosure'
  ],

  'Climate regulation': [
    'climate change',
    'climate disclosure',
    'climate risk',
    'climate-related',
    'climate related',
    'transition plan',
    'climate transition',
    'net zero',
    'decarbonisation',
    'decarbonization'
  ],

  'Carbon markets and pricing': [
    'carbon market',
    'carbon credit',
    'carbon credits',
    'carbon trading',
    'emission trading',
    'emissions trading',
    'green credit',
    'green credits',
    'carbon offset',
    'carbon offsets'
  ],

  'Green and sustainable finance': [
    'green bond',
    'green bonds',
    'green finance',
    'sustainable finance',
    'sustainability-linked bond',
    'sustainability linked bond',
    'transition finance',
    'social bond',
    'blue bond'
  ],

  'Emissions and environment': [
    'greenhouse gas',
    'GHG emissions',
    'scope 1 emissions',
    'scope 2 emissions',
    'scope 3 emissions',
    'emissions disclosure',
    'environmental disclosure',
    'environmental reporting',
    'environmental impact',
    'renewable energy',
    'energy transition'
  ]
}

function assessClimateRelevance(publication) {
  const searchableText = [
    publication.title,
    publication.summary
  ].join(' ').toLowerCase()

  const matchedKeywords = []
  const matchedCategories = []

  for (const [category, keywords] of Object.entries(relevanceCategories)) {
    const categoryMatches = keywords.filter(keyword =>
      searchableText.includes(keyword.toLowerCase())
    )

    if (categoryMatches.length > 0) {
      matchedCategories.push(category)
      matchedKeywords.push(...categoryMatches)
    }
  }

  const matchCount = matchedKeywords.length

  return {
    potentiallyRelevant: matchCount > 0,
    matchedKeywords,
    matchedCategories,
    matchCount,
    relevanceLevel:
      matchCount >= 3 ? 'Strong keyword match' :
      matchCount >= 2 ? 'Moderate keyword match' :
      matchCount === 1 ? 'Limited keyword match' :
      'No keyword match',
    reviewStatus: matchCount > 0
      ? 'Needs human review'
      : 'Not identified by keyword filter'
  }
}


// SEBI RSS feed connection
app.get('/api/sebi/feed', async (req, res) => {
  try {
    const feed = await parser.parseURL(
      'https://www.sebi.gov.in/sebirss.xml'
    )

    const publications = feed.items.map(item => ({
      title: item.title || 'Untitled publication',
      link: item.link || null,
      publicationDate: item.isoDate || item.pubDate || null,
      summary: item.contentSnippet || item.content || ''
    }))

    res.json({
      status: 'success',
      source: 'SEBI',
      feedTitle: feed.title,
      totalPublications: publications.length,
      retrievedAt: new Date().toISOString(),
      publications
    })

  } catch (error) {
    console.error('SEBI RSS error:', error.message)

    res.status(502).json({
      status: 'error',
      source: 'SEBI',
      message: 'Unable to retrieve the SEBI RSS feed.',
      details: error.message
    })
  }
})

// Filtered SEBI climate and ESG publications

app.get('/api/sebi/relevant-feed', async (req, res) => {
  try {
    const feed = await parser.parseURL(
      'https://www.sebi.gov.in/sebirss.xml'
    )

    const publications = feed.items.map(item => {
      const publication = {
        title: item.title || 'Untitled publication',
        link: item.link || null,
        publicationDate: item.isoDate || item.pubDate || null,
        summary: item.contentSnippet || item.content || ''
      }

      return {
        ...publication,
        relevance: assessClimateRelevance(publication)
      }
    })

    const relevantPublications = publications.filter(
      item => item.relevance.potentiallyRelevant
    )

    res.json({
      status: 'success',
      source: 'SEBI',
      filter: 'Climate and ESG keyword detection',
      totalPublicationsScanned: publications.length,
      potentiallyRelevantCount: relevantPublications.length,
      requiresHumanReview: true,
      retrievedAt: new Date().toISOString(),
      publications: relevantPublications
    })

  } catch (error) {
    console.error('SEBI relevance filter error:', error.message)

    res.status(502).json({
      status: 'error',
      source: 'SEBI',
      message: 'Unable to process the SEBI feed.',
      details: error.message
    })
  }
})

// SEBI document extraction endpoint

app.get('/api/sebi/document', async (req, res) => {
  try {
    const documentUrl = req.query.url

    if (!documentUrl) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a SEBI document URL.'
      })
    }

    let parsedUrl

    try {
      parsedUrl = new URL(documentUrl)
    } catch {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid document URL.'
      })
    }

    // Restrict retrieval to the official SEBI website
    if (
      parsedUrl.protocol !== 'https:' ||
      parsedUrl.hostname !== 'www.sebi.gov.in'
    ) {
      return res.status(403).json({
        status: 'error',
        message: 'Only official SEBI HTTPS document URLs are permitted.'
      })
    }

    const response = await fetch(parsedUrl, {
      signal: AbortSignal.timeout(20000),
      headers: {
        'User-Agent': 'TheOrb-Climate-ESG-Research/1.0'
      }
    })

    if (!response.ok) {
      return res.status(response.status).json({
        status: 'error',
        message: 'Unable to retrieve the SEBI document.',
        httpStatus: response.status
      })
    }

    const contentType = response.headers.get('content-type') || ''

    if (!contentType.toLowerCase().includes('text/html')) {
      return res.status(415).json({
        status: 'error',
        message: 'The supplied URL does not return an HTML document.',
        contentType
      })
    }

    const html = await response.text()
    const $ = load(html)

    // Remove page elements that do not contain document content
    $('script, style, noscript, nav, header, footer, iframe').remove()

    const title =
      $('h1').first().text().trim() ||
      $('title').first().text().trim() ||
      'Untitled SEBI document'

    // Identify likely main content containers
    let content = $(
      'main, article, .content-area, .inner-content, .page-content'
    ).first()

    // Fall back to the page body if no content container is identified
    if (!content.length) {
      content = $('body')
    }

    const documentText = content.text()
      .replace(/\s+/g, ' ')
      .trim()

    // Identify PDF attachments
    const pdfAttachments = []

    $('a[href]').each((index, element) => {
      const href = $(element).attr('href')

      if (!href) return

      try {
        const attachmentUrl = new URL(href, parsedUrl)

        if (
          attachmentUrl.protocol === 'https:' &&
          attachmentUrl.hostname === 'www.sebi.gov.in' &&
          /\.pdf$/i.test(attachmentUrl.pathname)
        ) {
          pdfAttachments.push({
            title: $(element).text().trim() || 'PDF attachment',
            url: attachmentUrl.href
          })
        }
      } catch {
        // Ignore malformed attachment links
      }
    })

    res.json({
      status: 'success',
      source: 'SEBI',
      originalUrl: parsedUrl.href,
      documentTitle: title,
      extractedAt: new Date().toISOString(),
      extractionMethod: 'HTML content extraction using Cheerio',
      textLength: documentText.length,
      documentText,
      pdfAttachmentCount: pdfAttachments.length,
      pdfAttachments
    })

  } catch (error) {
    console.error('SEBI document extraction error:', error.message)

    res.status(502).json({
      status: 'error',
      source: 'SEBI',
      message: 'Unable to extract the SEBI document.',
      details: error.message
    })
  }
})

// SEBI document discovery diagnostic

app.get('/api/sebi/diagnose', async (req, res) => {
  try {
    const targetUrl = req.query.url

    if (!targetUrl) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a SEBI publication URL.'
      })
    }

    let parsedUrl

    try {
      parsedUrl = new URL(targetUrl)
    } catch {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid URL.'
      })
    }

    if (
      parsedUrl.protocol !== 'https:' ||
      parsedUrl.hostname !== 'www.sebi.gov.in'
    ) {
      return res.status(403).json({
        status: 'error',
        message: 'Only official SEBI HTTPS URLs are permitted.'
      })
    }

    const response = await fetch(parsedUrl, {
      signal: AbortSignal.timeout(20000),
      headers: {
        'User-Agent': 'TheOrb-Climate-ESG-Research/1.0'
      }
    })

    if (!response.ok) {
      return res.status(response.status).json({
        status: 'error',
        message: 'Unable to retrieve the SEBI webpage.',
        httpStatus: response.status
      })
    }

    const contentType = response.headers.get('content-type') || ''

    if (!contentType.toLowerCase().includes('text/html')) {
      return res.status(415).json({
        status: 'error',
        message: 'The URL does not return HTML.',
        contentType
      })
    }

    const html = await response.text()
    const $ = load(html)

    const pdfReferences = new Set()
    const scriptReferences = new Set()
    const viewerIndicators = new Set()

    // Inspect links and resource attributes
    $('[href], [src], [data]').each((index, element) => {
      const attributes = [
        $(element).attr('href'),
        $(element).attr('src'),
        $(element).attr('data')
      ].filter(Boolean)

      for (const value of attributes) {
        try {
          const resourceUrl = new URL(value, parsedUrl)

          if (
            resourceUrl.protocol === 'https:' &&
            resourceUrl.hostname === 'www.sebi.gov.in'
          ) {
            if (/\.pdf(?:$|[?#])/i.test(resourceUrl.href)) {
              pdfReferences.add(resourceUrl.href)
            }
          }
        } catch {
          // Ignore malformed resource URLs
        }
      }
    })

    // Identify JavaScript files
    $('script[src]').each((index, element) => {
      try {
        const scriptUrl = new URL(
          $(element).attr('src'),
          parsedUrl
        )

        if (
          scriptUrl.protocol === 'https:' &&
          scriptUrl.hostname === 'www.sebi.gov.in'
        ) {
          scriptReferences.add(scriptUrl.href)
        }
      } catch {
        // Ignore malformed script references
      }
    })

    // Inspect raw HTML for PDF URLs and viewer configuration
    const pdfMatches = html.match(
      /(?:https?:\/\/|\/)[^"'\\\s<>]+?\.pdf(?:\?[^"'\\\s<>]*)?/gi
    ) || []

    for (const match of pdfMatches) {
      try {
        const resourceUrl = new URL(match, parsedUrl)

        if (
          resourceUrl.protocol === 'https:' &&
          resourceUrl.hostname === 'www.sebi.gov.in'
        ) {
          pdfReferences.add(resourceUrl.href)
        }
      } catch {
        // Ignore malformed PDF references
      }
    }

    const viewerPatterns = [
      'pdfviewer',
      'pdf.js',
      'pdfjs',
      'pdf.worker',
      'canvaswrapper',
      'textlayer',
      'annotationlayer',
      'viewer.html',
      'application/pdf'
    ]

    const lowerHtml = html.toLowerCase()

    for (const pattern of viewerPatterns) {
      if (lowerHtml.includes(pattern)) {
        viewerIndicators.add(pattern)
      }
    }

    // Inspect inline JavaScript for possible PDF configuration
    const inlineScriptMatches = []

    $('script:not([src])').each((index, element) => {
      const scriptText = $(element).html() || ''

      if (/pdf|viewer|documentUrl|file\s*[:=]/i.test(scriptText)) {
        inlineScriptMatches.push({
          scriptIndex: index,
          containsPdfReference: /\.pdf/i.test(scriptText),
          containsViewerConfiguration: /viewer|pdfjs/i.test(scriptText),
          scriptLength: scriptText.length
        })
      }
    })

    res.json({
      status: 'success',
      diagnostic: 'SEBI Document Discovery',
      sourceUrl: parsedUrl.href,
      httpStatus: response.status,
      contentType,
      htmlLength: html.length,
      pdfReferenceCount: pdfReferences.size,
      pdfReferences: [...pdfReferences],
      javascriptFileCount: scriptReferences.size,
      javascriptFiles: [...scriptReferences],
      viewerIndicators: [...viewerIndicators],
      inlineScriptFindings: inlineScriptMatches,
      retrievedAt: new Date().toISOString(),
      note: 'Discovery results require verification before document retrieval.'
    })

  } catch (error) {
    console.error('SEBI document diagnostic error:', error.message)

    res.status(502).json({
      status: 'error',
      message: 'Unable to diagnose the SEBI webpage.',
      details: error.message
    })
  }
})

// SEBI PDF text extraction endpoint

app.get('/api/sebi/extract-pdf', async (req, res) => {
  let parserInstance

  try {
    const pdfUrl = req.query.url

    if (!pdfUrl) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a SEBI PDF URL.'
      })
    }

    let parsedUrl

    try {
      parsedUrl = new URL(pdfUrl)
    } catch {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid PDF URL.'
      })
    }

    if (
      parsedUrl.protocol !== 'https:' ||
      parsedUrl.hostname !== 'www.sebi.gov.in' ||
      !parsedUrl.pathname.toLowerCase().endsWith('.pdf')
    ) {
      return res.status(403).json({
        status: 'error',
        message: 'Only direct HTTPS PDF URLs hosted on SEBI are permitted.'
      })
    }

    const response = await fetch(parsedUrl, {
      signal: AbortSignal.timeout(30000),
      headers: {
        'User-Agent': 'TheOrb-Climate-ESG-Research/1.0'
      }
    })

    if (!response.ok) {
      return res.status(response.status).json({
        status: 'error',
        message: 'Unable to download the SEBI PDF.',
        httpStatus: response.status
      })
    }

    const contentType = response.headers.get('content-type') || ''

    if (!contentType.toLowerCase().includes('application/pdf')) {
      return res.status(415).json({
        status: 'error',
        message: 'The SEBI URL did not return a PDF document.',
        contentType
      })
    }

    const arrayBuffer = await response.arrayBuffer()
    const pdfBuffer = Buffer.from(arrayBuffer)

    const maxPdfSize = 25 * 1024 * 1024

    if (pdfBuffer.length > maxPdfSize) {
      return res.status(413).json({
        status: 'error',
        message: 'The PDF exceeds the 25 MB extraction limit.',
        fileSizeBytes: pdfBuffer.length
      })
    }

    if (pdfBuffer.subarray(0, 5).toString() !== '%PDF-') {
      return res.status(415).json({
        status: 'error',
        message: 'The downloaded file does not have a valid PDF signature.'
      })
    }

    parserInstance = new PDFParse({
      data: new Uint8Array(pdfBuffer)
    })

    const result = await parserInstance.getText()

    const extractedText = (result.text || '')
      .replace(/\s+/g, ' ')
      .trim()

    res.json({
      status: 'success',
      source: 'SEBI',
      originalPdfUrl: parsedUrl.href,
      extractionMethod: 'PDF text extraction using pdf-parse',
      fileSizeBytes: pdfBuffer.length,
      pageCount: result.total,
      textLength: extractedText.length,
      documentText: extractedText,
      extractedAt: new Date().toISOString()
    })

  } catch (error) {
    console.error('SEBI PDF extraction error:', error.message)

    res.status(502).json({
      status: 'error',
      source: 'SEBI',
      message: 'Unable to extract text from the SEBI PDF.',
      details: error.message
    })

  } finally {
    if (parserInstance) {
      await parserInstance.destroy().catch(() => {})
    }
  }
})

// Document-level climate and ESG classification endpoint

app.post('/api/classify/document', (req, res) => {
  try {
    const { title, documentText } = req.body

    if (!documentText || typeof documentText !== 'string') {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide the extracted document text.'
      })
    }

    const classification = classifyDocument({
      title: title || 'Untitled document',
      documentText
    })

    res.json({
      status: 'success',
      source: 'The Atlas Document Classification Engine',
      classification
    })

  } catch (error) {
    console.error('Document classification error:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Unable to classify the document.',
      details: error.message
    })
  }
})

app.listen(PORT, () => {
  console.log(`The Atlas BACKEND RUNNING: http://localhost:${PORT}`)
})
