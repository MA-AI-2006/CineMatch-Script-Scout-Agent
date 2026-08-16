# CineMatch AI Studio — Autonomous Film Development & Market Intelligence

**CineMatch** is an enterprise-grade studio intelligence platform engineered for studio heads, development executives, acquisitions teams, and packaging producers. CineMatch deploys four specialized autonomous AI agents to deconstruct screenplays, query verified box office trade telemetry, model performer star power, and generate investor-ready cinematic viability reports.

---

## 🔑 Firebase Authentication & Authorized Domains Configuration

If you are seeing `auth/unauthorized-domain` or `auth/admin-restricted-operation` errors when signing in with Google or Guest mode, follow these quick configuration steps:

### 1. Authorized Domains to Add
In your **[Firebase Console](https://console.firebase.google.com/)**:
1. Select your Firebase project: `cinematch-36361`
2. Navigate to **Build > Authentication > Settings > Authorized domains**
3. Click **Add domain** and enter each of the following domains:

```text
ais-dev-auauzzdtaxgk3tolt2lmub-413838864275.asia-southeast1.run.app
ais-pre-auauzzdtaxgk3tolt2lmub-413838864275.asia-southeast1.run.app
asia-southeast1.run.app
localhost
```

### 2. Enable Sign-In Providers
In **Authentication > Sign-in method**:
- **Google**: Enabled (Add project support email)
- **Email/Password**: Enabled
- **Anonymous**: Enabled (Required for native guest/demo sessions)

### 3. Firestore Database Security Rules
In your Firebase Console under **Build > Firestore Database > Rules**, update the rules to permit read/write for your collections:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

> **💡 Dual Persistence Engine:** The app uses local caching (`localStorage`) alongside Cloud Firestore. Your projects and reports are always saved locally even if Firestore permissions are restricted or offline.

---

## 🚀 Key Platform Features

### 1. 11-Stage Autonomous Agent Pipeline
- **Narrative Deconstructor (Director Agent):** Extracts loglines, core tropes, three-act structure, pacing risks, and tone shifts.
- **Trade Comps Vectorizer (Research Agent):** Scans real-time and historical box office data with trade citations (*Variety*, *Deadline*, *The Numbers*).
- **Valuation & Multiples Modeler (Financial Analyst):** Calculates P10/P50/P90 gross projections, budget-to-gross ratios, and recoupment waterfalls.
- **Star Power & Pre-Sales Fit (Casting Agent):** Suggests viable talent attachments with quadrant appeal scoring and international pre-sales indices.

### 2. Verified Citation Grounding
Every financial metric and trade comparative is linked to verifiable market data:
- Direct trade source links and timestamped citations.
- Explicit **Fact vs. AI Inference Matrix** to prevent hallucinated comps.
- Real-time SSE telemetry stream displaying agent thoughts, tool queries, and synthesis phases.

### 3. Studio Slate & Project Management
- Full lifecycle management for film slates from concept draft to greenlight evaluation.
- Dual-tier persistence with **Cloud Firestore** and local storage caching for uninterrupted offline workflow.
- PDF and JSON executive summary exports.

---

## 🛠️ Technology Stack

- **Framework:** Next.js 15+ (App Router, Server Components & Route Handlers)
- **AI Core:** Google Gemini 2.5 / 1.5 Flash via `@google/genai`
- **Real-Time Streaming:** Server-Sent Events (SSE) via dual-format event streaming
- **Database & Auth:** Firebase Firestore & Firebase Authentication
- **Styling & UI:** Tailwind CSS, Lucide React Icons
- **Visualizations:** Recharts & D3.js

---

## 💻 Getting Started

### 1. Clone & Install
```bash
git clone <repository-url>
cd cinematch
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory:

```env
# Gemini API Key (Server-Side Secret)
GEMINI_API_KEY=your_gemini_api_key_here

# Firebase Configuration (Optional if using built-in config)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=cinematch-36361.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=cinematch-36361
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=cinematch-36361.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Run Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## 🔒 Security & Privacy Architecture

- **Zero API Key Leakage:** All Gemini API queries and sensitive operations execute strictly server-side (`/app/api/*`).
- **Input Sanitization:** Screenplays, pitches, and user inputs are strictly typed and sanitized before processing.
- **Fail-Safe Fallbacks:** Comprehensive offline resilience ensuring work is never lost during network or quota fluctuations.
