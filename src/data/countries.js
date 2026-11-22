
const countries = {
  IND: {
    identity: {
      code: 'IND',
      name: 'India',
      region: 'South Asia'
    },

    overview: {
      summary:
        'India has established a mandatory corporate sustainability disclosure framework for its largest listed entities through the Business Responsibility and Sustainability Reporting (BRSR) regime. SEBI has subsequently introduced BRSR Core requirements and a separate framework for value-chain ESG disclosures.',

      regulatoryApproach:
        'Mandatory listed-entity disclosure, with phased BRSR Core requirements and voluntary value-chain disclosures.',

      lastUpdated: '2026-11-06'
    },

    authorities: [
      {
        name: 'Securities and Exchange Board of India (SEBI)',

        role:
          'India’s securities market regulator. SEBI prescribes sustainability-related disclosure requirements for listed entities through its Listing Obligations and Disclosure Requirements framework and related circulars.',

        officialWebsite: 'https://www.sebi.gov.in/'
      }
    ],

    frameworks: [
      {
        id: 'IND-BRSR',

        name:
          'Business Responsibility and Sustainability Reporting (BRSR)',

        category: 'Corporate sustainability disclosure',

        status: 'Mandatory',

        legalBasis:
          'SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015, Regulation 34(2)(f), and SEBI circular dated May 10, 2021.',

        entitiesCovered:
          'Top 1,000 listed entities in India by market capitalisation.',

        requirements: [
          'Disclosure of environmental, social and governance information.',
          'Reporting against the nine principles of the National Guidelines on Responsible Business Conduct.',
          'Disclosure through the prescribed BRSR format in the annual report.'
        ],

        effectiveDate: '2022-04-01',

        implementationTimeline:
          'Voluntary for FY 2021–22; mandatory from FY 2022–23 for the top 1,000 listed entities.',

        assuranceRequirements:
          'BRSR Core has separate assessment or assurance requirements under the applicable SEBI framework. These should not be confused with the BRSR reporting obligation itself.',

        regulator: 'SEBI',

        sources: [
          {
            title:
              'Business Responsibility and Sustainability Reporting by listed entities',

            issuer: 'Securities and Exchange Board of India',

            documentType: 'Circular',

            publicationDate: '2021-05-10',

            url:
              'https://www.sebi.gov.in/sebi_data/attachdocs/may-2021/1620655793598.pdf',

            supports:
              'BRSR reporting format and mandatory applicability from FY 2022–23 to the top 1,000 listed entities.'
          }
        ],

        evidenceStatus: 'Verified — official SEBI circular'
      },

      {
        id: 'IND-BRSR-CORE',

        name: 'BRSR Core',

        category: 'ESG performance indicators and assessment',

        status: 'Mandatory — phased applicability',

        legalBasis:
          'SEBI circular SEBI/HO/CFD/CFD-SEC-2/P/CIR/2023/122 dated July 12, 2023, and subsequent amendments.',

        entitiesCovered:
          'Top listed entities by market capitalisation, according to the prescribed implementation schedule.',

        requirements: [
          'Disclosure against a specified set of key ESG performance indicators.',
          'Reporting against the BRSR Core framework.',
          'Assessment or assurance requirements according to applicable SEBI provisions and implementation timelines.'
        ],

        effectiveDate: '2023-04-01',

        implementationTimeline:
          'FY 2023–24: Top 150 entities; FY 2024–25: Top 250; FY 2025–26: Top 500; FY 2026–27: Top 1,000.',

        assuranceRequirements:
          'The framework introduced reasonable assurance requirements. Subsequent SEBI changes permit the applicable assessment or assurance approach. Verify the current operative provisions before assessing individual entities.',

        regulator: 'SEBI',

        sources: [
          {
            title:
              'BRSR Core — Framework for assurance and ESG disclosures for value chain',

            issuer: 'Securities and Exchange Board of India',

            documentType: 'Circular',

            publicationDate: '2023-07-12',

            url:
              'https://www.sebi.gov.in/legal/circulars/jul-2023/brsr-core-framework-for-assurance-and-esg-disclosures-for-value-chain_73854.html',

            supports:
              'BRSR Core framework, ESG indicators and phased applicability schedule.'
          },
          {
            title:
              'Measures to facilitate ease of doing business with respect to framework for assurance or assessment, ESG disclosures for value chain, and introduction of voluntary disclosure on green credits',

            issuer: 'Securities and Exchange Board of India',

            documentType: 'Circular',

            publicationDate: '2025-03-28',

            url:
              'https://www.sebi.gov.in/legal/circulars/mar-2025/measures-to-facilitate-ease-of-doing-business-with-respect-to-framework-for-assurance-or-assessment-esg-disclosures-for-value-chain-and-introduction-of-voluntary-disclosure-on-green-credits_93102.html',

            supports:
              'Subsequent amendments concerning assessment or assurance and value-chain ESG disclosures.'
          }
        ],

        evidenceStatus: 'Verified — official SEBI circulars'
      },

      {
        id: 'IND-VALUE-CHAIN',

        name: 'Value Chain ESG Disclosures',

        category: 'Value chain sustainability disclosure',

        status: 'Voluntary',

        legalBasis:
          'SEBI circular SEBI/HO/CFD/CFD-PoD-1/P/CIR/2025/42 dated March 28, 2025.',

        entitiesCovered:
          'Top 250 listed entities by market capitalisation. Value-chain partner coverage is subject to SEBI-defined thresholds.',

        requirements: [
          'ESG disclosures concerning relevant upstream and downstream value-chain partners.',
          'Identification of partners individually accounting for 2% or more of purchases or sales, respectively.',
          'Listed entities may limit disclosures to partners covering 75% of purchases and sales by value, respectively.',
          'Where voluntary disclosures are made, the applicable value-chain information should be reported in accordance with SEBI provisions.'
        ],

        effectiveDate: '2025-04-01',

        implementationTimeline:
          'Voluntary from FY 2025–26 for the top 250 listed entities. This relaxation continues unless modified by SEBI.',

        assuranceRequirements:
          'Both value-chain ESG disclosures and associated assessment or assurance are voluntary under the March 28, 2025 SEBI clarification.',

        regulator: 'SEBI',

        sources: [
          {
            title:
              'Measures to facilitate ease of doing business with respect to framework for assurance or assessment, ESG disclosures for value chain, and introduction of voluntary disclosure on green credits',

            issuer: 'Securities and Exchange Board of India',

            documentType: 'Circular',

            publicationDate: '2025-03-28',

            url:
              'https://www.sebi.gov.in/legal/circulars/mar-2025/measures-to-facilitate-ease-of-doing-business-with-respect-to-framework-for-assurance-or-assessment-esg-disclosures-for-value-chain-and-introduction-of-voluntary-disclosure-on-green-credits_93102.html',

            supports:
              'Voluntary value-chain disclosure framework, applicable entities and value-chain scope.'
          },
          {
            title:
              'Frequently Asked Questions on BRSR',

            issuer: 'Securities and Exchange Board of India',

            documentType: 'FAQ',

            publicationDate: '2025-04-23',

            url:
              'https://www.sebi.gov.in/sebi_data/faqfiles/apr-2025/1745399101865.pdf',

            supports:
              'Clarification that value-chain disclosures and associated assessment or assurance are voluntary.'
          }
        ],

        evidenceStatus: 'Verified — official SEBI circular and FAQ'
      }
    ],

    evidence: {
      sources: [
        {
          title: 'SEBI official website',

          issuer: 'Securities and Exchange Board of India',

          documentType: 'Official regulatory portal',

          publicationDate: null,

          url: 'https://www.sebi.gov.in/',

          supports:
            'Primary source repository for Indian securities market regulations and circulars.'
        }
      ],

      limitations: [
        'This profile covers selected corporate sustainability disclosure requirements and is not an exhaustive inventory of Indian environmental or climate regulations.',

        'The BRSR Core implementation schedule is recorded from the identified SEBI framework. Current operative amendments should be checked before making entity-specific compliance determinations.',

        'Regulatory applicability can depend on market capitalisation, listing status, financial year and subsequent regulatory amendments.',

        'This profile is a research resource and not legal or compliance advice.'
      ]
    },

    verification: {
      dataStatus: 'Initial official-source verification completed — further clause-level review required',

      lastReviewed: '2026-11-06',

      reviewedBy: 'The Atlas Research',

      nextReviewDate: null
    }
 
  },

  EU: {
    identity: {
      code: 'EU',
      name: 'European Union',
      region: 'Europe',
      jurisdictionType: 'Supranational'
    },

    overview: {
      summary:
        'The European Union has developed a comprehensive corporate sustainability regulatory framework combining mandatory sustainability reporting, common reporting standards and a classification system for environmentally sustainable economic activities. The CSRD framework was significantly revised by Directive (EU) 2026/470.',

      regulatoryApproach:
        'Supranational legislation implemented through EU directives and directly applicable regulations, with national implementation where required.',

      lastUpdated: '2026-11-06'
    },

    authorities: [
      {
        name: 'European Commission',

        role:
          'Proposes and develops EU legislation, adopts delegated and implementing acts, and oversees implementation of EU sustainability reporting and sustainable finance policy.',

        officialWebsite: 'https://commission.europa.eu/'
      },
      {
        name: 'European Parliament and Council of the European Union',

        role:
          'Act as the EU co-legislators responsible for adopting major legislative instruments, including the CSRD amendments.',

        officialWebsite: 'https://european-union.europa.eu/'
      },
      {
        name: 'EFRAG',

        role:
          'Provides technical advice to the European Commission on sustainability reporting standards and develops technical proposals for ESRS.',

        officialWebsite: 'https://www.efrag.org/'
      }
    ],

    frameworks: [
      {
        id: 'EU-CSRD',

        name: 'Corporate Sustainability Reporting Directive (CSRD)',

        category: 'Corporate sustainability disclosure',

        status: 'Mandatory — revised scope under Directive (EU) 2026/470',

        legalBasis:
          'Directive (EU) 2022/2464, as amended by Directive (EU) 2025/794 and Directive (EU) 2026/470.',

        entitiesCovered:
          'The revised general EU scope covers undertakings exceeding both 1,000 average employees and EUR 450 million net annual turnover, subject to the Directive’s detailed conditions and exemptions.',

        requirements: [
          'Disclosure of material sustainability impacts, risks and opportunities.',
          'Reporting across environmental, social and governance matters.',
          'Preparation of a sustainability statement within the management report.',
          'Application of the double materiality principle.',
          'Digital reporting requirements in accordance with applicable EU rules.'
        ],

        effectiveDate: '2023-01-05',

        implementationTimeline:
          'The original CSRD introduced phased reporting from financial years beginning in 2024. Directive (EU) 2025/794 postponed certain reporting waves. Directive (EU) 2026/470 subsequently narrowed the scope and introduced transition provisions. Member States must transpose the relevant 2026 amendments by 19 March 2027.',

        assuranceRequirements:
          'The CSRD framework provides for sustainability assurance, initially at limited assurance level. Applicable assurance requirements and any subsequent changes must be assessed against the consolidated Directive and national implementing law.',

        regulator:
          'European Commission and competent national authorities',

        sources: [
          {
            title:
              'Directive (EU) 2022/2464 — Corporate Sustainability Reporting Directive',

            issuer: 'European Parliament and Council of the European Union',

            documentType: 'Directive',

            publicationDate: '2022-12-14',

            url:
              'https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32022L2464',

            supports:
              'Original CSRD legal framework and corporate sustainability reporting obligations.'
          },
          {
            title:
              'Directive (EU) 2025/794 — Stop-the-clock Directive',

            issuer: 'European Parliament and Council of the European Union',

            documentType: 'Directive',

            publicationDate: '2025-04-14',

            url:
              'https://eur-lex.europa.eu/eli/dir/2025/794/oj/eng',

            supports:
              'Postponement of specified CSRD and CSDDD application dates.'
          },
          {
            title:
              'Directive (EU) 2026/470 — Sustainability reporting and due diligence amendments',

            issuer: 'European Parliament and Council of the European Union',

            documentType: 'Directive',

            publicationDate: '2026-02-24',

            url:
              'https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=OJ:L_202600470',

            supports:
              'Revised CSRD scope thresholds, transition provisions and Member State transposition requirements.'
          }
        ],

        evidenceStatus:
          'Verified — official EU legislative texts; national transposition review pending'
      },

      {
        id: 'EU-ESRS',

        name: 'European Sustainability Reporting Standards (ESRS)',

        category: 'Corporate sustainability reporting standards',

        status: 'Mandatory for undertakings within applicable CSRD scope',

        legalBasis:
          'Commission Delegated Regulation (EU) 2023/2772, subject to subsequent amendments.',

        entitiesCovered:
          'Undertakings required to report under the applicable CSRD framework.',

        requirements: [
          'ESRS 1 — General Requirements.',
          'ESRS 2 — General Disclosures.',
          'ESRS E1 — Climate Change.',
          'ESRS E2 — Pollution.',
          'ESRS E3 — Water and Marine Resources.',
          'ESRS E4 — Biodiversity and Ecosystems.',
          'ESRS E5 — Resource Use and Circular Economy.',
          'ESRS S1 to S4 — Social disclosures.',
          'ESRS G1 — Business Conduct.',
          'Application of double materiality to determine relevant sustainability disclosures.'
        ],

        effectiveDate: '2024-01-01',

        implementationTimeline:
          'The original ESRS delegated regulation applies to financial years beginning on or after 1 January 2024, subject to the applicable CSRD reporting timetable and subsequent amendments.',

        assuranceRequirements:
          'Sustainability statements prepared under CSRD are subject to the applicable sustainability assurance requirements.',

        regulator:
          'European Commission, with technical advice from EFRAG',

        sources: [
          {
            title:
              'Commission Delegated Regulation (EU) 2023/2772 — European Sustainability Reporting Standards',

            issuer: 'European Commission',

            documentType: 'Delegated Regulation',

            publicationDate: '2023-07-31',

            url:
              'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R2772',

            supports:
              'The original ESRS reporting architecture and environmental, social and governance disclosure standards.'
          },
          {
            title:
              'Directive (EU) 2026/470',

            issuer: 'European Parliament and Council of the European Union',

            documentType: 'Directive',

            publicationDate: '2026-02-24',

            url:
              'https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=OJ:L_202600470',

            supports:
              'Amendments affecting the wider sustainability reporting framework and value-chain reporting provisions.'
          }
        ],

        evidenceStatus:
          'Verified — official delegated regulation; subsequent standards amendments require monitoring'
      },

      {
        id: 'EU-TAXONOMY',

        name: 'EU Taxonomy Regulation',

        category: 'Sustainable economic activity classification',

        status: 'Mandatory disclosure for entities within applicable scope',

        legalBasis:
          'Regulation (EU) 2020/852 and associated delegated regulations.',

        entitiesCovered:
          'Financial market participants and undertakings subject to the applicable EU Taxonomy disclosure provisions, taking account of the relevant reporting scope and exemptions.',

        requirements: [
          'Assessment of economic activities against EU environmental sustainability criteria.',
          'Disclosure of taxonomy eligibility and alignment where applicable.',
          'Assessment of substantial contribution to environmental objectives.',
          'Application of the Do No Significant Harm principle.',
          'Compliance with minimum safeguards.',
          'Disclosure using applicable delegated reporting templates and methodologies.'
        ],

        effectiveDate: '2022-01-01',

        implementationTimeline:
          'The Taxonomy Regulation entered into force in 2020, with disclosure provisions applying in stages from 2022 and 2023 depending on environmental objectives and applicable requirements.',

        assuranceRequirements:
          'Taxonomy disclosures form part of the applicable sustainability reporting framework and are subject to relevant reporting and assurance provisions. The Taxonomy Regulation does not create a separate universal assurance requirement for every undertaking.',

        regulator:
          'European Commission and competent national authorities',

        sources: [
          {
            title:
              'Regulation (EU) 2020/852 — Establishment of a framework to facilitate sustainable investment',

            issuer: 'European Parliament and Council of the European Union',

            documentType: 'Regulation',

            publicationDate: '2020-06-18',

            url:
              'https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32020R0852',

            supports:
              'EU Taxonomy framework, six environmental objectives, substantial contribution, Do No Significant Harm and minimum safeguards.'
          },
          {
            title:
              'Commission Delegated Regulation (EU) 2021/2178 — Taxonomy disclosure requirements',

            issuer: 'European Commission',

            documentType: 'Delegated Regulation',

            publicationDate: '2021-07-06',

            url:
              'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32021R2178',

            supports:
              'Content, presentation and methodology for applicable Taxonomy disclosures.'
          }
        ],

        evidenceStatus:
          'Verified — official EU regulations; current scope interaction requires further review'
      }
    ],

    evidence: {
      sources: [
        {
          title: 'EUR-Lex — Access to European Union law',

          issuer: 'Publications Office of the European Union',

          documentType: 'Official legal repository',

          publicationDate: null,

          url: 'https://eur-lex.europa.eu/',

          supports:
            'Primary repository for EU directives, regulations, delegated acts and consolidated legislative texts.'
        },
        {
          title: 'European Commission — Finance',

          issuer: 'European Commission',

          documentType: 'Official policy portal',

          publicationDate: null,

          url: 'https://finance.ec.europa.eu/',

          supports:
            'Official policy information on corporate sustainability reporting and sustainable finance.'
        }
      ],

      limitations: [
        'The European Union is a supranational jurisdiction. CSRD directives require national transposition, and implementation details may differ between Member States.',

        'Directive (EU) 2026/470 has been adopted and entered into force, but Member State transposition is required. National implementation should be monitored separately.',

        'The revised CSRD thresholds must be interpreted alongside the detailed legal definitions, group reporting provisions, third-country undertaking rules and exemptions.',

        'The ESRS profile records the original Delegated Regulation (EU) 2023/2772. Subsequent amendments and simplified standards must be monitored before making entity-specific compliance assessments.',

        'The EU Taxonomy disclosure scope is linked to applicable EU legislation and should not be assumed to apply identically to every undertaking.',

        'This profile covers selected corporate sustainability and sustainable finance frameworks. It is not an exhaustive inventory of EU environmental legislation.',

        'This profile is a research resource and not legal or compliance advice.'
      ]
    },

    verification: {
      dataStatus:
        'Initial official-source verification completed — national transposition and detailed scope review pending',

      lastReviewed: '2026-11-06',

      reviewedBy: 'The Atlas Research',

      nextReviewDate: null
    }
  
  },

  GBR: {
    identity: {
      code: 'GBR',
      name: 'United Kingdom',
      region: 'Europe',
      jurisdictionType: 'National'
    },

    overview: {
      summary:
        'The United Kingdom has developed a corporate sustainability reporting framework combining statutory climate-related financial disclosures, energy and carbon reporting requirements, FCA listing rules and the newly published UK Sustainability Reporting Standards.',

      regulatoryApproach:
        'A combination of Companies Act reporting obligations, FCA regulatory requirements and UK-endorsed sustainability disclosure standards.',

      lastUpdated: '2026-11-08'
    },

    authorities: [
      {
        name: 'Department for Business and Trade (DBT)',

        role:
          'Responsible for corporate reporting policy and development of the UK Sustainability Reporting Standards.',

        officialWebsite: 'https://www.gov.uk/government/organisations/department-for-business-and-trade'
      },
      {
        name: 'Financial Conduct Authority (FCA)',

        role:
          'Regulates financial markets and establishes sustainability disclosure requirements for relevant listed companies and regulated financial firms.',

        officialWebsite: 'https://www.fca.org.uk/'
      },
      {
        name: 'Financial Reporting Council (FRC)',

        role:
          'Promotes high-quality corporate reporting and provides guidance on corporate reporting developments and standards.',

        officialWebsite: 'https://www.frc.org.uk/'
      },
      {
        name: 'Department for Energy Security and Net Zero (DESNZ)',

        role:
          'Responsible for relevant government energy and emissions reporting policy and guidance.',

        officialWebsite: 'https://www.gov.uk/government/organisations/department-for-energy-security-and-net-zero'
      }
    ],

    frameworks: [
      {
        id: 'GBR-UK-SRS',

        name: 'UK Sustainability Reporting Standards (UK SRS S1 and S2)',

        category: 'Corporate sustainability and climate disclosure standards',

        status: 'Published — voluntary general application; FCA requirements for in-scope listed companies from 2027',

        legalBasis:
          'UK Sustainability Reporting Standards S1 and S2, published by the UK Government on February 25, 2026. Their regulatory application depends on relevant legislation and FCA rules.',

        entitiesCovered:
          'Available for voluntary use by UK entities generally. FCA-listed companies fall within the separate UK SRS comply-or-explain rules from accounting periods beginning on or after January 1, 2027.',

        requirements: [
          'UK SRS S1 establishes general requirements for sustainability-related financial disclosures.',
          'UK SRS S2 establishes climate-related disclosure requirements.',
          'Disclosure of material sustainability-related risks and opportunities.',
          'Climate-related governance, strategy, risk management, metrics and targets.',
          'Disclosure of material climate-related risks and opportunities.',
          'Climate-related information intended to support investor decision-making.'
        ],

        effectiveDate: null,

        implementationTimeline:
          'Published February 25, 2026. Available for voluntary application immediately. FCA listing rules aligned with UK SRS apply from accounting periods beginning January 1, 2027.',

        assuranceRequirements:
          'The standards do not themselves establish a universal mandatory assurance obligation. Assurance requirements depend on the applicable regulatory framework.',

        regulator:
          'Department for Business and Trade and Financial Conduct Authority',

        sources: [
          {
            title:
              'UK Sustainability Reporting Standards: UK SRS S1 and UK SRS S2',

            issuer: 'UK Government — Department for Business and Trade',

            documentType: 'Official reporting standards',

            publicationDate: '2026-02-25',

            url:
              'https://www.gov.uk/government/publications/uk-sustainability-reporting-standards-uk-srs-s1-and-uk-srs-s2',

            supports:
              'Publication, structure and requirements of UK SRS S1 and S2.'
          },
          {
            title:
              'Sustainability Reporting Developments: Frequently Asked Questions',

            issuer: 'Financial Reporting Council',

            documentType: 'Official guidance',

            publicationDate: '2026-02-26',

            url:
              'https://www.frc.org.uk/library/standards-codes-policy/accounting-and-reporting/annual-corporate-reporting/sustainability-reporting-developments-frequently-asked-questions/',

            supports:
              'Voluntary availability of UK SRS and clarification of their current general regulatory status.'
          }
        ],

        evidenceStatus:
          'Verified — official UK Government standards and FRC guidance'
      },

      {
        id: 'GBR-FCA-UK-SRS',

        name: 'FCA Sustainability Disclosure Rules for Listed Companies',

        category: 'Listed-company sustainability disclosure',

        status: 'Final rules adopted — application from 2027',

        legalBasis:
          'FCA Policy Statement PS26/19, published September 2026, and applicable UK Listing Rules.',

        entitiesCovered:
          'Companies within the listing categories specified by the FCA rules, including relevant commercial equity listings and other specified listed securities.',

        requirements: [
          'Disclose climate-related information in accordance with UK SRS S2 or explain why requirements have not been met.',
          'Disclose sustainability-related information in accordance with UK SRS S1 or provide the permitted explanation.',
          'Include the required information in the annual financial report.',
          'Primary UK-listed companies must state whether and where they have published a climate-related transition plan, or explain why they have not.',
          'Disclose information about any voluntarily obtained third-party sustainability assurance.'
        ],

        effectiveDate: '2027-01-01',

        implementationTimeline:
          'Final rules published in September 2026. Apply to accounting periods beginning on or after January 1, 2027. Optional transitional relief permits a one-year exemption from the Scope 3 comply-or-explain requirement and a two-year exemption from the UK SRS S1 comply-or-explain requirement.',

        assuranceRequirements:
          'There is no general mandatory third-party assurance requirement created by these FCA rules. In-scope issuers must disclose information about sustainability assurance obtained voluntarily.',

        regulator: 'Financial Conduct Authority (FCA)',

        sources: [
          {
            title:
              'Sustainability reporting requirements',

            issuer: 'Financial Conduct Authority',

            documentType: 'Regulatory guidance and policy update',

            publicationDate: '2026-09-30',

            url:
              'https://www.fca.org.uk/firms/climate-change-sustainable-finance/reporting-requirements',

            supports:
              'PS26/19, listing categories, UK SRS comply-or-explain requirements, transition plan disclosures and implementation dates.'
          }
        ],

        evidenceStatus:
          'Verified — official FCA final rules and regulatory guidance'
      },

      {
        id: 'GBR-CRFD',

        name: 'Climate-related Financial Disclosures under Companies Act',

        category: 'Mandatory corporate climate disclosure',

        status: 'Mandatory — specified companies and LLPs',

        legalBasis:
          'Companies (Strategic Report) (Climate-related Financial Disclosure) Regulations 2022 (SI 2022/31) and Limited Liability Partnerships (Climate-related Financial Disclosure) Regulations 2022 (SI 2022/46).',

        entitiesCovered:
          'Specified UK publicly quoted companies, banking and insurance companies, AIM-listed companies and qualifying large private companies and LLPs. Certain large private companies and LLPs are subject to employee and turnover thresholds, including more than 500 employees and more than £500 million annual turnover.',

        requirements: [
          'Disclosure of governance arrangements for assessing and managing climate-related risks and opportunities.',
          'Description of climate-related risk identification, assessment and management processes.',
          'Explanation of integration of climate risks into overall risk management.',
          'Disclosure of principal climate-related risks and opportunities.',
          'Assessment of actual and potential impacts on the business model and strategy.',
          'Climate scenario-based resilience analysis.',
          'Disclosure of climate-related targets and performance against them.'
        ],

        effectiveDate: '2022-04-06',

        implementationTimeline:
          'Applies to financial years beginning on or after April 6, 2022.',

        assuranceRequirements:
          'The regulations establish disclosure requirements but do not create a universal separate mandatory third-party assurance requirement for these climate disclosures.',

        regulator:
          'UK Government and relevant corporate reporting and enforcement authorities',

        sources: [
          {
            title:
              'The Companies (Strategic Report) (Climate-related Financial Disclosure) Regulations 2022',

            issuer: 'UK Government',

            documentType: 'Statutory Instrument',

            publicationDate: '2022-01-17',

            url:
              'https://www.legislation.gov.uk/uksi/2022/31/contents/made',

            supports:
              'Statutory climate-related financial disclosure requirements for specified companies.'
          },
          {
            title:
              'The Limited Liability Partnerships (Climate-related Financial Disclosure) Regulations 2022',

            issuer: 'UK Government',

            documentType: 'Statutory Instrument',

            publicationDate: '2022-01-17',

            url:
              'https://www.legislation.gov.uk/uksi/2022/46/contents/made',

            supports:
              'Climate-related financial disclosure requirements for qualifying LLPs.'
          },
          {
            title:
              'Climate-related financial disclosures for companies and limited liability partnerships',

            issuer: 'UK Government',

            documentType: 'Official guidance',

            publicationDate: '2022-02-21',

            url:
              'https://www.gov.uk/government/publications/climate-related-financial-disclosures-for-companies-and-limited-liability-partnerships-llps',

            supports:
              'Guidance on scope, implementation and required disclosures.'
          }
        ],

        evidenceStatus:
          'Verified — official legislation and government guidance'
      },

      {
        id: 'GBR-SECR',

        name: 'Streamlined Energy and Carbon Reporting (SECR)',

        category: 'Energy consumption and greenhouse gas reporting',

        status: 'Mandatory — specified quoted and large unquoted entities',

        legalBasis:
          'Companies (Directors’ Report) and Limited Liability Partnerships (Energy and Carbon Report) Regulations 2018 and related Companies Act reporting provisions.',

        entitiesCovered:
          'UK quoted companies, qualifying large unquoted companies and qualifying large LLPs, subject to the relevant statutory definitions and exemptions.',

        requirements: [
          'Reporting of annual energy consumption.',
          'Disclosure of greenhouse gas emissions.',
          'Reporting of applicable Scope 1 and Scope 2 emissions.',
          'Disclosure of an emissions intensity ratio.',
          'Description of principal energy efficiency measures undertaken during the financial year.',
          'Disclosure of the methodology used to calculate emissions where applicable.'
        ],

        effectiveDate: '2019-04-01',

        implementationTimeline:
          'SECR requirements apply to financial years beginning on or after April 1, 2019.',

        assuranceRequirements:
          'SECR does not impose a universal mandatory third-party assurance requirement. Applicable reporting and methodology requirements must be followed.',

        regulator:
          'UK Government and relevant corporate reporting authorities',

        sources: [
          {
            title:
              'Environmental reporting guidelines: including Streamlined Energy and Carbon Reporting requirements',

            issuer: 'Department for Energy Security and Net Zero and other UK Government departments',

            documentType: 'Official guidance',

            publicationDate: '2019-03-29',

            url:
              'https://www.gov.uk/government/publications/environmental-reporting-guidelines-including-mandatory-greenhouse-gas-emissions-reporting-guidance',

            supports:
              'SECR reporting requirements, affected entity categories and energy and greenhouse gas disclosures.'
          }
        ],

        evidenceStatus:
          'Verified — official UK Government reporting guidance'
      }
    ],

    evidence: {
      sources: [
        {
          title: 'UK Legislation',

          issuer: 'UK Government',

          documentType: 'Official legal repository',

          publicationDate: null,

          url: 'https://www.legislation.gov.uk/',

          supports:
            'Primary source for UK Acts, regulations and statutory instruments.'
        },
        {
          title: 'GOV.UK',

          issuer: 'UK Government',

          documentType: 'Official government portal',

          publicationDate: null,

          url: 'https://www.gov.uk/',

          supports:
            'Government policy, guidance and regulatory publications.'
        }
      ],

      limitations: [
        'UK SRS are available for voluntary use generally. Specific mandatory or comply-or-explain obligations arise through separate regulatory rules.',

        'FCA listing rules and Companies Act disclosure requirements have different legal bases, scopes and implementation dates.',

        'The Companies Act climate-related financial disclosure regime applies only to specified categories of companies and LLPs. Entity-specific eligibility must be assessed against the relevant legislation.',

        'SECR applicability depends on statutory company-size definitions, listing status and relevant exemptions. The profile does not attempt to determine individual company eligibility.',

        'The interaction between UK SRS, FCA rules, Companies Act reporting and SECR requires further entity-specific review.',

        'This profile covers selected corporate climate and sustainability disclosure requirements and is not an exhaustive inventory of UK environmental regulation.',

        'This profile is a research resource and not legal or compliance advice.'
      ]
    },

    verification: {
      dataStatus:
        'Initial official-source verification completed — detailed statutory scope and entity-level applicability review pending',

      lastReviewed: '2026-11-08',

      reviewedBy: 'The Atlas Research',

      nextReviewDate: null
    }
 
  },

  USA: {
    identity: {
      code: 'USA',
      name: 'United States',
      region: 'North America',
      jurisdictionType: 'National'
    },

    overview: {
      summary:
        'The United States has a fragmented corporate climate disclosure landscape. Federal securities disclosure requirements, environmental reporting obligations and state-level corporate climate legislation operate through different regulatory authorities. California has introduced significant corporate greenhouse gas and climate-risk disclosure requirements.',

      regulatoryApproach:
        'A decentralised regulatory approach combining federal securities and environmental reporting rules with state-level climate disclosure legislation.',

      lastUpdated: '2026-11-08'
    },

    authorities: [
      {
        name: 'U.S. Securities and Exchange Commission (SEC)',

        role:
          'Regulates securities markets and public-company disclosures. Its 2024 climate disclosure rules were stayed and the SEC proposed their rescission in May 2026.',

        officialWebsite: 'https://www.sec.gov/'
      },
      {
        name: 'California Air Resources Board (CARB)',

        role:
          'Develops and administers California corporate greenhouse gas reporting and climate-related financial risk disclosure programmes under SB 253 and SB 261.',

        officialWebsite: 'https://ww2.arb.ca.gov/'
      },
      {
        name: 'Environmental Protection Agency (EPA)',

        role:
          'Administers the federal Greenhouse Gas Reporting Program, which requires specified facilities and suppliers to report greenhouse gas information.',

        officialWebsite: 'https://www.epa.gov/'
      }
    ],

    frameworks: [
      {
        id: 'USA-SEC-CLIMATE',

        name: 'SEC Climate-Related Disclosure Rules',

        category: 'Public-company climate disclosure',

        status: 'Stayed — proposed rescission pending',

        legalBasis:
          'SEC Release Nos. 33-11275 and 34-99678, adopted March 6, 2024; subsequent judicial stay and SEC proposed rescission, Release No. 33-11421, May 29, 2026.',

        entitiesCovered:
          'The 2024 rules were designed to cover SEC registrants, subject to differentiated requirements and exemptions. They are not currently operative reporting obligations.',

        requirements: [
          'The 2024 final rule included climate-related risk disclosure requirements.',
          'It addressed material climate-related risks and their effects on business strategy and outlook.',
          'It included governance and risk-management disclosure provisions.',
          'It included certain financial statement disclosures.',
          'The original rule included differentiated greenhouse gas emissions disclosure provisions for certain registrants.',
          'These provisions must be treated as historical rule content rather than current operative obligations.'
        ],

        effectiveDate: null,

        implementationTimeline:
          'Final rules adopted March 6, 2024. The SEC stayed the rules on April 4, 2024. On May 29, 2026, the SEC proposed rescinding them in their entirety. The proposal is not itself a final rescission.',

        assuranceRequirements:
          'The original 2024 rule included assurance requirements for certain Scope 1 and Scope 2 disclosures by specified registrants. These requirements should not be presented as currently enforceable while the rules remain stayed.',

        regulator: 'U.S. Securities and Exchange Commission',

        sources: [
          {
            title:
              'SEC Proposes Rescission of Climate-Related Disclosure Rules',

            issuer: 'U.S. Securities and Exchange Commission',

            documentType: 'Proposed Rule and Press Release',

            publicationDate: '2026-05-29',

            url:
              'https://www.sec.gov/newsroom/press-releases/2026-49-sec-proposes-rescission-climate-related-disclosure-rules',

            supports:
              'SEC proposal to rescind the 2024 climate disclosure rules and regulatory history.'
          },
          {
            title:
              'Rescission of Climate-Related Disclosure Rules',

            issuer: 'U.S. Securities and Exchange Commission',

            documentType: 'Proposed Rule',

            publicationDate: '2026-06-03',

            url:
              'https://www.sec.gov/rules-regulations/2026/05/s7-2026-19',

            supports:
              'Formal proposed rescission, rule status and public consultation.'
          },
          {
            title:
              'SEC Adopts Rules to Enhance and Standardize Climate-Related Disclosures for Investors',

            issuer: 'U.S. Securities and Exchange Commission',

            documentType: 'Final Rule',

            publicationDate: '2024-03-06',

            url:
              'https://www.sec.gov/newsroom/climate-related-disclosure',

            supports:
              'Original content and requirements of the 2024 final climate disclosure rules.'
          }
        ],

        evidenceStatus:
          'Verified — official SEC sources; rescission remains proposed'
      },

      {
        id: 'USA-CA-SB253',

        name: 'California SB 253 — Climate Corporate Data Accountability Act',

        category: 'Corporate greenhouse gas emissions disclosure',

        status: 'Enacted and active — reporting implementation underway',

        legalBasis:
          'California Health and Safety Code section 38532, established through Senate Bill 253 (2023), as amended by SB 219 (2024), and CARB implementing regulations.',

        entitiesCovered:
          'U.S.-based entities with annual revenues exceeding USD 1 billion that do business in California, subject to statutory definitions and applicability requirements.',

        requirements: [
          'Annual reporting of Scope 1 greenhouse gas emissions.',
          'Annual reporting of Scope 2 greenhouse gas emissions.',
          'Scope 3 greenhouse gas emissions reporting under the statutory implementation schedule.',
          'Reporting through the programme administered by CARB.',
          'Applicable emissions data must follow the prescribed reporting requirements.'
        ],

        effectiveDate: '2026-01-01',

        implementationTimeline:
          'First-year Scope 1 and Scope 2 emissions reporting is due November 10, 2026. Scope 3 reporting is scheduled to begin in 2027, subject to applicable implementing provisions.',

        assuranceRequirements:
          'The statute establishes third-party assurance requirements for covered emissions disclosures. The applicable assurance timetable and level must be checked against the current operative statute and CARB regulations.',

        regulator: 'California Air Resources Board (CARB)',

        sources: [
          {
            title:
              'California Corporate Greenhouse Gas Reporting and Climate Related Financial Risk Disclosure Programs',

            issuer: 'California Air Resources Board',

            documentType: 'Official programme and regulatory guidance',

            publicationDate: '2026-11-08',

            url:
              'https://ww2.arb.ca.gov/our-work/programs/california-corporate-greenhouse-gas-reporting-and-climate-related-financial-risk',

            supports:
              'Programme status, SB 253 implementation, reporting deadlines and regulatory materials.'
          },
          {
            title:
              'California Corporate Greenhouse Gas Reporting — Notice of Office of Administrative Law Approval',

            issuer: 'California Air Resources Board',

            documentType: 'Regulatory notice',

            publicationDate: '2026-10-12',

            url:
              'https://content.govdelivery.com/accounts/CARB/bulletins/42ee5c1',

            supports:
              'Approval and effective date of the initial implementing regulation and November 10, 2026 reporting deadline.'
          }
        ],

        evidenceStatus:
          'Verified — official CARB programme and regulatory notices'
      },

      {
        id: 'USA-CA-SB261',

        name: 'California SB 261 — Climate-Related Financial Risk Act',

        category: 'Climate-related financial risk disclosure',

        status: 'Enacted — enforcement enjoined; reporting currently voluntary',

        legalBasis:
          'California Health and Safety Code section 38533, established through Senate Bill 261 (2023), as amended by SB 219 (2024).',

        entitiesCovered:
          'Business entities formed under U.S. federal or state law with annual revenues exceeding USD 500 million that do business in California, subject to statutory definitions and applicability requirements.',

        requirements: [
          'Disclosure of identified climate-related financial risks.',
          'Description of measures adopted to reduce and adapt to climate-related financial risks.',
          'Reporting informed by recognised climate-related financial risk disclosure frameworks.',
          'Publication of the applicable climate-related financial risk report.'
        ],

        effectiveDate: '2026-01-01',

        implementationTimeline:
          'The original statutory reporting deadline was January 1, 2026. On November 18, 2025, the Ninth Circuit issued an injunction against enforcement during appellate proceedings. CARB has stated that covered entities are not required to submit reports under the enjoined deadline. Voluntary submissions are accepted.',

        assuranceRequirements:
          'The programme does not establish a universal mandatory third-party assurance requirement for the climate-risk report.',

        regulator: 'California Air Resources Board (CARB)',

        sources: [
          {
            title:
              'Climate-Related Financial Risk',

            issuer: 'California Air Resources Board',

            documentType: 'Official programme guidance',

            publicationDate: null,

            url:
              'https://ww2.arb.ca.gov/our-work/programs/corporate-ghg-reporting/climate-related-financial-risk',

            supports:
              'SB 261 applicability, injunction against enforcement and current voluntary reporting position.'
          },
          {
            title:
              'SB 261 Climate-Related Financial Risk Disclosure Program — Opening of Optional Public Docket',

            issuer: 'California Air Resources Board',

            documentType: 'Official programme notice',

            publicationDate: '2025-12-23',

            url:
              'https://content.govdelivery.com/accounts/CARB/bulletins/3fdc84b',

            supports:
              'CARB confirmation that SB 261 submissions are optional during the injunction.'
          }
        ],

        evidenceStatus:
          'Verified — official CARB guidance; litigation remains ongoing'
      },

      {
        id: 'USA-EPA-GHGRP',

        name: 'EPA Greenhouse Gas Reporting Program (GHGRP)',

        category: 'Facility-level greenhouse gas reporting',

        status: 'Mandatory — specified facilities and suppliers',

        legalBasis:
          'Clean Air Act section 114 and 40 CFR Part 98.',

        entitiesCovered:
          'Certain facilities emitting 25,000 metric tonnes or more of CO2-equivalent annually, specified suppliers of fossil fuels and industrial greenhouse gases, and facilities that inject CO2 underground.',

        requirements: [
          'Reporting of greenhouse gas emissions from applicable source categories.',
          'Use of prescribed calculation methodologies.',
          'Reporting by qualifying facilities and suppliers.',
          'Submission through the EPA greenhouse gas reporting system.',
          'Compliance with applicable monitoring, recordkeeping and reporting provisions.'
        ],

        effectiveDate: '2010-01-01',

        implementationTimeline:
          'The programme began reporting in 2010. Reporting obligations depend on applicable source categories and thresholds. The 2025 reporting-year deadline was extended to March 10, 2027 under an EPA interim final rule published October 14, 2026.',

        assuranceRequirements:
          'The programme establishes monitoring, recordkeeping and reporting requirements. It does not impose a general corporate third-party assurance requirement equivalent to sustainability reporting assurance frameworks.',

        regulator: 'U.S. Environmental Protection Agency (EPA)',

        sources: [
          {
            title: 'For GHG Reporters',

            issuer: 'U.S. Environmental Protection Agency',

            documentType: 'Official programme guidance',

            publicationDate: null,

            url:
              'https://www.epa.gov/ghgreporting/ghg-reporters',

            supports:
              'GHGRP coverage, facility thresholds and applicable reporting categories.'
          },
          {
            title:
              'Extending the Reporting Deadline Under the Greenhouse Gas Reporting Rule for Reporting Year 2025 to March 10, 2027',

            issuer: 'U.S. Environmental Protection Agency',

            documentType: 'Interim Final Rule',

            publicationDate: '2026-10-14',

            url:
              'https://www.govinfo.gov/content/pkg/FR-2026-10-14/html/2026-20982.htm',

            supports:
              'Extension of the reporting deadline for reporting year 2025.'
          }
        ],

        evidenceStatus:
          'Verified — official EPA programme and Federal Register rule'
      }
    ],

    evidence: {
      sources: [
        {
          title: 'U.S. Securities and Exchange Commission',

          issuer: 'SEC',

          documentType: 'Official regulatory portal',

          publicationDate: null,

          url: 'https://www.sec.gov/',

          supports:
            'Federal securities disclosure rules and SEC rulemaking.'
        },
        {
          title: 'California Air Resources Board',

          issuer: 'CARB',

          documentType: 'Official regulatory portal',

          publicationDate: null,

          url: 'https://ww2.arb.ca.gov/',

          supports:
            'California corporate climate disclosure programmes and implementing regulations.'
        },
        {
          title: 'U.S. Environmental Protection Agency',

          issuer: 'EPA',

          documentType: 'Official regulatory portal',

          publicationDate: null,

          url: 'https://www.epa.gov/',

          supports:
            'Federal environmental regulations and greenhouse gas reporting.'
        }
      ],

      limitations: [
        'The United States does not currently have one uniform federal corporate sustainability reporting framework equivalent to the EU CSRD.',

        'The SEC 2024 climate disclosure rules are stayed, and the SEC proposed rescission in May 2026. A proposed rescission must not be represented as a completed final rescission.',

        'California SB 253 and SB 261 are state-level requirements. Their applicability is based on statutory definitions, revenue thresholds and doing-business tests.',

        'SB 261 is subject to an injunction against enforcement during appellate proceedings. Its reporting position must be updated when litigation or CARB guidance changes.',

        'EPA GHGRP is primarily a facility and supplier reporting programme, not a universal corporate sustainability disclosure framework.',

        'Federal and state reporting obligations may overlap. Entity-level applicability requires separate legal analysis.',

        'This profile covers selected corporate climate disclosure requirements and is not an exhaustive inventory of U.S. environmental legislation.',

        'This profile is a research resource and not legal or compliance advice.'
      ]
    },

    verification: {
      dataStatus:
        'Initial official-source verification completed — federal litigation, state implementation and entity-level applicability require ongoing monitoring',

      lastReviewed: '2026-11-08',

      reviewedBy: 'The Atlas Research',

      nextReviewDate: null
    }
  
  },

  CHN: {
    identity: {
      code: 'CHN',
      name: 'China',
      region: 'East Asia',
      jurisdictionType: 'National'
    },

    overview: {
      summary:
        'China is developing a unified corporate sustainability disclosure system through national sustainability standards, stock-exchange reporting requirements and mandatory environmental information disclosure rules. The national Basic Sustainability Disclosure Standard and Climate Disclosure Standard are currently voluntary until their implementation scope and requirements are prescribed.',

      regulatoryApproach:
        'A multi-layered framework combining national sustainability disclosure standards, stock-exchange self-regulatory requirements and mandatory environmental information disclosure for specified enterprises.',

      lastUpdated: '2026-11-08'
    },

    authorities: [
      {
        name: 'Ministry of Finance of the People’s Republic of China',

        role:
          'Leads the development of China’s national corporate sustainability disclosure standards in coordination with other government departments.',

        officialWebsite: 'https://www.mof.gov.cn/'
      },
      {
        name: 'Ministry of Ecology and Environment (MEE)',

        role:
          'Responsible for national environmental information disclosure policy, environmental reporting requirements and environmental regulatory supervision.',

        officialWebsite: 'https://www.mee.gov.cn/'
      },
      {
        name: 'China Securities Regulatory Commission (CSRC)',

        role:
          'Regulates China’s securities markets and provides oversight and guidance for sustainability disclosure requirements applicable to listed companies.',

        officialWebsite: 'https://www.csrc.gov.cn/'
      },
      {
        name: 'Shanghai Stock Exchange (SSE)',

        role:
          'Establishes sustainability reporting requirements for companies listed on the Shanghai Stock Exchange.',

        officialWebsite: 'https://www.sse.com.cn/'
      },
      {
        name: 'Shenzhen Stock Exchange (SZSE)',

        role:
          'Establishes sustainability reporting requirements for companies listed on the Shenzhen Stock Exchange and ChiNext Market.',

        officialWebsite: 'https://www.szse.cn/'
      },
      {
        name: 'Beijing Stock Exchange (BSE)',

        role:
          'Establishes sustainability reporting requirements for companies listed on the Beijing Stock Exchange.',

        officialWebsite: 'https://www.bse.cn/'
      }
    ],

    frameworks: [
      {
        id: 'CHN-BASIC-STD',

        name:
          'Corporate Sustainability Disclosure Standards — Basic Standard (Trial)',

        category: 'National corporate sustainability disclosure standard',

        status: 'Voluntary — implementation requirements pending',

        legalBasis:
          'Ministry of Finance Notice Cai Kuai [2024] No. 17, issued jointly with relevant national ministries and departments.',

        entitiesCovered:
          'Chinese enterprises. The standard is voluntary until the government prescribes its implementation scope and requirements.',

        requirements: [
          'Establishes the foundational structure for corporate sustainability information disclosure.',
          'Provides general requirements for sustainability-related information.',
          'Addresses the quality and presentation of sustainability information.',
          'Requires consideration of material sustainability-related information and value-chain circumstances.',
          'Forms part of China’s developing national sustainability disclosure standards system.'
        ],

        effectiveDate: '2024-12-17',

        implementationTimeline:
          'Issued on November 20, 2024 and published in December 2024. Voluntary implementation applies until the implementation scope and requirements are formally prescribed.',

        assuranceRequirements:
          'The Basic Standard does not itself establish a universal mandatory third-party assurance requirement for all enterprises.',

        regulator:
          'Ministry of Finance and participating national government departments',

        sources: [
          {
            title:
              'Notice on Issuing the Corporate Sustainability Disclosure Standards — Basic Standard (Trial)',

            issuer: 'Ministry of Finance of the People’s Republic of China',

            documentType: 'National disclosure standard',

            publicationDate: '2024-11-20',

            url:
              'https://kjs.mof.gov.cn/zt/qykcxplzz/kcxplzz/202609/t20260917_3997586.htm',

            supports:
              'Publication of the Basic Standard and voluntary implementation pending formal implementation requirements.'
          },
          {
            title:
              'Application Guide for the Corporate Sustainability Disclosure Standards — Basic Standard (Trial)',

            issuer: 'Ministry of Finance of the People’s Republic of China',

            documentType: 'Application guidance',

            publicationDate: '2025-09-03',

            url:
              'https://hq.mof.gov.cn/tongzhitonggao/202510/t20251030_3975237.htm',

            supports:
              'Application guidance and voluntary implementation before formal implementation scope and requirements are established.'
          }
        ],

        evidenceStatus:
          'Verified — official Ministry of Finance publications'
      },

      {
        id: 'CHN-CLIMATE-STD',

        name:
          'Corporate Sustainability Disclosure Standard No. 1 — Climate (Trial)',

        category: 'Corporate climate-related disclosure standard',

        status: 'Voluntary — implementation requirements pending',

        legalBasis:
          'Ministry of Finance Notice Cai Kuai [2025] No. 34, issued jointly with relevant national government departments.',

        entitiesCovered:
          'Chinese enterprises. The standard is voluntary until its implementation scope and requirements are prescribed.',

        requirements: [
          'Disclosure of material climate-related risks and opportunities.',
          'Consideration of climate-related information affecting enterprise prospects.',
          'Disclosure of relevant climate-related impacts.',
          'Use of reasonable and supportable information available at the reporting date.',
          'Consideration of climate-related information relevant to investors, creditors and other stakeholders.'
        ],

        effectiveDate: '2025-12-19',

        implementationTimeline:
          'Issued on December 19, 2025. Voluntary implementation applies until the government prescribes its implementation scope and requirements.',

        assuranceRequirements:
          'The trial standard does not itself establish a universal mandatory third-party assurance requirement.',

        regulator:
          'Ministry of Finance and Ministry of Ecology and Environment, together with participating government departments',

        sources: [
          {
            title:
              'Notice on Issuing Corporate Sustainability Disclosure Standard No. 1 — Climate (Trial)',

            issuer: 'Ministry of Finance of the People’s Republic of China',

            documentType: 'National climate disclosure standard',

            publicationDate: '2025-12-19',

            url:
              'https://kjs.mof.gov.cn/zt/qykcxplzz/kcxplzz/202609/t20260917_3997590.htm',

            supports:
              'Publication, requirements and voluntary implementation status of the national trial climate disclosure standard.'
          }
        ],

        evidenceStatus:
          'Verified — official Ministry of Finance publication'
      },

      {
        id: 'CHN-EXCHANGE-ESG',

        name:
          'Stock Exchange Sustainability Reporting Guidelines',

        category: 'Listed-company sustainability disclosure',

        status:
          'Mandatory for specified listed companies; voluntary for other eligible companies',

        legalBasis:
          'Shanghai Stock Exchange Self-Regulatory Guideline No. 14 on Sustainability Reporting (Trial), Shenzhen Stock Exchange Self-Regulatory Guideline No. 17 on Sustainability Reporting (Trial), and corresponding exchange requirements.',

        entitiesCovered:
          'Specified SSE 180 Index and STAR 50 Index constituents, specified SZSE 100 and ChiNext Index constituents, and companies listed simultaneously in mainland China and overseas markets. Other listed companies are encouraged to report voluntarily under the relevant exchange provisions.',

        requirements: [
          'Preparation and publication of annual sustainability reports.',
          'Disclosure of material sustainability-related risks and opportunities.',
          'Coverage of environmental, social and governance topics.',
          'Consideration of impacts on the economy, society and environment.',
          'Climate-related risk and opportunity disclosures.',
          'Reporting against relevant exchange-specific disclosure requirements.',
          'Board review and approval of applicable sustainability reports.'
        ],

        effectiveDate: '2024-05-01',

        implementationTimeline:
          'The principal exchange guidelines were issued in April 2024 and became effective on May 1, 2024. Mandatory reporting entities prepared sustainability reports for the 2025 reporting year, with publication due by April 30, 2026. Further preparation guidance was revised by SZSE in January 2026.',

        assuranceRequirements:
          'The exchange guidelines do not create a universal mandatory third-party assurance requirement for every sustainability report. Applicable assurance requirements must be checked against individual exchange rules and other relevant regulations.',

        regulator:
          'China Securities Regulatory Commission and the respective stock exchanges',

        sources: [
          {
            title:
              'Shanghai Stock Exchange Self-Regulatory Guideline No. 14 — Sustainability Report (Trial)',

            issuer: 'Shanghai Stock Exchange',

            documentType: 'Stock exchange regulatory guideline',

            publicationDate: '2024-04-12',

            url:
              'https://www.sse.com.cn/lawandrules/sselawsrules2025/stocks/mainipo/c/c_20250516_10779150.shtml',

            supports:
              'Mandatory reporting for SSE 180, STAR 50 and specified dual-listed companies, together with voluntary reporting provisions.'
          },
          {
            title:
              'SZSE Issues Guidelines for Sustainability Reporting',

            issuer: 'Shenzhen Stock Exchange',

            documentType: 'Stock exchange regulatory guideline announcement',

            publicationDate: '2024-04-19',

            url:
              'https://www.szse.cn/English/about/news/szse/t20240527_607372.html',

            supports:
              'Introduction and implementation of the Shenzhen Stock Exchange sustainability reporting guidelines.'
          },
          {
            title:
              'SZSE Revised Guidance for Preparation of Sustainability Report',

            issuer: 'Shenzhen Stock Exchange',

            documentType: 'Revised regulatory guidance',

            publicationDate: '2026-01-30',

            url:
              'https://www.szse.cn/English/about/news/szse/t20260130_618860.html',

            supports:
              'Updated 2026 guidance for preparation of sustainability reports by SZSE-listed companies.'
          },
          {
            title:
              'Sustainability Reporting Guidance No. 11 — Trial',

            issuer: 'Beijing Stock Exchange',

            documentType: 'Stock exchange regulatory guideline',

            publicationDate: '2025-04-25',

            url:
              'https://www.bse.cn/cxjg_list/200025662.html',

            supports:
              'Beijing Stock Exchange sustainability reporting framework. Specific applicability and mandatory categories require separate review.'
          }
        ],

        evidenceStatus:
          'Verified — official exchange rules; exchange-specific applicability review pending'
      },

      {
        id: 'CHN-ENV-DISCLOSURE',

        name:
          'Measures for the Administration of Legal Disclosure of Enterprise Environmental Information',

        category: 'Mandatory environmental information disclosure',

        status:
          'Mandatory — specified enterprises',

        legalBasis:
          'Ministry of Ecology and Environment Order No. 24, issued in 2021 and amended on September 20, 2026.',

        entitiesCovered:
          'Specified enterprises including key pollutant-discharging entities, enterprises subject to mandatory cleaner production audits, and qualifying listed companies and bond-issuing enterprises under the applicable provisions.',

        requirements: [
          'Disclosure of basic enterprise and environmental management information.',
          'Disclosure of pollutant generation, treatment and discharge information.',
          'Disclosure of hazardous waste generation, storage, transfer and disposal information.',
          'Disclosure of applicable carbon emissions information.',
          'Disclosure of environmental administrative penalties and other relevant environmental violations.',
          'Preparation of annual and temporary environmental information disclosure reports.',
          'Maintenance of supporting records and environmental information management systems.'
        ],

        effectiveDate: '2022-02-08',

        implementationTimeline:
          'The measures were issued in December 2021 and implemented from February 8, 2022. The current consolidated text incorporates amendments adopted on September 20, 2026. Annual environmental information for the preceding calendar year must be disclosed by March 15.',

        assuranceRequirements:
          'The measures require truthful, accurate, complete and timely disclosure and supporting records. They do not establish a universal independent third-party assurance requirement for all covered enterprises.',

        regulator:
          'Ministry of Ecology and Environment and local ecological and environmental authorities',

        sources: [
          {
            title:
              'Measures for the Administration of Legal Disclosure of Enterprise Environmental Information',

            issuer: 'Ministry of Ecology and Environment of the People’s Republic of China',

            documentType: 'Ministerial regulation',

            publicationDate: '2021-12-11',

            url:
              'https://www.mee.gov.cn/gzk/gz/202112/t20211210_963770.shtml',

            supports:
              'Covered enterprises, environmental disclosure obligations, reporting requirements and the current amended regulatory text.'
          },
          {
            title:
              'Guidelines for the Format of Legal Disclosure of Enterprise Environmental Information',

            issuer: 'Ministry of Ecology and Environment of the People’s Republic of China',

            documentType: 'Official reporting guidance',

            publicationDate: '2022-01-04',

            url:
              'https://www.mee.gov.cn/xxgk2018/xxgk/xxgk05/202201/t20220110_966488.html',

            supports:
              'Required environmental reporting content, including pollutant emissions and carbon emissions for applicable entities.'
          }
        ],

        evidenceStatus:
          'Verified — official MEE regulation and reporting guidance'
      }
    ],

    evidence: {
      sources: [
        {
          title: 'Ministry of Finance',

          issuer: 'People’s Republic of China',

          documentType: 'Official government portal',

          publicationDate: null,

          url: 'https://www.mof.gov.cn/',

          supports:
            'National corporate sustainability disclosure standards and related financial reporting policy.'
        },
        {
          title: 'Ministry of Ecology and Environment',

          issuer: 'People’s Republic of China',

          documentType: 'Official government portal',

          publicationDate: null,

          url: 'https://www.mee.gov.cn/',

          supports:
            'Environmental information disclosure, emissions reporting and environmental regulatory requirements.'
        },
        {
          title: 'Shanghai Stock Exchange',

          issuer: 'People’s Republic of China',

          documentType: 'Official exchange portal',

          publicationDate: null,

          url: 'https://www.sse.com.cn/',

          supports:
            'Sustainability reporting rules for Shanghai-listed companies.'
        }
      ],

      limitations: [
        'China’s national Basic Sustainability Disclosure Standard and Climate Disclosure Standard are trial standards and remain voluntary until formal implementation scope and requirements are prescribed.',

        'Stock-exchange sustainability reporting requirements differ across the Shanghai, Shenzhen and Beijing exchanges. Applicability must be assessed against each exchange’s current rules.',

        'The mandatory exchange reporting categories are based on specified index constituents and dual-listed entities. Other listed companies may disclose voluntarily under the applicable guidelines.',

        'Environmental information disclosure requirements apply to specified enterprises and must not be interpreted as a universal corporate ESG reporting obligation.',

        'The environmental information disclosure measures were amended in September 2026. The current consolidated version should be used rather than relying exclusively on the original 2021 text.',

        'China’s national standards and exchange rules are evolving. Subsequent implementation notices and technical standards may change reporting requirements.',

        'This profile covers selected corporate sustainability and environmental disclosure requirements and is not an exhaustive inventory of Chinese environmental legislation.',

        'This profile is a research resource and not legal or compliance advice.'
      ]
    },

    verification: {
      dataStatus:
        'Initial official-source verification completed — exchange-specific applicability and detailed national implementation requirements pending',

      lastReviewed: '2026-11-08',

      reviewedBy: 'The Atlas Research',

      nextReviewDate: null
    }
  
  },

  JPN: {
    identity: {
      code: 'JPN',
      name: 'Japan',
      region: 'East Asia',
      jurisdictionType: 'National'
    },

    overview: {
      summary:
        'Japan is transitioning towards a more comprehensive sustainability disclosure framework. The system combines statutory sustainability disclosures under the Financial Instruments and Exchange Act, phased adoption of SSBJ Standards for large Prime Market companies, Tokyo Stock Exchange governance requirements and mandatory greenhouse gas reporting for specified business operators.',

      regulatoryApproach:
        'A combination of statutory securities disclosure, phased sustainability standards, stock-exchange governance requirements and mandatory emissions reporting.',

      lastUpdated: '2026-11-08'
    },

    authorities: [
      {
        name: 'Financial Services Agency (FSA)',

        role:
          'Regulates financial markets and administers corporate securities disclosure requirements, including sustainability-related disclosures and the phased introduction of SSBJ Standards.',

        officialWebsite: 'https://www.fsa.go.jp/en/'
      },
      {
        name: 'Sustainability Standards Board of Japan (SSBJ)',

        role:
          'Develops Japanese sustainability disclosure standards aligned with international sustainability reporting developments.',

        officialWebsite: 'https://www.ssb-j.jp/en/'
      },
      {
        name: 'Japan Exchange Group / Tokyo Stock Exchange (TSE)',

        role:
          'Establishes listing rules and the Corporate Governance Code, including sustainability-related governance and disclosure expectations.',

        officialWebsite: 'https://www.jpx.co.jp/english/'
      },
      {
        name: 'Ministry of the Environment (MOE)',

        role:
          'Oversees climate policy and greenhouse gas reporting under the Act on Promotion of Global Warming Countermeasures.',

        officialWebsite: 'https://www.env.go.jp/en/'
      },
      {
        name: 'Ministry of Economy, Trade and Industry (METI)',

        role:
          'Supports corporate sustainability policy, energy and emissions reporting and industrial decarbonisation initiatives.',

        officialWebsite: 'https://www.meti.go.jp/english/'
      }
    ],

    frameworks: [
      {
        id: 'JPN-SSBJ',

        name: 'Sustainability Standards Board of Japan (SSBJ) Standards',

        category: 'Corporate sustainability and climate disclosure standards',

        status: 'Mandatory — phased adoption for qualifying Prime Market companies',

        legalBasis:
          'SSBJ Sustainability Disclosure Standards issued on March 5, 2025, amended on March 13, 2026, and relevant amendments to the Financial Instruments and Exchange Act disclosure framework.',

        entitiesCovered:
          'Prime Market-listed companies meeting the applicable market capitalisation thresholds under the FSA implementation roadmap.',

        requirements: [
          'General sustainability-related disclosure under the SSBJ General Standard.',
          'Climate-related disclosure under the SSBJ Climate Standard.',
          'Disclosure of governance arrangements.',
          'Disclosure of sustainability-related strategy and risks.',
          'Disclosure of metrics and targets.',
          'Consideration of sustainability-related risks and opportunities affecting enterprise prospects.',
          'Climate-related emissions and transition information in accordance with the applicable standards.'
        ],

        effectiveDate: '2027-03-31',

        implementationTimeline:
          'Market capitalisation of ¥3 trillion or more: FY ending March 2027. ¥1 trillion to below ¥3 trillion: FY ending March 2028. ¥500 billion to below ¥1 trillion: FY ending March 2029. Application to smaller Prime Market companies remains subject to further consideration.',

        assuranceRequirements:
          'Mandatory assurance is being introduced through a separate regulatory roadmap. The planned timing is from the year following the commencement of mandatory SSBJ reporting for the applicable company category. Detailed scope and operative requirements require separate verification.',

        regulator:
          'Financial Services Agency and Sustainability Standards Board of Japan',

        sources: [
          {
            title: 'SSBJ Standards',

            issuer: 'Sustainability Standards Board of Japan',

            documentType: 'Official sustainability disclosure standards',

            publicationDate: '2025-03-05',

            url:
              'https://www.ssb-j.jp/en/ssbj_standards.html',

            supports:
              'Publication of the Japanese sustainability disclosure standards and subsequent amendments.'
          },
          {
            title:
              'Roadmap on Sustainability Disclosure and Assurance',

            issuer: 'Financial Services Agency of Japan',

            documentType: 'Regulatory implementation roadmap',

            publicationDate: '2025-07-17',

            url:
              'https://www.fsa.go.jp/en/news/2025/20251106/02.pdf',

            supports:
              'Phased SSBJ application schedule based on market capitalisation and planned assurance introduction.'
          },
          {
            title:
              'Publication of the Report of the Working Group on Disclosure and Assurance of Sustainability-related Financial Information',

            issuer: 'Financial Services Agency of Japan',

            documentType: 'Regulatory policy report',

            publicationDate: '2026-04-09',

            url:
              'https://www.fsa.go.jp/en/news/2026/20260409.html',

            supports:
              'Regulatory developments and policy direction for mandatory sustainability disclosure and assurance.'
          }
        ],

        evidenceStatus:
          'Verified — official SSBJ and FSA publications'
      },

      {
        id: 'JPN-FIEA',

        name: 'Financial Instruments and Exchange Act (FIEA) — Sustainability Disclosures',

        category: 'Statutory corporate sustainability disclosure',

        status: 'Mandatory — specified securities reporting entities',

        legalBasis:
          'Financial Instruments and Exchange Act and Cabinet Office Ordinance on Disclosure of Corporate Affairs, including sustainability disclosure amendments.',

        entitiesCovered:
          'Companies required to submit annual securities reports under the Japanese securities disclosure framework.',

        requirements: [
          'Disclosure of material sustainability-related information in annual securities reports.',
          'Description of governance and risk management relating to sustainability.',
          'Disclosure of sustainability strategy and metrics where material.',
          'Disclosure of human capital and diversity-related information under applicable requirements.',
          'Application of materiality when determining relevant sustainability disclosures.'
        ],

        effectiveDate: '2023-03-31',

        implementationTimeline:
          'Mandatory sustainability-related information disclosure began for annual securities reports for financial years ending on or after March 31, 2023. More detailed SSBJ requirements are being introduced through the phased implementation schedule.',

        assuranceRequirements:
          'The general sustainability disclosure requirement does not itself impose a universal third-party assurance obligation on all reporting companies. Additional assurance requirements are being introduced through the separate SSBJ roadmap.',

        regulator: 'Financial Services Agency of Japan',

        sources: [
          {
            title:
              'FAQ on Financial Instruments and Exchange Act',

            issuer: 'Financial Services Agency of Japan',

            documentType: 'Official regulatory guidance',

            publicationDate: null,

            url:
              'https://www.fsa.go.jp/en/laws_regulations/faq_on_fiea/section03.html',

            supports:
              'The statutory securities reporting framework and obligations applicable to reporting companies.'
          },
          {
            title:
              'Japanese Roadmap for Sustainability Disclosures and Assurance',

            issuer: 'Financial Services Agency of Japan',

            documentType: 'Regulatory roadmap',

            publicationDate: '2026-01-08',

            url:
              'https://www.fsa.go.jp/en/news/2025/20251106/02.pdf',

            supports:
              'Development of mandatory sustainability disclosure and assurance requirements.'
          }
        ],

        evidenceStatus:
          'Verified — official FSA regulatory materials'
      },

      {
        id: 'JPN-TSE-CGC',

        name: 'Tokyo Stock Exchange Corporate Governance Code',

        category: 'Corporate sustainability governance and disclosure',

        status: 'Listing-based comply-or-explain requirements',

        legalBasis:
          'Tokyo Stock Exchange Corporate Governance Code, July 2026 Revision, incorporated into relevant stock exchange listing rules.',

        entitiesCovered:
          'Companies listed on the Prime, Standard and Growth Markets, subject to the applicable principles and explanation requirements.',

        requirements: [
          'Board oversight of sustainability-related issues.',
          'Consideration of sustainability in corporate strategy and long-term value creation.',
          'Disclosure of sustainability-related initiatives and policies.',
          'Appropriate engagement with stakeholders.',
          'Disclosure of diversity-related policies and objectives under relevant principles.',
          'Explanation where applicable Corporate Governance Code principles are not followed.'
        ],

        effectiveDate: '2026-07-21',

        implementationTimeline:
          'The revised Corporate Governance Code was published and its related listing rule revisions took effect on July 21, 2026.',

        assuranceRequirements:
          'The Code does not create a universal mandatory third-party assurance requirement for sustainability disclosures.',

        regulator:
          'Tokyo Stock Exchange and Financial Services Agency',

        sources: [
          {
            title:
              'TSE Corporate Governance Code (July 2026 Revision) Published',

            issuer: 'Japan Exchange Group / Tokyo Stock Exchange',

            documentType: 'Revised listing governance code',

            publicationDate: '2026-07-21',

            url:
              'https://www.jpx.co.jp/english/corporate/news/news-releases/1020/20260721-01.html',

            supports:
              'Publication and effective date of the July 2026 Corporate Governance Code revision.'
          },
          {
            title:
              'Finalization of the Corporate Governance Code (2026 Revision)',

            issuer: 'Financial Services Agency of Japan',

            documentType: 'Regulatory announcement',

            publicationDate: '2026-07-21',

            url:
              'https://www.fsa.go.jp/en/news/2026/20260721-2.html',

            supports:
              'Finalization of the revised Corporate Governance Code and its supporting policy materials.'
          },
          {
            title:
              'Corporate Governance Code',

            issuer: 'Japan Exchange Group',

            documentType: 'Official listing governance framework',

            publicationDate: '2026-07-21',

            url:
              'https://www.jpx.co.jp/english/equities/listing/cg/index.html',

            supports:
              'Application of the Code and comply-or-explain requirements for listed companies.'
          }
        ],

        evidenceStatus:
          'Verified — official TSE and FSA publications'
      },

      {
        id: 'JPN-GHG-SHK',

        name: 'Greenhouse Gas Reporting System (SHK System)',

        category: 'Mandatory greenhouse gas emissions reporting',

        status: 'Mandatory — specified business operators',

        legalBasis:
          'Act on Promotion of Global Warming Countermeasures and associated implementing regulations.',

        entitiesCovered:
          'Specified business operators meeting the statutory energy consumption or greenhouse gas emissions thresholds. These include qualifying operators consuming at least 1,500 kilolitres of crude-oil equivalent energy annually and qualifying emitters under the prescribed emissions criteria.',

        requirements: [
          'Calculation and annual reporting of applicable greenhouse gas emissions.',
          'Reporting of prescribed direct and energy-related emissions.',
          'Use of applicable government measurement and calculation methodologies.',
          'Submission of reports to the relevant government authorities.',
          'Aggregation and publication of reported information by the responsible ministries.',
          'Preparation and publication of emissions reduction plans and implementation information as an effort obligation under applicable provisions.'
        ],

        effectiveDate: '1999-04-01',

        implementationTimeline:
          'The Act was enacted in 1998 and became operational in 1999. Reporting requirements have subsequently been revised and expanded. Specified business operators must report annually under the applicable statutory timetable.',

        assuranceRequirements:
          'The SHK reporting system establishes calculation, monitoring and reporting obligations. It does not create a universal independent third-party assurance requirement for every reporting business operator.',

        regulator:
          'Ministry of the Environment and Ministry of Economy, Trade and Industry',

        sources: [
          {
            title:
              'Act on Promotion of Global Warming Countermeasures — Official legislation and policy information',

            issuer: 'Ministry of the Environment of Japan',

            documentType: 'National legislation and policy framework',

            publicationDate: null,

            url:
              'https://www.env.go.jp/earth/ondanka/ghg-mrv/overview.html',

            supports:
              'The national legal basis for greenhouse gas reporting and climate countermeasures.'
          },
          {
            title:
              'Practical Sustainability Disclosure Standard No. 1 — Use of GHG Emissions Measured under the Japanese GHG Reporting System',

            issuer: 'Sustainability Standards Board of Japan',

            documentType: 'Practical disclosure standard',

            publicationDate: '2026-06-11',

            url:
              'https://www.ssb-j.jp/en/ssbj_standards/2026-0611.html',

            supports:
              'The relationship between SHK emissions reporting and compliance with the SSBJ Climate Standard.'
          }
        ],

        evidenceStatus:
          'Verified — official SSBJ and government materials; detailed statutory threshold review pending'
      }
    ],

    evidence: {
      sources: [
        {
          title: 'Financial Services Agency of Japan',

          issuer: 'Government of Japan',

          documentType: 'Official regulatory portal',

          publicationDate: null,

          url: 'https://www.fsa.go.jp/en/',

          supports:
            'Securities disclosure, sustainability reporting and assurance regulation.'
        },
        {
          title: 'Sustainability Standards Board of Japan',

          issuer: 'Financial Accounting Standards Foundation',

          documentType: 'Official standards portal',

          publicationDate: null,

          url: 'https://www.ssb-j.jp/en/',

          supports:
            'Japanese sustainability disclosure standards and technical guidance.'
        },
        {
          title: 'Japan Exchange Group',

          issuer: 'Japan Exchange Group',

          documentType: 'Official exchange portal',

          publicationDate: null,

          url: 'https://www.jpx.co.jp/english/',

          supports:
            'Listing requirements and corporate governance rules.'
        }
      ],

      limitations: [
        'SSBJ Standards apply through a phased regulatory implementation schedule and should not be treated as universally mandatory for all Japanese companies.',

        'The market capitalisation thresholds in the SSBJ roadmap apply to specified Prime Market-listed companies. Smaller companies may be subject to future implementation decisions.',

        'The FIEA sustainability disclosure requirement and the more detailed SSBJ standards are distinct regulatory layers.',

        'The Tokyo Stock Exchange Corporate Governance Code operates through comply-or-explain requirements and should not be treated as identical to mandatory statutory disclosure legislation.',

        'The SHK greenhouse gas reporting system applies to specified business operators meeting statutory thresholds. It is not a universal corporate ESG reporting requirement.',

        'The SSBJ Standards were amended in March 2026. Their current consolidated text should be consulted when undertaking company-level assessments.',

        'This profile covers selected corporate sustainability and climate disclosure requirements and is not an exhaustive inventory of Japanese environmental regulation.',

        'This profile is a research resource and not legal or compliance advice.'
      ]
    },

    verification: {
      dataStatus:
        'Initial official-source verification completed — detailed statutory thresholds, assurance implementation and entity-level applicability review pending',

      lastReviewed: '2026-11-08',

      reviewedBy: 'The Atlas Research',

      nextReviewDate: null
    }
 
  },

  SGP: {
    identity: {
      code: 'SGP',
      name: 'Singapore',
      region: 'Southeast Asia',
      jurisdictionType: 'National'
    },

    overview: {
      summary:
        'Singapore has developed a phased climate disclosure regime combining Singapore Exchange listing requirements, ISSB-aligned reporting expectations, national sustainability disclosure standards under development, and mandatory greenhouse gas measurement and reporting under the Carbon Pricing Act. The regime distinguishes listed companies, large non-listed companies and regulated industrial facilities.',

      regulatoryApproach:
        'A phased, climate-first approach integrating stock-exchange disclosure rules, national sustainability reporting standards, corporate reporting oversight and facility-level greenhouse gas measurement and verification.',

      lastUpdated: '2026-11-08'
    },

    authorities: [
      {
        name: 'Accounting and Corporate Regulatory Authority (ACRA)',
        role:
          'Oversees corporate reporting and the national sustainability reporting roadmap, including sustainability disclosure and assurance requirements.',
        officialWebsite: 'https://www.acra.gov.sg/'
      },
      {
        name: 'Singapore Exchange Regulation (SGX RegCo)',
        role:
          'Administers listing requirements and climate-related sustainability reporting obligations for SGX-listed issuers.',
        officialWebsite: 'https://www.sgx.com/regulation'
      },
      {
        name: 'Monetary Authority of Singapore (MAS)',
        role:
          'Develops sustainable finance policy and regulatory approaches for sustainability-related disclosures in the financial sector.',
        officialWebsite: 'https://www.mas.gov.sg/'
      },
      {
        name: 'National Environment Agency (NEA)',
        role:
          'Administers carbon tax measurement, reporting and verification requirements and the associated emissions reporting framework.',
        officialWebsite: 'https://www.nea.gov.sg/'
      },
      {
        name: 'Ministry of Sustainability and the Environment (MSE)',
        role:
          'Coordinates national sustainability and environmental policy, including climate action.',
        officialWebsite: 'https://www.mse.gov.sg/'
      }
    ],

    frameworks: [
      {
        id: 'SGP-SGX-CRD',

        name: 'SGX Sustainability Reporting and Climate-related Disclosure Requirements',

        category: 'Listed company climate disclosure',

        status: 'Mandatory — phased implementation',

        legalBasis:
          'SGX Mainboard and Catalist Listing Rules, including Rule 711B, and Practice Note 7.6 Sustainability Reporting Guide.',

        entitiesCovered:
          'Companies listed on the Singapore Exchange, with the scope and timing of climate-related disclosure requirements differentiated by market capitalisation and Straits Times Index membership.',

        requirements: [
          'Annual sustainability reporting by listed issuers.',
          'Scope 1 and Scope 2 greenhouse gas emissions disclosure for all listed issuers from FY2025.',
          'Other ISSB-based climate-related disclosures for Straits Times Index constituents from FY2025.',
          'Scope 3 emissions reporting for Straits Times Index constituents from FY2026.',
          'Other ISSB-based climate-related disclosures for non-STI issuers with market capitalisation of at least S$1 billion from FY2028.',
          'Other ISSB-based climate-related disclosures for remaining non-STI issuers from FY2030.',
          'Climate-related disclosures addressing governance, strategy, risk management, and metrics and targets.'
        ],

        effectiveDate: '2025-01-01',

        implementationTimeline:
          'FY2025: Scope 1 and 2 emissions for all listed issuers; other ISSB-based climate disclosures for STI constituents. FY2026: Scope 3 emissions for STI constituents. FY2028: Other ISSB-based climate disclosures for non-STI issuers with market capitalisation of at least S$1 billion. FY2030: Other ISSB-based climate disclosures for remaining non-STI issuers. Scope 3 reporting for other non-STI issuers remains voluntary until further notice.',

        assuranceRequirements:
          'External limited assurance of Scope 1 and 2 emissions is scheduled from FY2029 for listed companies. Assurance providers must meet applicable registration or accreditation requirements.',

        regulator: 'Singapore Exchange Regulation and ACRA',

        sources: [
          {
            title: 'Sustainability Reporting and Assurance Requirements',
            issuer: 'Accounting and Corporate Regulatory Authority',
            documentType: 'Official regulatory implementation roadmap',
            publicationDate: '2026-07-27',
            url: 'https://www.acra.gov.sg/regulations/sustainability-reporting/requirements-timeline/',
            supports:
              'Reporting categories, market capitalisation thresholds, implementation dates and assurance requirements.'
          },
          {
            title: 'Practice Note 7.6 — Sustainability Reporting Guide',
            issuer: 'Singapore Exchange Regulation',
            documentType: 'Official listing guidance',
            publicationDate: null,
            url: 'https://rulebook.sgx.com/node/6532/revisions/46833/view',
            supports:
              'Climate disclosure obligations under the SGX listing framework and the phased application of IFRS S2 requirements.'
          },
          {
            title: 'Extended Timelines for Most Climate Reporting Requirements to Support Companies',
            issuer: 'ACRA and Singapore Exchange Regulation',
            documentType: 'Official regulatory announcement',
            publicationDate: '2025-08-25',
            url: 'https://www.acra.gov.sg/news-events/news-announcements/887/',
            supports:
              'Revised implementation timetable for listed and large non-listed companies.'
          }
        ],

        evidenceStatus: 'Verified — official ACRA and SGX materials'
      },

      {
        id: 'SGP-SDS',

        name: 'Singapore Sustainability Disclosure Standards (Singapore SDS)',

        category: 'National sustainability and climate disclosure standards',

        status: 'Draft standards — public consultation completed; final requirements to be confirmed',

        legalBasis:
          'National sustainability disclosure standards development process led by ACRA’s Interim Sustainability Standards Committee, based on the IFRS Sustainability Disclosure Standards.',

        entitiesCovered:
          'Intended to support Singapore companies subject to the national sustainability reporting roadmap. Final applicability depends on the adopted standards and implementing requirements.',

        requirements: [
          'Draft standards address disclosure of climate-related risks and opportunities.',
          'Alignment with the IFRS Sustainability Disclosure Standards.',
          'Climate disclosure covering governance, strategy, risk management, and metrics and targets.',
          'Development of a consistent national reporting framework.',
          'Final requirements and their relationship with existing SGX obligations remain subject to official adoption and implementation.'
        ],

        effectiveDate: null,

        implementationTimeline:
          'ACRA’s Interim Sustainability Standards Committee launched a public consultation on draft Singapore Sustainability Disclosure Standards on 27 July 2026. The consultation period ran until 25 October 2026. Final publication and commencement dates require confirmation from subsequent official announcements.',

        assuranceRequirements:
          'Do not infer a separate assurance obligation from the draft standards. Applicable assurance requirements are set out in the national reporting roadmap and relevant implementing rules.',

        regulator: 'ACRA and its Interim Sustainability Standards Committee',

        sources: [
          {
            title: 'Public Consultation on Singapore’s Sustainability Disclosure Standards',
            issuer: 'Accounting and Corporate Regulatory Authority',
            documentType: 'Public consultation',
            publicationDate: '2026-07-27',
            url: 'https://www.acra.gov.sg/public-consultations/public-consultation-on-singapore-s-sustainability-disclosure-standards/',
            supports:
              'Development and consultation of the draft Singapore Sustainability Disclosure Standards.'
          },
          {
            title: 'ACRA Launches Public Consultation on Sustainability Disclosure Standards',
            issuer: 'Accounting and Corporate Regulatory Authority',
            documentType: 'Official announcement',
            publicationDate: '2026-07-27',
            url: 'https://www.acra.gov.sg/news-events/news-announcements/acra-launches-public-consultation-on-sustainability-disclosure-standards/',
            supports:
              'Consultation background, draft standards and proposed alignment with international standards.'
          }
        ],

        evidenceStatus:
          'Verified — draft standards and consultation announcement; final adoption and effective dates pending confirmation'
      },

      {
        id: 'SGP-CPA',

        name: 'Carbon Pricing Act — Greenhouse Gas Measurement and Reporting',

        category: 'Mandatory facility-level greenhouse gas reporting and verification',

        status: 'Mandatory — specified reportable and taxable facilities',

        legalBasis:
          'Carbon Pricing Act 2018 and Carbon Pricing (Measurement, Reporting and Verification) Regulations 2018, including subsequent amendments.',

        entitiesCovered:
          'Reportable industrial facilities generally emitting at least 2,000 tonnes of CO2 equivalent annually. Taxable facilities are industrial facilities emitting at least 25,000 tonnes of CO2 equivalent annually.',

        requirements: [
          'Monitoring and measurement of greenhouse gas emissions at reportable facilities.',
          'Preparation and submission of annual emissions reports.',
          'Appointment of a greenhouse gas manager for each reportable facility.',
          'Appointment of a designated representative.',
          'Submission of emissions reports to NEA by 30 June following the end of the reporting period.',
          'Independent third-party verification of emissions reports for taxable facilities.',
          'Use of NEA-accredited verification providers where verification is required.',
          'Payment of carbon tax by taxable facilities at the applicable statutory rate.'
        ],

        effectiveDate: '2019-01-01',

        implementationTimeline:
          'The Carbon Pricing Act and its carbon tax framework commenced on 1 January 2019. Legislative amendments and related regulatory changes took effect on 1 January 2024. Reportable facilities submit annual emissions reports. Taxable facilities are subject to the applicable carbon tax and third-party verification requirements.',

        assuranceRequirements:
          'Independent third-party verification is mandatory for taxable facilities. The requirement should not be generalised to every reportable facility.',

        regulator: 'National Environment Agency',

        sources: [
          {
            title: 'Measurement and Reporting Requirements for Greenhouse Gas Emissions',
            issuer: 'National Environment Agency',
            documentType: 'Official reporting requirements',
            publicationDate: null,
            url: 'https://www.nea.gov.sg/our-services/climate-change-energy-efficiency/climate-change/carbon-tax/measurement-and-reporting-requirements-for-greenhouse-gas-emissions',
            supports:
              'Reportable facility requirements, reporting thresholds, reporting deadlines and appointment of responsible personnel.'
          },
          {
            title: 'Verification and Accreditation Requirements',
            issuer: 'National Environment Agency',
            documentType: 'Official verification guidance',
            publicationDate: null,
            url: 'https://www.nea.gov.sg/our-services/climate-change-energy-efficiency/climate-change/carbon-tax/verification-and-accreditation-requirements',
            supports:
              'Third-party verification obligations for taxable facilities and verifier accreditation.'
          },
          {
            title: 'Carbon Tax',
            issuer: 'National Environment Agency',
            documentType: 'Official carbon pricing policy information',
            publicationDate: null,
            url: 'https://www.nea.gov.sg/our-services/climate-change-energy-efficiency/climate-change/carbon-tax',
            supports:
              'Carbon Pricing Act, carbon tax coverage, emissions thresholds and legislative amendments.'
          }
        ],

        evidenceStatus: 'Verified — official NEA materials'
      }
    ],

    evidence: {
      sources: [
        {
          title: 'Sustainability Reporting and Assurance Requirements',
          issuer: 'ACRA',
          documentType: 'Official regulatory roadmap',
          publicationDate: '2026-07-27',
          url: 'https://www.acra.gov.sg/regulations/sustainability-reporting/requirements-timeline/',
          supports:
            'National corporate sustainability reporting and assurance roadmap.'
        },
        {
          title: 'Singapore Exchange Rulebook',
          issuer: 'Singapore Exchange',
          documentType: 'Official listing rules',
          publicationDate: null,
          url: 'https://rulebook.sgx.com/',
          supports:
            'Listing obligations and sustainability reporting requirements.'
        },
        {
          title: 'Carbon Tax',
          issuer: 'National Environment Agency',
          documentType: 'Official government policy portal',
          publicationDate: null,
          url: 'https://www.nea.gov.sg/our-services/climate-change-energy-efficiency/climate-change/carbon-tax',
          supports:
            'Carbon pricing and facility-level emissions measurement and reporting.'
        }
      ],

      limitations: [
        'The SGX climate disclosure roadmap is phased. Requirements differ according to STI membership, market capitalisation and financial year.',
        'The Singapore Sustainability Disclosure Standards consulted on in July 2026 were draft standards. Their consultation status must not be confused with final adoption.',
        'The SGX reporting regime and the national Singapore SDS development process are related but distinct regulatory layers.',
        'Large non-listed companies are subject to the national reporting roadmap only when they meet both the annual revenue threshold of S$1 billion and total assets threshold of S$500 million, subject to applicable exemptions.',
        'Scope 3 reporting remains voluntary for specified non-STI issuers and large non-listed companies until further notice.',
        'Carbon Pricing Act reporting operates at the facility level, not as a universal corporate sustainability reporting obligation.',
        'The 2,000 tCO2e reportable facility threshold and 25,000 tCO2e taxable facility threshold serve different regulatory purposes.',
        'Independent verification under the Carbon Pricing Act applies to taxable facilities; it should not be described as a universal requirement for all reportable facilities.',
        'This profile covers selected corporate climate disclosure and emissions reporting requirements, not the entirety of Singapore environmental legislation.',
        'This profile is a research resource and not legal or compliance advice.'
      ]
    },

    verification: {
      dataStatus:
        'Official-source verification completed — final Singapore SDS adoption and subsequent implementation announcements require monitoring',

      lastReviewed: '2026-11-08',

      reviewedBy: 'The Atlas Research',

      nextReviewDate: null
    }
  },

  AUS: {
    identity: {
      code: 'AUS',
      name: 'Australia',
      region: 'Oceania',
      jurisdictionType: 'National'
    },

    overview: {
      summary:
        'Australia has introduced mandatory climate-related financial disclosures through amendments to the Corporations Act 2001. The reporting framework uses Australian Sustainability Reporting Standards developed by the Australian Accounting Standards Board. Alongside corporate disclosure, Australia operates the National Greenhouse and Energy Reporting Scheme and the Safeguard Mechanism for large industrial emitters.',

      regulatoryApproach:
        'A combination of mandatory corporate climate disclosure, statutory emissions and energy reporting, and declining emissions baselines for large industrial facilities.',

      lastUpdated: '2026-11-08'
    },

    authorities: [
      {
        name: 'Australian Accounting Standards Board (AASB)',
        role:
          'Develops Australian Sustainability Reporting Standards, including AASB S1 and AASB S2.',
        officialWebsite: 'https://www.aasb.gov.au/'
      },
      {
        name: 'Australian Securities and Investments Commission (ASIC)',
        role:
          'Administers corporate climate-related financial reporting requirements and provides regulatory guidance to reporting entities.',
        officialWebsite: 'https://asic.gov.au/'
      },
      {
        name: 'Department of the Treasury',
        role:
          'Develops sustainable finance policy and the legislative framework for mandatory climate-related financial reporting.',
        officialWebsite: 'https://treasury.gov.au/'
      },
      {
        name: 'Clean Energy Regulator (CER)',
        role:
          'Administers the National Greenhouse and Energy Reporting Scheme and the Safeguard Mechanism.',
        officialWebsite: 'https://cer.gov.au/'
      },
      {
        name: 'Department of Climate Change, Energy, the Environment and Water (DCCEEW)',
        role:
          'Develops national climate and emissions reduction policy, including the Safeguard Mechanism.',
        officialWebsite: 'https://www.dcceew.gov.au/'
      }
    ],

    frameworks: [
      {
        id: 'AUS-ASRS',

        name: 'Australian Sustainability Reporting Standards (AASB S1 and AASB S2)',

        category: 'Corporate sustainability and climate-related financial disclosure',

        status: 'Mandatory — phased application of AASB S2; AASB S1 voluntary',

        legalBasis:
          'Corporations Act 2001, including amendments introduced through the Treasury Laws Amendment (Financial Market Infrastructure and Other Measures) Act 2024, and the Australian Sustainability Reporting Standards.',

        entitiesCovered:
          'Entities subject to the Corporations Act financial reporting framework that meet the applicable size, asset or NGER-related criteria. Application is phased across three reporting groups.',

        requirements: [
          'Disclosure of climate-related risks and opportunities.',
          'Governance arrangements for overseeing climate-related risks and opportunities.',
          'Disclosure of climate-related strategy and anticipated financial effects.',
          'Climate-related risk management processes.',
          'Metrics and targets, including applicable Scope 1, Scope 2 and Scope 3 emissions.',
          'Use of scenario analysis to assess climate resilience.',
          'Disclosure of transition plans where relevant.',
          'Application of AASB S2 for entities covered by mandatory reporting requirements.',
          'AASB S1 provides general sustainability-related financial disclosure requirements on a voluntary basis.'
        ],

        effectiveDate: '2025-01-01',

        implementationTimeline:
          'Group 1: first annual reporting periods beginning on or after 1 January 2025. Group 2: periods beginning on or after 1 July 2026. Group 3: periods beginning on or after 1 July 2027. Group classification depends on the applicable statutory thresholds and criteria.',

        assuranceRequirements:
          'Mandatory assurance is being phased in under the Corporations Act and applicable auditing and assurance standards. The assurance timetable and scope differ across reporting groups and disclosure requirements.',

        regulator:
          'Australian Securities and Investments Commission and Australian Accounting Standards Board',

        sources: [
          {
            title: 'Climate-related financial reporting and guidance',
            issuer: 'Australian Government Treasury',
            documentType: 'Official regulatory guidance',
            publicationDate: null,
            url: 'https://treasury.gov.au/policy-topics/banking-and-finance/sustainable-finance/climate-financial-reporting-guidance',
            supports:
              'Commencement of mandatory climate reporting and the three-group implementation schedule.'
          },
          {
            title: 'Overview of AASB S1 and AASB S2',
            issuer: 'Australian Accounting Standards Board',
            documentType: 'Official standards overview',
            publicationDate: '2025-04-01',
            url: 'https://www.aasb.gov.au/media/xpilzp2e/overviewofasrs_04-25.pdf',
            supports:
              'The Australian sustainability standards, scope of application and phased commencement.'
          },
          {
            title: 'AASB S2 Frequently Asked Questions',
            issuer: 'Australian Accounting Standards Board',
            documentType: 'Official technical guidance',
            publicationDate: null,
            url: 'https://www.aasb.gov.au/research-resources/knowledge-hub/aasb-s2-knowledge-hub/aasb-s2-frequently-asked-questions/general-faqs/',
            supports:
              'Application of AASB S2 and the distinction between standards development and statutory reporting obligations.'
          },
          {
            title: 'Regulatory Guide 280 — Sustainability Reporting',
            issuer: 'Australian Securities and Investments Commission',
            documentType: 'Regulatory guidance',
            publicationDate: '2024-09-25',
            url: 'https://asic.gov.au/regulatory-resources/find-a-document/regulatory-guides/rg-280-sustainability-reporting/',
            supports:
              'ASIC guidance on entities covered and compliance with mandatory sustainability reporting.'
          }
        ],

        evidenceStatus:
          'Verified — official Treasury, AASB and ASIC materials'
      },

      {
        id: 'AUS-NGER',

        name: 'National Greenhouse and Energy Reporting (NGER) Scheme',

        category: 'Mandatory greenhouse gas emissions and energy reporting',

        status: 'Mandatory — entities meeting statutory reporting thresholds',

        legalBasis:
          'National Greenhouse and Energy Reporting Act 2007 and associated regulations and measurement determinations.',

        entitiesCovered:
          'Corporations meeting facility-level or corporate-group reporting thresholds. Facility thresholds include 25,000 tonnes CO2-e in Scope 1 and Scope 2 emissions, or 100 terajoules of energy production or consumption. Corporate-group thresholds include 50,000 tonnes CO2-e or 200 terajoules.',

        requirements: [
          'Measurement and reporting of greenhouse gas emissions.',
          'Reporting of energy production and energy consumption.',
          'Application of prescribed emissions measurement methodologies.',
          'Registration and reporting by controlling corporations where applicable.',
          'Annual submission of greenhouse gas and energy reports.',
          'Maintenance of records supporting reported information.',
          'Reporting through the Clean Energy Regulator.'
        ],

        effectiveDate: '2008-07-01',

        implementationTimeline:
          'The NGER scheme commenced in 2008. Reporting entities submit annual reports for the preceding financial year, generally by 31 October.',

        assuranceRequirements:
          'The scheme includes statutory reporting, record-keeping and regulatory audit arrangements. It should not be interpreted as imposing a universal independent assurance obligation on every reporting corporation.',

        regulator: 'Clean Energy Regulator',

        sources: [
          {
            title: 'Assess your obligations',
            issuer: 'Clean Energy Regulator',
            documentType: 'Official reporting guidance',
            publicationDate: null,
            url: 'https://cer.gov.au/schemes/national-greenhouse-and-energy-reporting-scheme/assess-your-obligations',
            supports:
              'Facility and corporate-group reporting thresholds and NGER applicability.'
          },
          {
            title: 'National Greenhouse and Energy Reporting Scheme',
            issuer: 'Clean Energy Regulator',
            documentType: 'Official regulatory scheme information',
            publicationDate: null,
            url: 'https://cer.gov.au/schemes/national-greenhouse-and-energy-reporting-scheme',
            supports:
              'The operation and reporting obligations of the NGER Scheme.'
          }
        ],

        evidenceStatus:
          'Verified — official Clean Energy Regulator materials'
      },

      {
        id: 'AUS-SM',

        name: 'Safeguard Mechanism',

        category: 'Industrial emissions regulation and decarbonisation',

        status: 'Mandatory — large industrial facilities exceeding the emissions threshold',

        legalBasis:
          'National Greenhouse and Energy Reporting Act 2007, National Greenhouse and Energy Reporting (Safeguard Mechanism) Rule 2015 and associated amendments.',

        entitiesCovered:
          'Industrial facilities emitting more than 100,000 tonnes of covered Scope 1 greenhouse gas emissions in a year, including qualifying mining, manufacturing, oil and gas, transport and waste facilities.',

        requirements: [
          'Compliance with facility-specific emissions baselines.',
          'Monitoring and reporting of covered greenhouse gas emissions.',
          'Application of declining baseline emissions limits.',
          'Management of emissions exceeding the applicable baseline.',
          'Use of Australian Carbon Credit Units (ACCUs) or Safeguard Mechanism Credits (SMCs), subject to applicable compliance rules.',
          'Eligibility to generate Safeguard Mechanism Credits where emissions fall below the applicable baseline.',
          'Compliance reporting through the NGER framework.'
        ],

        effectiveDate: '2016-07-01',

        implementationTimeline:
          'The Safeguard Mechanism commenced in July 2016. Major reforms commenced on 1 July 2023. Standard baselines decline by 4.9% each financial year through 2029–30, subject to applicable adjustments and exceptions. The 2026–27 review is considering future scheme settings.',

        assuranceRequirements:
          'Covered facilities report emissions through the NGER framework and are subject to applicable audit and verification requirements under the legislation.',

        regulator:
          'Clean Energy Regulator and Department of Climate Change, Energy, the Environment and Water',

        sources: [
          {
            title: 'Safeguard Mechanism',
            issuer: 'Clean Energy Regulator',
            documentType: 'Official regulatory scheme information',
            publicationDate: null,
            url: 'https://cer.gov.au/schemes/safeguard-mechanism',
            supports:
              'Facility coverage, emissions baselines, compliance obligations and credit mechanisms.'
          },
          {
            title: 'Safeguard Baselines',
            issuer: 'Clean Energy Regulator',
            documentType: 'Official technical guidance',
            publicationDate: null,
            url: 'https://cer.gov.au/schemes/safeguard-mechanism/safeguard-baselines',
            supports:
              'Baseline calculation methodology and annual decline rates.'
          },
          {
            title: 'Safeguard Mechanism Overview',
            issuer: 'Department of Climate Change, Energy, the Environment and Water',
            documentType: 'Official government policy overview',
            publicationDate: '2026-06-18',
            url: 'https://www.dcceew.gov.au/climate-change/emissions-reporting/national-greenhouse-energy-reporting-scheme/safeguard-mechanism/overview',
            supports:
              'Reformed Safeguard Mechanism design and its emissions reduction purpose.'
          },
          {
            title: '2026–27 Review of the Safeguard Mechanism',
            issuer: 'Department of Climate Change, Energy, the Environment and Water',
            documentType: 'Official policy review',
            publicationDate: '2026-10-13',
            url: 'https://www.dcceew.gov.au/climate-change/emissions-reporting/national-greenhouse-energy-reporting-scheme/safeguard-mechanism/2026-67-review-of-the-safeguard-mechanism',
            supports:
              'Current review of future baseline decline rates, scheme coverage and credit arrangements.'
          }
        ],

        evidenceStatus:
          'Verified — official CER and DCCEEW materials'
      }
    ],

    evidence: {
      sources: [
        {
          title: 'Climate-related Financial Reporting and Guidance',
          issuer: 'Australian Government Treasury',
          documentType: 'Official regulatory guidance',
          publicationDate: null,
          url: 'https://treasury.gov.au/policy-topics/banking-and-finance/sustainable-finance/climate-financial-reporting-guidance',
          supports:
            'Mandatory corporate climate disclosure framework.'
        },
        {
          title: 'National Greenhouse and Energy Reporting Scheme',
          issuer: 'Clean Energy Regulator',
          documentType: 'Official regulatory portal',
          publicationDate: null,
          url: 'https://cer.gov.au/schemes/national-greenhouse-and-energy-reporting-scheme',
          supports:
            'Corporate emissions and energy reporting.'
        },
        {
          title: 'Safeguard Mechanism',
          issuer: 'Clean Energy Regulator',
          documentType: 'Official regulatory portal',
          publicationDate: null,
          url: 'https://cer.gov.au/schemes/safeguard-mechanism',
          supports:
            'Large industrial facility emissions regulation.'
        }
      ],

      limitations: [
        'AASB S1 is a voluntary general sustainability disclosure standard. Mandatory climate reporting is principally established through AASB S2 and the Corporations Act framework.',
        'The three reporting groups have different commencement dates and entity eligibility criteria.',
        'The Corporations Act determines which entities must report; the AASB develops the reporting standards.',
        'The NGER Scheme and mandatory corporate climate disclosure are separate reporting frameworks with different coverage and purposes.',
        'NGER thresholds operate at both facility and corporate-group levels. The applicable threshold must be assessed carefully.',
        'The Safeguard Mechanism applies to large industrial facilities, not all corporations or all NGER reporters.',
        'The Safeguard Mechanism is under a 2026–27 review. Future baseline settings should not be treated as final.',
        'Assurance requirements differ across the reporting groups and should be checked against the current Corporations Act and applicable assurance standards.',
        'This profile covers selected corporate climate disclosure and industrial emissions frameworks, not the entirety of Australian environmental legislation.',
        'This profile is a research resource and not legal or compliance advice.'
      ]
    },

    verification: {
      dataStatus:
        'Official-source verification completed — detailed entity eligibility, assurance phase-in and future Safeguard Mechanism settings require continued review',

      lastReviewed: '2026-11-08',

      reviewedBy: 'The Atlas Research',

      nextReviewDate: null
    }
  },

  BRA: {
    identity: {
      code: 'BRA',
      name: 'Brazil',
      region: 'South America',
      jurisdictionType: 'National'
    },

    overview: {
      summary:
        'Brazil is developing a sustainability and climate disclosure framework through the Securities and Exchange Commission (CVM), Brazilian sustainability standards and its emerging regulated carbon market. Its regulatory architecture combines corporate securities disclosure, voluntary adoption of ISSB-aligned reporting standards, voluntary corporate greenhouse gas accounting and the Brazilian Emissions Trading System (SBCE), established under Law 15,042/2024.',

      regulatoryApproach:
        'A developing framework combining securities-market disclosure regulation, Brazilian sustainability standards, voluntary corporate emissions accounting and a gradually implemented national carbon market.',

      lastUpdated: '2026-11-08'
    },

    authorities: [
      {
        name: 'Comissão de Valores Mobiliários (CVM) — Brazilian Securities and Exchange Commission',
        role:
          'Regulates Brazil’s securities markets and establishes disclosure requirements for publicly traded companies, investment funds and other regulated market participants.',
        officialWebsite: 'https://www.gov.br/cvm/pt-br'
      },
      {
        name: 'Comitê Brasileiro de Pronunciamentos de Sustentabilidade (CBPS)',
        role:
          'Develops Brazilian sustainability disclosure pronouncements aligned with international sustainability reporting standards.',
        officialWebsite: 'https://www.cfc.org.br/'
      },
      {
        name: 'Ministry of Finance',
        role:
          'Coordinates the development and implementation of the Brazilian regulated carbon market and its institutional and regulatory infrastructure.',
        officialWebsite: 'https://www.gov.br/fazenda/pt-br'
      },
      {
        name: 'Ministry of Environment and Climate Change (MMA)',
        role:
          'Coordinates national environmental and climate policy, including climate mitigation and greenhouse gas management.',
        officialWebsite: 'https://www.gov.br/mma/pt-br'
      },
      {
        name: 'Brazilian Institute of Environment and Renewable Natural Resources (IBAMA)',
        role:
          'Enforces federal environmental legislation and supports implementation of environmental and climate-related regulatory measures.',
        officialWebsite: 'https://www.gov.br/ibama/pt-br'
      },
      {
        name: 'Fundação Getulio Vargas (FGV)',
        role:
          'Supports the Brazilian GHG Protocol Programme through corporate emissions accounting methodologies, tools and capacity-building.',
        officialWebsite: 'https://portal.fgv.br/'
      }
    ],

    frameworks: [
      {
        id: 'BRA-CVM-193',

        name: 'CVM Resolution 193 and Brazilian Sustainability Disclosure Standards',

        category: 'Corporate sustainability and climate-related financial disclosure',

        status: 'Voluntary — following amendments under CVM Resolution 244/2026',

        legalBasis:
          'CVM Resolution 193/2023, as amended by Resolutions 219/2024, 227/2025 and 244/2026; CVM Resolutions 217/2024 and 218/2024; Brazilian CBPS Pronouncements 01 and 02.',

        entitiesCovered:
          'Publicly traded companies, investment funds and securitisation companies within the relevant CVM regulatory framework. The amended Resolution 193 provides a voluntary adoption framework.',

        requirements: [
          'Disclosure of material sustainability-related risks and opportunities.',
          'Governance arrangements for overseeing sustainability-related matters.',
          'Disclosure of sustainability-related strategy and risk management.',
          'Climate-related disclosures covering governance, strategy, risk management, metrics and targets.',
          'Disclosure of greenhouse gas emissions where required by the applicable reporting standard.',
          'Use of the Brazilian sustainability disclosure pronouncements aligned with IFRS S1 and IFRS S2 when adopting the relevant standards.',
          'Entities opting into the CVM 193 voluntary framework must observe its applicable continuity and disclosure conditions.'
        ],

        effectiveDate: '2024-11-01',

        implementationTimeline:
          'CVM Resolution 193 was issued in October 2023, initially allowing voluntary adoption for financial years beginning on or after 1 January 2024 and establishing a previous mandatory adoption date for 2026. CVM Resolution 244, issued on 29 May 2026, revoked the mandatory disclosure provision under Resolution 193 and restored the voluntary adoption framework. The current regulatory position must be read together with the amended resolutions.',

        assuranceRequirements:
          'Assurance requirements depend on the applicable CVM rules, the reporting framework adopted and relevant auditing and professional standards. Do not assume a universal mandatory assurance obligation for every entity using the voluntary framework.',

        regulator:
          'Comissão de Valores Mobiliários (CVM)',

        sources: [
          {
            title: 'CVM Resolution 193',
            issuer: 'Brazilian Securities and Exchange Commission',
            documentType: 'Regulatory resolution',
            publicationDate: '2023-10-20',
            url: 'https://conteudo.cvm.gov.br/legislacao/resolucoes/resol193.html',
            supports:
              'Original sustainability-related financial disclosure framework and subsequent amendments.'
          },
          {
            title: 'CVM Resolution 244 of 29 May 2026',
            issuer: 'Brazilian Securities and Exchange Commission',
            documentType: 'Amending regulatory resolution',
            publicationDate: '2026-05-29',
            url: 'https://conteudo.cvm.gov.br/legislacao/resolucoes/anexos/200/resol244.htm',
            supports:
              'Revocation of the previous mandatory disclosure provision and amendment of the voluntary adoption framework.'
          },
          {
            title: 'CVM issues Resolutions 217, 218 and 219',
            issuer: 'Brazilian Securities and Exchange Commission',
            documentType: 'Official regulatory announcement',
            publicationDate: '2024-10-29',
            url: 'https://www.gov.br/cvm/pt-br/assuntos/noticias/2024/cvm-edita-as-resolucoes-217-218-e-219',
            supports:
              'Approval of Brazilian sustainability and climate disclosure pronouncements and the original implementation arrangements.'
          },
          {
            title: 'CVM Sustainable Finance Regulation',
            issuer: 'Brazilian Securities and Exchange Commission',
            documentType: 'Official regulatory overview',
            publicationDate: '2024-10-07',
            url: 'https://www.gov.br/cvm/pt-br/assuntos/financas-sustentaveis/regulacao',
            supports:
              'Regulatory landscape covering sustainability-related disclosures and sustainable finance.'
          }
        ],

        evidenceStatus:
          'Verified — official CVM resolutions; post-2026 applicability of individual standards requires detailed legal review'
      },

      {
        id: 'BRA-GHG-PROTOCOL',

        name: 'Brazilian GHG Protocol Programme',

        category: 'Corporate greenhouse gas accounting and disclosure',

        status: 'Voluntary — corporate emissions accounting programme',

        legalBasis:
          'Brazilian GHG Protocol Programme, established in 2008 through a partnership involving Fundação Getulio Vargas, World Resources Institute and other institutional partners.',

        entitiesCovered:
          'Companies and organisations voluntarily participating in the programme.',

        requirements: [
          'Preparation of organisational greenhouse gas inventories.',
          'Measurement and accounting of Scope 1 emissions.',
          'Measurement and accounting of Scope 2 emissions.',
          'Measurement and accounting of relevant Scope 3 emissions.',
          'Use of programme methodologies adapted to the Brazilian context.',
          'Publication of emissions inventories through the programme registry.',
          'Capacity-building and development of corporate greenhouse gas management practices.'
        ],

        effectiveDate: '2008-05-12',

        implementationTimeline:
          'The Brazilian GHG Protocol Programme was launched on 12 May 2008. Participation is voluntary. Participating organisations prepare inventories and may publish their information through the programme registry.',

        assuranceRequirements:
          'The programme supports emissions accounting and inventory quality. Participation does not itself create a universal statutory third-party assurance requirement.',

        regulator:
          'Fundação Getulio Vargas and Brazilian GHG Protocol Programme partners',

        sources: [
          {
            title: 'Brazil GHG Protocol Programme',
            issuer: 'Greenhouse Gas Protocol',
            documentType: 'Official programme information',
            publicationDate: null,
            url: 'https://ghgprotocol.org/programs-and-registries/brazil-program',
            supports:
              'Programme history, voluntary participation, institutional partners and corporate emissions inventory reporting.'
          },
          {
            title: 'Brazilian GHG Protocol Programme',
            issuer: 'Fundação Getulio Vargas',
            documentType: 'Official programme information',
            publicationDate: null,
            url: 'https://eaesp.fgv.br/en/en/centers/center-studies-sustainability/projects/brazilian-ghg-protocol-program',
            supports:
              'Brazilian emissions accounting methodology, calculation tools and corporate inventory capacity-building.'
          }
        ],

        evidenceStatus:
          'Verified — official GHG Protocol and FGV programme materials'
      },

      {
        id: 'BRA-SBCE',

        name: 'Sistema Brasileiro de Comércio de Emissões (SBCE)',

        category: 'National regulated carbon market and emissions trading',

        status: 'Enacted — phased implementation; not yet fully operational',

        legalBasis:
          'Law 15,042 of 11 December 2024, establishing the Brazilian Greenhouse Gas Emissions Trading System.',

        entitiesCovered:
          'Operators responsible for regulated activities, sources and installations within the scope of the SBCE. The law excludes primary agricultural production and certain associated activities and emissions from the system’s regulatory obligations.',

        requirements: [
          'Establishment of a national regulated greenhouse gas emissions trading system.',
          'Development of a monitoring, reporting and verification framework.',
          'Submission of emissions monitoring plans by regulated operators.',
          'Reporting of greenhouse gas emissions and removals.',
          'Development of national allocation plans.',
          'Distribution and management of Brazilian Emissions Allowances (CBEs).',
          'Recognition and regulation of certified emissions reduction or removal credits under the statutory framework.',
          'Periodic reconciliation of emissions against applicable allowances and compliance obligations.',
          'Establishment of a central registry and market infrastructure.'
        ],

        effectiveDate: '2024-12-12',

        implementationTimeline:
          'Law 15,042/2024 was published on 12 December 2024. The law establishes five implementation phases: regulatory development; operational preparation and emissions reporting infrastructure; an initial monitoring and reporting period; implementation of the first National Allocation Plan and allowance distribution; and full operation of the SBCE. The system is being implemented progressively and should not be described as a fully operational trading market.',

        assuranceRequirements:
          'The legislation establishes monitoring, reporting and verification obligations for regulated operators. Detailed requirements depend on the implementing regulations, the operator category and the applicable implementation phase.',

        regulator:
          'Ministry of Finance and the future SBCE managing authority, with responsibilities defined through implementing regulations',

        sources: [
          {
            title: 'Law 15,042 of 11 December 2024',
            issuer: 'National Congress of Brazil',
            documentType: 'Federal legislation',
            publicationDate: '2024-12-11',
            url: 'https://www2.camara.leg.br/legin/fed/lei/2024/lei-15042-11-dezembro-2024-796690-norma-pl.html',
            supports:
              'Creation, scope, institutional structure and phased implementation of the SBCE.'
          },
          {
            title: 'Brazilian Emissions Trading System — Frequently Asked Questions',
            issuer: 'Ministry of Finance',
            documentType: 'Official regulatory guidance',
            publicationDate: null,
            url: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/mercado-de-carbono/perguntas-frequentes/perguntas-frequentes',
            supports:
              'Current implementation status and the distinction between the enacted system and its operational phases.'
          },
          {
            title: 'Brazilian Emissions Trading System',
            issuer: 'Ministry of Finance',
            documentType: 'Official policy and implementation overview',
            publicationDate: '2026-07-28',
            url: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/mercado-de-carbono/sobre/sobre/',
            supports:
              'Implementation roadmap, institutional development and carbon market infrastructure.'
          }
        ],

        evidenceStatus:
          'Verified — federal legislation and Ministry of Finance materials; detailed implementing rules and operational requirements remain under development'
      }
    ],

    evidence: {
      sources: [
        {
          title: 'CVM Sustainable Finance Regulation',
          issuer: 'Brazilian Securities and Exchange Commission',
          documentType: 'Official regulatory portal',
          publicationDate: '2024-10-07',
          url: 'https://www.gov.br/cvm/pt-br/assuntos/financas-sustentaveis/regulacao',
          supports:
            'Securities-market sustainability disclosure and sustainable finance requirements.'
        },
        {
          title: 'Brazil GHG Protocol Programme',
          issuer: 'Fundação Getulio Vargas',
          documentType: 'Official programme information',
          publicationDate: null,
          url: 'https://eaesp.fgv.br/en/en/centers/center-studies-sustainability/projects/brazilian-ghg-protocol-program',
          supports:
            'Corporate greenhouse gas inventory accounting and reporting.'
        },
        {
          title: 'Brazilian Emissions Trading System',
          issuer: 'Ministry of Finance',
          documentType: 'Official government policy portal',
          publicationDate: '2026-07-28',
          url: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/mercado-de-carbono/sobre/sobre/',
          supports:
            'SBCE implementation and regulated carbon market development.'
        }
      ],

      limitations: [
        'CVM Resolution 244/2026 changed the previous mandatory sustainability disclosure timetable under CVM Resolution 193. Earlier descriptions of mandatory ISSB-based reporting from 2026 must not be repeated without considering this amendment.',
        'CVM Resolutions 217 and 218 approved Brazilian sustainability and climate disclosure pronouncements. Their current legal application must be assessed together with subsequent amendments to Resolution 193.',
        'The Brazilian GHG Protocol Programme is voluntary and should not be represented as a statutory corporate emissions reporting obligation.',
        'The SBCE was established through legislation but is being implemented progressively. Enactment of the law does not mean that a fully operational carbon trading market already exists.',
        'The SBCE implementation framework depends on subsequent regulations, institutional arrangements, monitoring infrastructure and national allocation plans.',
        'The SBCE excludes primary agricultural production and certain associated activities from its regulatory obligations under the legislation.',
        'The Brazilian securities disclosure framework includes other relevant CVM rules beyond the three frameworks included in this profile.',
        'This profile covers selected sustainability disclosure and carbon market frameworks, not the entirety of Brazilian environmental regulation.',
        'This profile is a research resource and not legal or compliance advice.'
      ]
    },

    verification: {
      dataStatus:
        'Official-source verification completed — CVM Resolution 244/2026 incorporated; detailed legal review of CBPS applicability and future SBCE implementing regulations required',

      lastReviewed: '2026-11-08',

      reviewedBy: 'The Atlas Research',

      nextReviewDate: null
    }
  }
}

export default countries







