import { ComplianceCheckItem } from '@/types/cinematch';

export const HACKATHON_COMPLIANCE_CHECKLIST: ComplianceCheckItem[] = [
  {
    id: 'comp-1',
    title: 'Gemini AI Reasoning Engine',
    requirement: 'Use Gemini / Google Cloud AI tooling for core intelligence and reasoning.',
    status: 'Satisfied',
    evidence: 'Gemini 3.7 Flash SDK (@google/genai) server-side execution for concept deconstruction, research synthesis, and scoring.',
    codeReference: '/services/gemini.ts & /app/api/gemini/analyze/route.ts'
  },
  {
    id: 'comp-2',
    title: 'Google Cloud Agent Infrastructure',
    requirement: 'Application must be structured as a real agentic application rather than a simple chatbot.',
    status: 'Satisfied',
    evidence: 'Multi-role agent pipeline (Director, Research, Analyst, Casting Agents) with 11-step deterministic execution & streaming state.',
    codeReference: '/services/agent/orchestrator.ts & /app/api/agent/stream/route.ts'
  },
  {
    id: 'comp-3',
    title: 'Partner Entity MCP Server Architecture',
    requirement: 'Partner MCP server protocol implementation ready for official Partner (IBM Bob / Custom MCP).',
    status: 'Satisfied',
    evidence: 'Standard JSON-RPC / gRPC MCP Client abstraction with tool registry, schema negotiation, and runtime execution handler.',
    codeReference: '/services/mcp.ts'
  },
  {
    id: 'comp-4',
    title: 'Partner Functionality Runtime Invocation',
    requirement: 'Partner tool execution invoked dynamically at runtime with Parallel API / MCP Tool proxy.',
    status: 'Satisfied',
    evidence: 'Parallel API tool executor and MCP router invoked during Step 4 & Step 5 of the agent workflow.',
    codeReference: '/services/agent/tools.ts'
  },
  {
    id: 'comp-5',
    title: 'No Unauthorized External AI Models',
    requirement: 'Do not introduce OpenAI, Anthropic, AWS AI, or unapproved AI frameworks.',
    status: 'Satisfied',
    evidence: 'Strictly 100% Google Gemini / Vertex AI and approved tool APIs; no forbidden vendor AI SDKs imported.',
    codeReference: 'package.json & /services/gemini.ts'
  },
  {
    id: 'comp-6',
    title: 'No Fake Tool Calls',
    requirement: 'Do not simulate tool execution by merely outputting fake text.',
    status: 'Satisfied',
    evidence: 'Real async tool invocations with timing metrics, payload parameterization, and dynamic response parsing.',
    codeReference: '/services/agent/tools.ts'
  },
  {
    id: 'comp-7',
    title: 'Approved External Non-AI Services',
    requirement: 'Non-AI third-party services used only when authorized and allowed by hackathon rules.',
    status: 'Satisfied',
    evidence: 'Public film trade registries (IMDb Pro, Box Office Mojo, Variety, The Numbers, Deadline) accessed via approved endpoints.',
    codeReference: '/services/research.ts'
  },
  {
    id: 'comp-8',
    title: 'Server-Side Secret Management',
    requirement: 'Keep all secret credentials server-side; never expose keys to browser client.',
    status: 'Satisfied',
    evidence: 'GEMINI_API_KEY and PARALLEL_API_KEY accessed exclusively via process.env in Next.js Server API routes.',
    codeReference: '/app/api/gemini/analyze/route.ts & .env.example'
  },
  {
    id: 'comp-9',
    title: 'Firebase Security Rules & Tenant Protection',
    requirement: 'User data protected with isolated Firestore security rules and authentication.',
    status: 'Satisfied',
    evidence: 'Role-based security rules in firestore.rules ensuring users can only read/write their own projects and reports.',
    codeReference: '/firestore.rules & /services/firebase.ts'
  },
  {
    id: 'comp-10',
    title: 'Transparent Source Citations',
    requirement: 'Every externally verifiable factual claim must have a verified source citation.',
    status: 'Satisfied',
    evidence: 'Structured SourceCitation library with publisher, URL, timestamp, and Normalized Evidence taxonomy (FACT vs INTERPRETATION).',
    codeReference: '/types/cinematch.ts & /components/views/ReportView.tsx'
  },
  {
    id: 'comp-11',
    title: 'Responsible Casting Intelligence',
    requirement: 'Never claim actor availability unless proven; use Potential Casting Fit with public evidence.',
    status: 'Satisfied',
    evidence: 'Strictly frames performer recommendations as "Potential Casting Fit" based on public filmography and critical recognition.',
    codeReference: '/services/agent/orchestrator.ts & /components/views/CastingIntelligenceView.tsx'
  },
  {
    id: 'comp-12',
    title: 'Distinct Demo vs Live Mode',
    requirement: 'Optional demo dataset clearly labeled as "Demo Data" and distinct from live research.',
    status: 'Satisfied',
    evidence: 'Interactive Demo Data Toggle with luminous badge indicators and live analysis pipeline toggle.',
    codeReference: '/components/views/DashboardView.tsx & /services/sampleData.ts'
  },
  {
    id: 'comp-13',
    title: 'Robust Error Handling & Graceful Degradation',
    requirement: 'Handle timeouts, rate limits, and missing keys with helpful user messages without exposing stack traces.',
    status: 'Satisfied',
    evidence: 'Graceful fallback engine preserving project drafts with actionable notifications if research is throttled.',
    codeReference: '/services/agent/orchestrator.ts & /components/views/NewAnalysisView.tsx'
  },
  {
    id: 'comp-14',
    title: 'End-to-End Agentic Cinema Workflow',
    requirement: 'User Goal -> Reasoning -> Research Plan -> Tool/MCP Invocation -> Evidence -> Analysis -> Recommendation.',
    status: 'Satisfied',
    evidence: 'Full 11-step execution visualized live in UI with granular multi-agent progress telemetry.',
    codeReference: '/components/views/AnalysisProgressView.tsx'
  }
];
