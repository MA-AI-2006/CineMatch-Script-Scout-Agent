import { ComplianceCheckItem } from '@/types/cinematch';

export const HACKATHON_COMPLIANCE_CHECKLIST: ComplianceCheckItem[] = [
  {
    id: 'comp-1',
    title: 'Gemini AI Reasoning Engine',
    requirement: 'Use Gemini / Google Cloud AI tooling for core intelligence and reasoning.',
    status: 'Satisfied',
    evidence: 'Gemini 2.0 Flash SDK (@google/genai) called server-side in Step 2 (concept deconstruction) and Step 11 (dynamic scoring synthesis). Real API call with JSON schema enforcement and model failover. Gemini reads MCP tool results back into its reasoning context at Step 11.',
    codeReference: '/services/gemini.ts · /services/agent/orchestrator.ts (Steps 2 & 11)'
  },
  {
    id: 'comp-2',
    title: 'Google Cloud Agent Infrastructure',
    requirement: 'Application must be structured as a real agentic application rather than a simple chatbot.',
    status: 'Satisfied',
    evidence: 'Multi-role agent pipeline (Director, Research, Analyst, Casting Agents) executing 11 deterministic steps with SSE real-time streaming. Each step is a discrete agent action with tool invocation. The Gemini agent dispatches MCP tools and reads results back into its reasoning loop before scoring.',
    codeReference: '/services/agent/orchestrator.ts · /app/api/agent/stream/route.ts'
  },
  {
    id: 'comp-3',
    title: 'IBM Partner Technology — IBM Bob Development',
    requirement: 'IBM Partner technology used in the project.',
    status: 'Satisfied',
    evidence: 'Project built entirely using IBM Bob (IBM agentic IDE). IBM Bob was used for all code authoring, architecture planning, MCP server implementation, security review, and integration throughout this hackathon submission. The CineMatch MCP server implementation was designed and built with IBM Bob.',
    codeReference: 'https://bob.ibm.com — IBM Bob IDE'
  },
  {
    id: 'comp-4',
    title: 'Real MCP Server Integration — CineMatch MCP Research Server',
    requirement: 'Real MCP tool invocation at runtime within the agent workflow.',
    status: 'Satisfied',
    evidence: 'Genuine McpServer built with @modelcontextprotocol/sdk. callMCPTool() creates a real McpServer + Client pair over InMemoryTransport and issues a tools/call JSON-RPC request per the MCP specification. Three tools registered: search_film_market, extract_film_source, get_market_evidence. All three are invoked at Step 4 via real MCP protocol calls. Results passed to Gemini at Step 11 for dynamic scoring. No fake stubs — real MCP JSON-RPC with Parallel AI backend and curated fallback.',
    codeReference: '/services/mcp.ts (McpServer, callMCPTool, InMemoryTransport) · /services/agent/orchestrator.ts (Step 4a)'
  },
  {
    id: 'comp-5',
    title: 'No Unauthorized External AI Models',
    requirement: 'Do not introduce OpenAI, Anthropic, AWS AI, or unapproved AI frameworks.',
    status: 'Satisfied',
    evidence: 'Only Google Gemini (@google/genai) is used for AI reasoning. No OpenAI, Anthropic, IBM watsonx.ai runtime, or other unapproved AI SDK is imported or invoked.',
    codeReference: 'package.json · /services/gemini.ts · /services/agent/tools.ts'
  },
  {
    id: 'comp-6',
    title: 'Dynamic Scoring — No Hardcoded Constants',
    requirement: 'Final viability scores must be computed from actual tool results, not hardcoded.',
    status: 'Satisfied',
    evidence: 'computeDynamicScores() in orchestrator.ts calls Gemini at Step 11 with the risk scores + Parallel market findings + MCP tool evidence as context. Each component score maps directly to its governing risk axis (financialRiskScore → marketMomentum, audienceRiskScore → audienceFit, etc.). No hardcoded score offsets. Fallback is fully derived from the risk values returned by tools.',
    codeReference: '/services/agent/orchestrator.ts (computeDynamicScores)'
  },
  {
    id: 'comp-7',
    title: 'Parallel AI Live Research',
    requirement: 'Real-time web research via Parallel AI tool calls.',
    status: 'Satisfied',
    evidence: 'toolSearchMarketIntelligence() and the three MCP tools (search_film_market, extract_film_source, get_market_evidence) all make real fetch() calls to api.parallel.ai/v1/search with PARALLEL_API_KEY env var. Curated library fallback when key is absent. No hardcoded API key in source.',
    codeReference: '/services/agent/tools.ts (toolSearchMarketIntelligence) · /services/mcp.ts (parallelSearch)'
  },
  {
    id: 'comp-8',
    title: 'Server-Side Secret Management',
    requirement: 'Keep all secret credentials server-side; never expose keys to browser client.',
    status: 'Satisfied',
    evidence: 'GEMINI_API_KEY and PARALLEL_API_KEY are read exclusively via process.env in server-only Next.js Route Handlers. No key is referenced in any client component or exposed to the browser.',
    codeReference: '/services/agent/tools.ts · /services/mcp.ts · /services/gemini.ts · .env.example'
  },
  {
    id: 'comp-9',
    title: 'Firebase Security Rules & Tenant Isolation',
    requirement: 'User data protected with auth-scoped Firestore security rules.',
    status: 'Satisfied',
    evidence: 'firestore.rules uses split read/write rules: get/list requires resource.data.userId == request.auth.uid; create requires request.resource.data.userId == request.auth.uid. This correctly handles both new document creation and existing document reads without conflating resource.data (which is null on create). All Firestore writes stamp userId onto every document.',
    codeReference: '/firestore.rules · /services/firebase.ts'
  },
  {
    id: 'comp-10',
    title: 'Transparent Source Citations',
    requirement: 'Every externally verifiable factual claim must have a verified source citation.',
    status: 'Satisfied',
    evidence: 'Structured SourceCitation library with publisher, URL, timestamp, and NormalizedEvidence taxonomy (FACT / AI_INTERPRETATION / RECOMMENDATION). MCP tool results include source URLs from Parallel AI.',
    codeReference: '/types/cinematch.ts · /services/agent/orchestrator.ts'
  },
  {
    id: 'comp-11',
    title: 'Responsible Casting Intelligence',
    requirement: 'Never claim actor availability unless proven; use Potential Casting Fit with public evidence.',
    status: 'Satisfied',
    evidence: 'All performer recommendations framed as "Potential Casting Fit" based solely on publicly documented filmography. publicEvidenceNote disclaimer on every entry.',
    codeReference: '/services/agent/tools.ts (toolAnalyzePerformerArchetype)'
  },
  {
    id: 'comp-12',
    title: 'Distinct Demo vs Live Mode',
    requirement: 'Optional demo dataset clearly labeled as Demo Data and distinct from live research.',
    status: 'Satisfied',
    evidence: 'SAMPLE_PROJECTS and SAMPLE_REPORTS_LIST pre-loaded for guest sessions. Live analysis pipeline runs only when user submits a real project via NewAnalysisView.',
    codeReference: '/services/sampleData.ts · /components/views/DashboardView.tsx'
  },
  {
    id: 'comp-13',
    title: 'Robust Error Handling & Graceful Degradation',
    requirement: 'Handle timeouts, rate limits, and missing keys with helpful user messages.',
    status: 'Satisfied',
    evidence: 'Parallel AI timeout → static library fallback. Risk credentials absent → deterministic heuristic fallback. Gemini unavailable → heuristic scoring fallback. MCP tool failures return a labelled error result without throwing. No stack traces exposed to frontend.',
    codeReference: '/services/agent/tools.ts · /services/mcp.ts · /services/agent/orchestrator.ts'
  },
  {
    id: 'comp-14',
    title: 'End-to-End Agentic Cinema Workflow',
    requirement: 'User Goal → Reasoning → Research Plan → Tool Invocation → Evidence → Analysis → Recommendation.',
    status: 'Satisfied',
    evidence: 'All 11 pipeline steps execute in sequence: Gemini concept deconstruction → research planning → MCP tool invocation (search_film_market, get_market_evidence, extract_film_source) → concurrent Parallel AI + risk analysis tool calls → evidence normalization → Gemini dynamic scoring synthesis with MCP evidence → report generation.',
    codeReference: '/services/agent/orchestrator.ts · /services/mcp.ts · /components/views/AnalysisProgressView.tsx'
  }
];
