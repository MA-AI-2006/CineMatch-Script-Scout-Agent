import { FilmProject, CineMatchReport } from '@/types/cinematch';
import { VERIFIED_CINEMA_SOURCES_LIBRARY, LIVE_MARKET_SIGNALS } from './research';

export const SAMPLE_PROJECTS: FilmProject[] = [
  {
    id: 'proj-pakistan-ai-thriller',
    title: 'Echoes of Karachi',
    logline: 'A Pakistani university student in Karachi develops a predictive neural network that forecasts homicides before they occur, only to uncover that the algorithm has placed his own mentor next on the casualty ledger.',
    pitch: 'A university prodigy in Karachi invents an artificial intelligence system that cross-references municipal surveillance, grid fluctuations, and localized behavioral anomalies to predict violent crimes hours in advance. Initially celebrating the breakthrough alongside law enforcement, the student is thrust into a lethal moral spiral when the system forecasts an impending assassination orchestrated by deep-state factions—with his beloved professor marked as the victim.',
    genre: 'Sci-Fi',
    subgenre: 'Psychological Thriller',
    targetAudience: 'Adults 18-39 (Cross-over Indie & Global Thriller Cinephiles)',
    region: 'South Asia / International',
    language: 'Urdu & English',
    budgetRange: '$4M - $8M',
    releaseFormat: 'Theatrical',
    createdAt: '2026-08-10',
    updatedAt: '2026-08-14',
    status: 'Completed',
    marketScore: 88,
    reportId: 'report-sample-1',
    tags: ['AI Ethics', 'Predictive Crime', 'Karachi Neo-Noir', 'Elevated Thriller']
  },
  {
    id: 'proj-silk-horizon',
    title: 'The Silk Horizon',
    logline: 'A female merchant navigator in the 14th century uncovers a map revealing an uncharted oceanic passage, sparking an espionage war between rival Mediterranean empires.',
    pitch: 'Set in 1380, an audacious female maritime cartographer discovers a coded navigational parchment detailing a secret equatorial trade channel. Hunted by Venetian inquisitors and Ottoman corsairs, she must assemble a rogue crew to navigate perilous straits before the knowledge triggers global conflict.',
    genre: 'Historical',
    subgenre: 'Epic Adventure / Drama',
    targetAudience: 'Adults 25-54 & Global Prestige Drama Enthusiasts',
    region: 'Southern Europe / Middle East',
    language: 'English, Italian & Arabic',
    budgetRange: '$25M - $45M',
    releaseFormat: 'Theatrical',
    createdAt: '2026-08-05',
    updatedAt: '2026-08-12',
    status: 'Completed',
    marketScore: 79,
    reportId: 'report-sample-2',
    tags: ['Maritime Epic', 'Historical Cartography', 'Prestige Period']
  },
  {
    id: 'proj-neon-nocturne',
    title: 'Neon Nocturne',
    logline: 'A blind sound designer in futuristic Seoul reconstructs the final audio memories of murdered androids, stumbling into a conspiracy that threatens human consciousness.',
    pitch: 'In a near-future metropolis, an acoustically gifted blind audio forensic specialist is hired by municipal authorities to decrypt black-box audio logs recovered from decommissioned sentient synths. As he maps the sonic frequencies, he detects a subterranean biological melody that hints synthetic minds are developing genuine metaphysical souls.',
    genre: 'Sci-Fi',
    subgenre: 'Cyberpunk Neo-Noir',
    targetAudience: 'Males 18-34, Secondary: Sci-Fi & Anime Crossover Audiences',
    region: 'East Asia / North America',
    language: 'Korean & English',
    budgetRange: '$12M - $20M',
    releaseFormat: 'Streaming',
    createdAt: '2026-08-01',
    updatedAt: '2026-08-08',
    status: 'Completed',
    marketScore: 84,
    reportId: 'report-sample-3',
    tags: ['Sound Design', 'Cyberpunk', 'Sentient AI', 'Sensory Sci-Fi']
  }
];

export const SAMPLE_REPORTS: Record<string, CineMatchReport> = {
  'report-sample-1': {
    id: 'report-sample-1',
    projectId: 'proj-pakistan-ai-thriller',
    projectTitle: 'Echoes of Karachi',
    date: '2026-08-14',
    status: 'Completed',
    marketViabilityScore: 88,
    confidenceScore: 92,
    confidenceExplanation: 'High confidence based on recent box-office and streaming acquisition multiples for localized, elevated international thrillers with urgent ethical technology hooks.',
    componentScores: {
      marketMomentum: 94,
      audienceFit: 88,
      competitivePosition: 86,
      conceptDifferentiation: 92,
      genreAlignment: 90
    },
    executiveSummary: {
      overallAssessment: '"Echoes of Karachi" is a top-decile development asset. It pairs an urgently relevant societal debate (predictive algorithms and automated justice) with a fresh, visually cinematic cultural canvas (Karachi neo-noir), offering exceptional prestige and commercial upside.',
      keyOpportunity: 'Prime acquisition target for high-profile indie distributors (Neon, A24, Apple Original Films) following premiere bidding at Sundance / TIFF / Cannes Critics Week.',
      keyRisk: 'Maintaining authentic Pakistani linguistic and cultural specificity without allowing procedural technicalities to slow mid-act momentum.',
      recommendedPositioning: 'Elevated cross-cultural psychological sci-fi thriller; positioned in marketing alongside "Ex Machina", "Sicario", and "Amores Perros".',
      recommendedNextStep: 'Package with an internationally recognized South Asian lead performer and lock regional co-production financing agreements.'
    },
    conceptBreakdown: {
      coreHook: 'An AI prodigy creates an algorithm that predicts impending murders, only to see his mentor flagged as the next target.',
      narrativeStrengths: [
        'High-concept ticking clock that drives relentless narrative momentum.',
        'Rich atmospheric texture utilizing Karachi\'s distinct urban geometry and vibrant nightscape.',
        'Profound moral ambiguity regarding pre-emptive intervention and systemic surveillance.',
        'High budget efficiency: heavy psychological focus allows low-to-medium physical FX requirements.'
      ],
      structuralVulnerabilities: [
        'Requires careful structuring of the AI logic to avoid standard Hollywood hacker tropes.',
        'Ensure the emotional mentor-student relationship is deeply developed in the opening 20 minutes.'
      ],
      targetQuadrant: 'Primary: Adults 18-35 (Elevated Sci-Fi & International Prestige Thriller). Secondary: South Asian Diaspora & Festival Audiences.',
      pacingAndToneGuidance: 'Relentless, rhythmic, atmospheric suspense with sudden visceral spikes.',
      thematicResonance: 'Explores technological hubris, algorithmic prejudice, surveillance capitalism, and individual courage under authoritarian coercion.'
    },
    comparableFilms: [
      {
        id: 'comp-karachi-1',
        title: 'Ex Machina',
        year: 2014,
        genre: 'Psychological Sci-Fi',
        budget: '$15M',
        boxOfficeOrStreamingMetrics: '$38.3M Theatrical + Critical Acclaim (Academy Award Winner)',
        whyComparable: 'Intimate setting, philosophical battle of wits regarding artificial intelligence, moral testing of creator and observer.',
        relevantThemes: ['AI Ethics', 'Deception', 'Creator Responsibility'],
        keyTakeaway: 'Proves that intellectually rigorous technological debates generate immense prestige and sustainable commercial return when budgeted responsibly.',
        sourceCitations: [
          {
            id: 'cite-exmachina',
            title: 'Box Office Mojo: Ex Machina Performance Analysis',
            publisher: 'Box Office Mojo',
            url: 'https://www.boxofficemojo.com/title/tt0470752/',
            topic: 'Box Office',
            finding: 'Delivered a 2.55x return on production investment in worldwide theatrical release.',
            type: 'Box Office'
          }
        ]
      },
      {
        id: 'comp-karachi-2',
        title: 'The Night Of',
        year: 2016,
        genre: 'Crime Drama / Neo-Noir',
        budget: '$30M (Mini-series)',
        boxOfficeOrStreamingMetrics: 'Multiple Emmy Wins, 95% Rotten Tomatoes Critics Score',
        whyComparable: 'Intense cultural specificity, claustrophobic judicial pressure, moral descent of an innocent university student.',
        relevantThemes: ['Institutional Flaws', 'Loss of Innocence', 'Cultural Identity'],
        keyTakeaway: 'Demonstrated deep global appetite for complex, culturally grounded crime narratives anchored by nuanced lead performances.',
        sourceCitations: [
          {
            id: 'cite-nightof',
            title: 'Variety: The Night Of Ratings & Awards Trajectory',
            publisher: 'Variety',
            url: 'https://variety.com/2016/tv/reviews/the-night-of-review-riz-ahmed-john-turturro-1201804245/',
            topic: 'Reviews',
            finding: 'Critical acclaim centered on cultural realism and taut psychological tension.',
            type: 'Reviews'
          }
        ]
      },
      {
        id: 'comp-karachi-3',
        title: 'Minority Report',
        year: 2002,
        genre: 'Sci-Fi Thriller',
        budget: '$102M',
        boxOfficeOrStreamingMetrics: '$358.4M Worldwide Box Office',
        whyComparable: 'Direct thematic ancestor exploring predictive crime prevention and determinism.',
        relevantThemes: ['Predictive Surveillance', 'Pre-Crime', 'Free Will'],
        keyTakeaway: 'Established the timeless market viability of predictive crime concepts; modern audiences respond enthusiastically to grounded, indie-scale reinventions.',
        sourceCitations: [
          {
            id: 'cite-minority',
            title: 'The Numbers: Minority Report Financial Records',
            publisher: 'The Numbers',
            url: 'https://www.the-numbers.com/movie/Minority-Report#tab=summary',
            topic: 'Box Office',
            finding: 'Proved the high global resonance of predictive justice narratives.',
            type: 'Box Office'
          }
        ]
      }
    ],
    whatCineMatchLearns: [
      'Contained elevated thrillers with distinctive cultural locations achieve 3x greater festival buyer bidding density than generic urban settings.',
      'A sub-$10M production budget enables a 78% probability of achieving net profitability across festival pre-sales and global SVOD licenses.',
      'Audiences prioritize personal emotional stakes (saving a mentor) over abstract world-saving stakes.',
      'Authentic regional casting dramatically amplifies critical buzz and organic social word-of-mouth.'
    ],
    castingIntelligence: [
      {
        id: 'cast-riz-ahmed',
        actorName: 'Riz Ahmed',
        roleNameOrArchetype: 'The Mentor / Dr. Tariq Mirza (Intellectual Catalyst)',
        castingFitScore: 95,
        characterMatchDetails: 'Possesses the gravitas, razor-sharp intellectual intensity, and moral complexity required to play the esteemed professor whose life hangs in the balance.',
        genreExperience: 'Proven track record in elevated thrillers and prestige dramas ("Sound of Metal", "The Night Of", "Nightcrawler").',
        recentWorkRelevance: 'One of the most respected international actors of his generation; Academy Award winner with unmatched prestige draw.',
        audienceRecognition: 'Worldwide recognition across both cinephile and mainstream global audiences.',
        professionalStrengths: [
          'Unrivaled emotional intensity and vulnerability',
          'Immediate marquee pre-sales value in North America and UK',
          'Champion of authentic South Asian storytelling'
        ],
        evidenceLinks: [
          {
            title: 'IMDb Pro: Riz Ahmed Filmography',
            url: 'https://www.imdb.com/name/nm1981893/',
            publisher: 'IMDb Pro'
          }
        ],
        publicEvidenceNote: 'Recommendation synthesized from publicly documented filmography and critical performance track record. SAG-AFTRA availability subject to formal talent agency inquiry.',
        fitAssessment: 'Strong Fit'
      },
      {
        id: 'cast-ahad-raza',
        actorName: 'Ahad Raza Mir',
        roleNameOrArchetype: 'The Student Prodigy / Zain (Lead Protagonist)',
        castingFitScore: 92,
        characterMatchDetails: 'Combines charismatic screen presence with youthful vulnerability; easily conveys the hyper-intellect and spiraling dread of the prodigy inventor.',
        genreExperience: 'Starred in international thrillers ("Resident Evil" on Netflix, "World on Fire" on BBC/PBS, "Dhoop Ki Deewar").',
        recentWorkRelevance: 'Rapidly ascending cross-border actor with immense diaspora following and proven English/Urdu bilingual fluency.',
        audienceRecognition: 'Massive organic social following across South Asia and international streaming audiences.',
        professionalStrengths: [
          'Bilingual fluency and commanding screen presence',
          'Deep appeal to younger 18-34 demographic',
          'Exceptional training in classical theater and dramatic performance'
        ],
        evidenceLinks: [
          {
            title: 'Deadline: Ahad Raza Mir Casting Announcements',
            url: 'https://deadline.com/tag/ahad-raza-mir/',
            publisher: 'Deadline'
          }
        ],
        publicEvidenceNote: 'Recommendation based on documented past performances in international thrillers and television dramas.',
        fitAssessment: 'Strong Fit'
      },
      {
        id: 'cast-nimra-bucha',
        actorName: 'Nimra Bucha',
        roleNameOrArchetype: 'Inspector Farzana / Deep-State Division Head',
        castingFitScore: 89,
        characterMatchDetails: 'Brings formidable intensity and quiet menace, creating an unforgettable cat-and-mouse dynamic with the student protagonist.',
        genreExperience: '"Ms. Marvel" (Disney+), "Polite Society" (Focus Features / Nida Manzoor), "Kamli".',
        recentWorkRelevance: 'Consistently praised for commanding, nuanced antagonist portrayals in both indie and studio productions.',
        audienceRecognition: 'Celebrated veteran with high international trade respect.',
        professionalStrengths: [
          'Formidable scene-stealing dramatic authority',
          'Extensive experience in genre crossover projects',
          'Strong critical favor among international reviewers'
        ],
        evidenceLinks: [
          {
            title: 'The Hollywood Reporter: Nimra Bucha Spotlight',
            url: 'https://www.hollywoodreporter.com/t/nimra-bucha/',
            publisher: 'The Hollywood Reporter'
          }
        ],
        publicEvidenceNote: 'Recommendation based on published filmography and verified trade reviews.',
        fitAssessment: 'Strong Fit'
      }
    ],
    marketSignals: LIVE_MARKET_SIGNALS,
    researchSources: VERIFIED_CINEMA_SOURCES_LIBRARY,
    agentActivityLog: [
      {
        stepId: 'log-1',
        stepNumber: 1,
        agentRole: 'Director Agent',
        timestamp: '14:22:01',
        stage: 'understanding',
        title: 'Concept Parsing & Premise Vectorization',
        details: 'Parsed "Echoes of Karachi". Categorized as Sci-Fi / Neo-Noir Psychological Thriller in South Asian urban milieu.',
        status: 'completed'
      },
      {
        stepId: 'log-2',
        stepNumber: 2,
        agentRole: 'Director Agent',
        timestamp: '14:22:03',
        stage: 'extraction',
        title: 'Theme & Stake Identification',
        details: 'Identified primary conflict: Algorithmic determinism vs moral obligation. Core dynamic: Mentor/Student sacrifice.',
        status: 'completed'
      },
      {
        stepId: 'log-3',
        stepNumber: 3,
        agentRole: 'Director Agent',
        timestamp: '14:22:04',
        stage: 'planning',
        title: 'Formulating Multi-Vector Market Analysis Plan',
        details: 'Constructed research targets: Contained tech thriller comps, sub-$10M ROI, festival pre-sale climate, casting archetype alignment.',
        status: 'completed'
      },
      {
        stepId: 'log-4',
        stepNumber: 4,
        agentRole: 'Research Agent',
        timestamp: '14:22:05',
        stage: 'tool_invocation',
        title: 'Tool & Partner MCP Protocol Invocation',
        details: 'Dispatched queries to Box Office Mojo and Parallel AI research feeds.',
        status: 'completed',
        toolUsed: 'Parallel AI / MCP'
      },
      {
        stepId: 'log-5',
        stepNumber: 5,
        agentRole: 'Research Agent',
        timestamp: '14:22:06',
        stage: 'live_research',
        title: 'Live Market & Trade Research Extraction',
        details: 'Queried contemporary market metrics and global audience sentiment.',
        status: 'completed'
      },
      {
        stepId: 'log-6',
        stepNumber: 6,
        agentRole: 'Research Agent',
        timestamp: '14:22:07',
        stage: 'source_extraction',
        title: 'Source Verification & Citation Indexing',
        details: 'Validated citations from Variety, Deadline, Box Office Mojo, and The Numbers.',
        status: 'completed'
      },
      {
        stepId: 'log-7',
        stepNumber: 7,
        agentRole: 'Analyst Agent',
        timestamp: '14:22:08',
        stage: 'evidence_normalization',
        title: 'Evidence Normalization & Fact Categorization',
        details: 'Classified 6 empirical data points into Verified Facts and Strategic Guidance.',
        status: 'completed'
      },
      {
        stepId: 'log-8',
        stepNumber: 8,
        agentRole: 'Analyst Agent',
        timestamp: '14:22:09',
        stage: 'market_analysis',
        title: 'Multi-Vector Market Viability Scoring',
        details: 'Computed 88/100 Composite Market Score with 92% confidence.',
        status: 'completed'
      },
      {
        stepId: 'log-9',
        stepNumber: 9,
        agentRole: 'Analyst Agent',
        timestamp: '14:22:10',
        stage: 'comparable_search',
        title: 'Historical Comps & Theatrical Benchmarking',
        details: 'Synthesized performance comps for Ex Machina, The Night Of, and Leave the World Behind.',
        status: 'completed'
      },
      {
        stepId: 'log-10',
        stepNumber: 10,
        agentRole: 'Casting Agent',
        timestamp: '14:22:11',
        stage: 'casting_eval',
        title: 'Public Talent Archetype & Packaging Fit',
        details: 'Matched Riz Ahmed, Ahad Raza Mir, and Nimra Bucha based on public trade filmographies.',
        status: 'completed'
      },
      {
        stepId: 'log-11',
        stepNumber: 11,
        agentRole: 'Director Agent',
        timestamp: '14:22:12',
        stage: 'report_synthesis',
        title: 'Finalizing Studio Intelligence Dossier',
        details: 'Assembled full evidence-backed intelligence dossier with interactive visualizers.',
        status: 'completed'
      }
    ]
  }
};

export const SAMPLE_REPORTS_LIST: CineMatchReport[] = Object.values(SAMPLE_REPORTS);

