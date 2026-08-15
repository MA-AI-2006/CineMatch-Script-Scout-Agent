export type ReleaseFormat = 'Theatrical' | 'Streaming' | 'Festival' | 'Television' | 'Unknown';

export type ProjectStatus = 'Draft' | 'Analyzing' | 'Completed' | 'Archived';

export type SourceType = 'Industry News' | 'Box Office' | 'Film Releases' | 'Audience / Trends' | 'Casting' | 'Reviews' | 'Other';

export type AgentRoleType = 'Director Agent' | 'Research Agent' | 'Analyst Agent' | 'Casting Agent';

export interface SourceCitation {
  id: string;
  title: string;
  publisher: string;
  url: string;
  date?: string;
  topic: string;
  finding: string;
  type: SourceType;
  credibilityTier?: 'Verified Industry Registry' | 'Trade Publication' | 'Market Intelligence Feed' | 'Public Research Archive';
  retrievedAt?: string;
}

export interface NormalizedEvidence {
  id: string;
  claim: string;
  supportingSource: string;
  sourceTitle: string;
  publisher: string;
  url: string;
  date?: string;
  researchCategory: 'Film Releases' | 'Market' | 'Audience' | 'Competition' | 'Casting' | 'Industry News';
  evidenceType: 'FACT' | 'AI_INTERPRETATION' | 'RECOMMENDATION';
}

export interface ResearchObjective {
  id: string;
  objective: string;
  category: 'Thematic Comps' | 'Genre Trends' | 'Box Office / Market' | 'Audience Signals' | 'Casting Fit' | 'Competitive Risks';
  status: 'planned' | 'executing' | 'completed' | 'skipped';
  justification: string;
  findingsCount?: number;
  toolUsed?: string;
}

export interface CharacterProfile {
  name: string;
  description: string;
  archetype: string;
  keyTraits: string[];
}

export interface ConceptAnalysisResult {
  primaryGenre: string;
  subgenre: string;
  themes: string[];
  tone: string;
  setting: string;
  mainCharacters: CharacterProfile[];
  targetAudience: string;
  geographicMarket: string;
  comparableConcepts: string[];
  uniqueSellingProposition: string;
  potentialRisks: string[];
  researchQuestions: string[];
}

export interface ComparableFilm {
  id: string;
  title: string;
  year: number | string;
  genre: string;
  budget?: string;
  boxOfficeOrStreamingMetrics: string;
  whyComparable: string;
  relevantThemes: string[];
  keyTakeaway: string;
  sourceCitations: SourceCitation[];
}

export interface PerformerCastingMatch {
  id: string;
  actorName: string;
  roleNameOrArchetype: string;
  castingFitScore: number; // 0 - 100
  characterMatchDetails: string;
  genreExperience: string;
  recentWorkRelevance: string;
  audienceRecognition: string;
  professionalStrengths: string[];
  evidenceLinks: {
    title: string;
    url: string;
    publisher?: string;
  }[];
  publicEvidenceNote: string;
  fitAssessment: 'Strong Fit' | 'Moderate Fit' | 'Emerging Talent Alignment';
}

export interface ComponentScores {
  marketMomentum: number; // 0 - 100
  audienceFit: number; // 0 - 100
  competitivePosition: number; // 0 - 100
  conceptDifferentiation: number; // 0 - 100
  genreAlignment: number; // 0 - 100
}

export interface ExecutiveSummary {
  overallAssessment: string;
  keyOpportunity: string;
  keyRisk: string;
  recommendedPositioning: string;
  recommendedNextStep: string;
}

export interface ConceptBreakdown {
  coreHook: string;
  narrativeStrengths: string[];
  structuralVulnerabilities: string[];
  targetQuadrant: string; // e.g. "Males 18-34, Secondary: Sci-Fi Enthusiasts 25-45"
  pacingAndToneGuidance: string;
  thematicResonance: string;
  characterArchetypes?: CharacterProfile[];
  uniqueSellingPoint?: string;
}

export interface MarketSignalItem {
  category: string;
  name: string;
  metric: string;
  momentum: 'Bullish' | 'Neutral' | 'Declining' | 'Emerging';
  details: string;
  source?: string;
}

export interface AgentActivityStep {
  stepId: string;
  timestamp: string;
  agentRole: AgentRoleType;
  stepNumber: number; // 1 to 11
  stage: 'understanding' | 'extraction' | 'planning' | 'tool_invocation' | 'live_research' | 'source_extraction' | 'evidence_normalization' | 'market_analysis' | 'comparable_search' | 'casting_eval' | 'report_synthesis';
  title: string;
  details: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  toolUsed?: string;
  evidenceItemsExtracted?: number;
}

export interface CineMatchReport {
  id: string;
  projectId: string;
  projectTitle: string;
  date: string;
  status: 'Completed' | 'Draft' | 'Failed';
  marketViabilityScore: number; // 0 - 100 (AI-assisted assessment)
  confidenceScore: number; // 0 - 100
  confidenceExplanation: string;
  componentScores: ComponentScores;
  executiveSummary: ExecutiveSummary;
  conceptAnalysis?: ConceptAnalysisResult;
  conceptBreakdown: ConceptBreakdown;
  researchObjectives?: ResearchObjective[];
  normalizedEvidence?: NormalizedEvidence[];
  comparableFilms: ComparableFilm[];
  whatCineMatchLearns: string[];
  castingIntelligence: PerformerCastingMatch[];
  marketSignals: MarketSignalItem[];
  researchSources: SourceCitation[];
  agentActivityLog: AgentActivityStep[];
  isDemoData?: boolean;
}

export interface FilmProject {
  id: string;
  userId?: string;
  title: string;
  logline: string;
  pitch: string;
  genre: string;
  subgenre: string;
  targetAudience: string;
  region: string;
  language: string;
  budgetRange: string;
  releaseFormat: ReleaseFormat;
  scriptFileName?: string;
  scriptContentSnippet?: string;
  createdAt: string;
  updatedAt: string;
  status: ProjectStatus;
  marketScore?: number;
  reportId?: string;
  tags?: string[];
}

export type CastingPerformerMatch = PerformerCastingMatch;

export interface MCPConnectorConfig {
  id: string;
  name: string;
  provider: string;
  status: 'Connected' | 'Standby' | 'Configured' | 'Ready for Configuration';
  endpoint: string;
  protocol: string;
  description: string;
  capabilities: string[];
  lastPing?: string;
  latencyMs?: number;
  apiKeyEnvVar?: string;
}

export interface MCPConnectorInfo {
  id: string;
  name: string;
  provider: string;
  category: 'Box Office' | 'Industry News' | 'Talent Registry' | 'Production Schedules' | 'Streaming Analytics';
  status: 'Ready for Configuration' | 'Configured' | 'Placeholder Interface';
  description: string;
  endpointStub: string;
  requiredScopes: string[];
  docsUrl: string;
}

export interface ComplianceCheckItem {
  id: string;
  title: string;
  requirement: string;
  status: 'Satisfied' | 'Ready for Token' | 'Architecture Implemented';
  evidence: string;
  codeReference: string;
}

