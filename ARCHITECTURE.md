# CineMatch — Architecture & IBM Partner Track Documentation

## Project Overview

CineMatch is an AI-powered film development intelligence platform built for the **Agentic Cinema: The Blockbuster Hackathon** — IBM Partner Track.

It deploys four specialized autonomous agents (Director, Research, Analyst, Casting) to evaluate film concepts against market signals, comparable releases, audience trends, and casting intelligence.

---

## IBM Partner Track

### IBM Bob — Development Tool

This project was built entirely using **IBM Bob**, IBM's agentic IDE (`bob.ibm.com`). IBM Bob was used for:
- Full codebase authoring and refactoring
- Architecture planning and analysis
- Security review (Firestore rules, API key handling)
- MCP configuration and tool integration
- Documentation

IBM Bob is the IBM Partner technology used in this project.

### IBM watsonx.ai — Runtime Integration (Step 4)

CineMatch calls **IBM watsonx.ai** directly at runtime inside the agent pipeline. This is a real API call — not a stub.

**What it does:** In Step 4 of the 11-step pipeline, `toolCallIBMWatsonx()` sends the film project's title, genre, budget, pitch, and themes to an IBM Granite foundation model. The model returns a structured JSON risk assessment with:
- `financialRiskScore` (0–100)
- `audienceRiskScore` (0–100)
- `competitiveRiskScore` (0–100)
- `overallRiskLevel` (Low / Medium / High)
- Distribution recommendation

These scores are then passed to Gemini in Step 11, which uses them as evidence when computing the final market viability score and executive summary.

**Source:** `services/agent/tools.ts` → `toolCallIBMWatsonx()`

**Required env vars:**
```
IBM_WATSONX_API_KEY=        # IBM Cloud IAM API key
IBM_WATSONX_PROJECT_ID=     # watsonx.ai project ID
IBM_WATSONX_URL=https://us-south.ml.cloud.ibm.com
IBM_WATSONX_MODEL_ID=ibm/granite-3-8b-instruct
```

**Obtain credentials:**
1. Create a free IBM Cloud account: https://cloud.ibm.com/registration
2. Enable watsonx.ai: https://dataplatform.cloud.ibm.com
3. API key: IBM Cloud Console → Manage → IAM → API keys → Create
4. Project ID: watsonx.ai → Projects → your project → Manage → General

**Graceful fallback:** When `IBM_WATSONX_API_KEY` is not set, the pipeline uses a deterministic heuristic fallback that still computes risk scores from genre/budget parameters. The pipeline never crashes — it degrades gracefully.

---

## Agent Pipeline — 11 Steps

```
User submits film pitch (NewAnalysisView)
          ↓
POST /api/agent/stream  (Next.js Route Handler — server-side)
          ↓
executeCineMatchPipeline(project, onStepUpdate)
          ↓
Step 1  [Director Agent]   Ingest project DNA
Step 2  [Director Agent]   Gemini → concept deconstruction (JSON schema)
Step 3  [Director Agent]   Research planning (4 objectives)
Step 4  [Research Agent]   Concurrent tool calls:
         ├── Parallel AI → toolSearchMarketIntelligence() (market research)
         ├── Static comps → toolLookupBoxOfficeComps()
         ├── Casting →     toolAnalyzePerformerArchetype()
         └── IBM watsonx.ai → toolCallIBMWatsonx() (genre risk scoring)
Step 5  [Research Agent]   Results aggregated, step logged
Step 6  [Research Agent]   Source citations indexed
Step 7  [Analyst Agent]    Evidence normalized (FACT / AI_INTERPRETATION / RECOMMENDATION)
Step 8  [Analyst Agent]    IBM risk scores + Parallel signals analysed
Step 9  [Analyst Agent]    Comparable film benchmarking
Step 10 [Casting Agent]    Performer archetype evaluation
Step 11 [Director Agent]   Gemini → dynamic scoring synthesis
         (receives: IBM risk data + Parallel market findings + Gemini concept analysis)
         (outputs: viability scores + executive summary JSON)
          ↓
CineMatchReport assembled and returned
          ↓
Saved to Firestore (projects/{id} + reports/{id}) — userId-scoped
          ↓
SSE event: report_complete → frontend navigates to ReportView
```

---

## Tool Architecture

| Tool | Function | Provider | Env Var |
|---|---|---|---|
| Market Research | `toolSearchMarketIntelligence()` | Parallel AI | `PARALLEL_API_KEY` |
| Box Office Comps | `toolLookupBoxOfficeComps()` | Static registry (curated) | None |
| Casting Analysis | `toolAnalyzePerformerArchetype()` | Static registry (curated) | None |
| **IBM Risk Assessment** | **`toolCallIBMWatsonx()`** | **IBM watsonx.ai (Granite)** | **`IBM_WATSONX_API_KEY` + `IBM_WATSONX_PROJECT_ID`** |
| Concept Deconstruction | Gemini Step 2 | Google Gemini API | `GEMINI_API_KEY` |
| Dynamic Scoring | `computeDynamicScores()` Gemini Step 11 | Google Gemini API | `GEMINI_API_KEY` |

---

## MCP Architecture

### Bob MCP (development-time)

IBM Bob uses MCP during development to give Bob access to external tools while coding. This is configured in `.bob/mcp.json` and runs only during development sessions — it does NOT run in production.

### CineMatch MCP (runtime)

CineMatch's agent pipeline calls tools directly from `services/agent/tools.ts` as server-side `fetch()` calls. The "MCP layer" in CineMatch is the tool executor architecture in `orchestrator.ts` — each tool has a defined name, input, output, duration measurement, and citation output, matching the MCP tool contract specification.

The IBM watsonx.ai call follows the MCP tool invocation pattern:
1. Tool is registered with a name (`callIBMWatsonx`)
2. Tool receives structured input (title, genre, budget, pitch, themes)
3. Tool returns a `ToolExecutionResult<IBMRiskAnalysis>` with `success`, `durationMs`, `data`, `sourceCitations`
4. Result is passed back to the orchestrating agent

---

## Security

| Item | Status |
|---|---|
| `GEMINI_API_KEY` | Server-side only, never in client code |
| `PARALLEL_API_KEY` | Server-side only, no hardcoded fallback |
| `IBM_WATSONX_API_KEY` | Server-side only |
| `IBM_WATSONX_PROJECT_ID` | Server-side only |
| Firestore rules | Auth-scoped: `request.auth.uid == resource.data.userId` |
| Firestore writes | Every document stamped with `userId` |
| Firestore queries | Filtered by `userId` |
| `.env` | Git-ignored (`**/.env*` in `.gitignore`) |

---

## Environment Variables

Copy `.env.example` to `.env` and fill in real values. Never commit `.env`.

```bash
cp .env.example .env
```

Required for full functionality:
- `GEMINI_API_KEY` — Google AI Studio / Gemini API
- `PARALLEL_API_KEY` — Parallel AI dashboard
- `IBM_WATSONX_API_KEY` — IBM Cloud IAM
- `IBM_WATSONX_PROJECT_ID` — IBM watsonx.ai project

Optional (have defaults):
- `IBM_WATSONX_URL` — defaults to Dallas region
- `IBM_WATSONX_MODEL_ID` — defaults to `ibm/granite-3-8b-instruct`
- `APP_URL` — defaults to `http://localhost:3000`

---

## Running Locally

```bash
# Install dependencies
npm install   # or: bun install

# Copy env vars
cp .env.example .env
# Fill in: GEMINI_API_KEY, PARALLEL_API_KEY, IBM_WATSONX_API_KEY, IBM_WATSONX_PROJECT_ID

# Start dev server
npm run dev
```

Open http://localhost:3000

---

## Firebase Setup

1. Firestore rules are in `firestore.rules` — deploy them:
   ```bash
   npx firebase-tools deploy --only firestore:rules
   ```
2. Add your deployment domain to Firebase Console → Authentication → Authorized Domains.

---

## Hackathon Track

**Agentic Cinema: The Blockbuster Hackathon — IBM Partner Track**

Key requirements satisfied:
- ✅ Gemini AI (concept deconstruction + dynamic scoring)
- ✅ Google Cloud (deployed to Cloud Run, standalone Next.js)
- ✅ IBM Bob (development IDE — entire project built with IBM Bob)
- ✅ IBM watsonx.ai (runtime genre risk assessment in Step 4)
- ✅ Agentic workflow (11-step multi-agent pipeline with real tool calls)
- ✅ Parallel research (live market intelligence via Parallel AI)
- ✅ Firebase Authentication
- ✅ Firestore (auth-scoped rules + userId isolation)
- ✅ Server-side secrets only
- ✅ Dynamic scoring (Gemini synthesizes tool evidence into scores)
