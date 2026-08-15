'use client';

import React from 'react';
import { 
  Clapperboard, 
  Sparkles, 
  TrendingUp, 
  Film, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Zap,
  Cpu,
  BarChart3,
  ShieldCheck,
  Globe2,
  Compass,
  Play
} from 'lucide-react';

interface LandingViewProps {
  onStartAnalysis: () => void;
  onExploreDemo: () => void;
  onViewCompliance?: () => void;
}

export default function LandingView({ onStartAnalysis, onExploreDemo, onViewCompliance }: LandingViewProps) {
  return (
    <div id="landing-page-view" className="space-y-12 py-2 animate-fadeIn text-slate-100">
      {/* HERO SECTION - GOOGLE STITCH DARK CINEMATIC */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0e111a] border border-[#1e2436] p-8 md:p-14 text-center shadow-2xl">
        {/* Luminous Ambient Glows */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-pink-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -right-20 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          {/* Hackathon Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#151928] border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wide shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-spin" style={{ animationDuration: '10s' }} />
            <span>Agentic Cinema • The Blockbuster Hackathon</span>
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span className="text-pink-400 font-mono">Gemini 3.7 + GCP Agent Builder</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            <span className="electric-gradient-text">CineMatch</span>
            <span className="block text-2xl sm:text-3xl md:text-4xl font-normal text-slate-200 mt-2">
              Next-Gen Autonomous AI Film Development Intelligence
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
            Empowering screenwriters, producers, and studio executives to stress-test film pitches, benchmark historical comps, and optimize talent packaging through an autonomous 11-step multi-agent reasoning architecture.
          </p>

          {/* Primary Action Buttons */}
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-btn-analyze"
              onClick={onStartAnalysis}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm hover:opacity-95 transition-all shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 group hover:scale-[1.02]"
            >
              <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>Launch Autonomous Analysis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              id="hero-btn-demo"
              onClick={onExploreDemo}
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] text-slate-200 font-semibold text-sm transition-all hover:border-indigo-500/50 shadow-md flex items-center justify-center gap-2"
            >
              <Film className="w-4 h-4 text-indigo-400" />
              <span>Explore Studio Slates</span>
            </button>
          </div>

          {/* Key Differentiators Chips */}
          <div className="pt-6 border-t border-[#1a1f2e] max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1.5 bg-[#121622] text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/20">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> 11-Step Multi-Agent Pipeline
            </span>
            <span className="flex items-center gap-1.5 bg-[#121622] text-pink-300 px-3 py-1 rounded-full border border-pink-500/20">
              <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" /> Factual Trade Source Grounding
            </span>
            <span className="flex items-center gap-1.5 bg-[#121622] text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Partner MCP & Parallel Tooling
            </span>
          </div>
        </div>
      </section>

      {/* THREE CORE PILLARS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Market Momentum */}
        <div 
          id="prop-card-market"
          className="p-7 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl hover:border-indigo-500/50 hover:shadow-indigo-500/10 transition-all group space-y-4 relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1.5 flex items-center gap-2">
              1. Market Momentum
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Synthesize buyer demand velocity, box office recovery curves, and SVOD acquisition trends across North American and international territories.
            </p>
          </div>
          <div className="pt-2 space-y-2 text-xs font-medium">
            <div className="flex items-center gap-2 text-indigo-300 bg-[#131725] px-3 py-1.5 rounded-xl border border-indigo-500/20">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              Theatrical vs Streaming Window Valuation
            </div>
            <div className="flex items-center gap-2 text-purple-300 bg-[#131725] px-3 py-1.5 rounded-xl border border-purple-500/20">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              Global Festival Pre-Sales & Co-Production Trends
            </div>
          </div>
        </div>

        {/* Card 2: Comparative Cinema */}
        <div 
          id="prop-card-comps"
          className="p-7 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl hover:border-purple-500/50 hover:shadow-purple-500/10 transition-all group space-y-4 relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform">
            <Film className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1.5 flex items-center gap-2">
              2. Comparative Cinema
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Benchmark concepts against authentic theatrical releases with verified budget-to-gross multiples, narrative lessons, and source citations.
            </p>
          </div>
          <div className="pt-2 space-y-2 text-xs font-medium">
            <div className="flex items-center gap-2 text-pink-300 bg-[#131725] px-3 py-1.5 rounded-xl border border-pink-500/20">
              <span className="w-2 h-2 rounded-full bg-pink-400" />
              Multi-Vector Thematic Comps Matrix
            </div>
            <div className="flex items-center gap-2 text-amber-300 bg-[#131725] px-3 py-1.5 rounded-xl border border-amber-500/20">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Verified Box Office Mojo & The Numbers Records
            </div>
          </div>
        </div>

        {/* Card 3: Casting Intelligence */}
        <div 
          id="prop-card-casting"
          className="p-7 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl hover:border-pink-500/50 hover:shadow-pink-500/10 transition-all group space-y-4 relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-600 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-pink-500/20 group-hover:scale-105 transition-transform">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1.5 flex items-center gap-2">
              3. Casting Intelligence
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Evaluate performer fit based on public filmography, genre mastery, and critical reception under strict potential fit safeguards.
            </p>
          </div>
          <div className="pt-2 space-y-2 text-xs font-medium">
            <div className="flex items-center gap-2 text-emerald-300 bg-[#131725] px-3 py-1.5 rounded-xl border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Performer Archetype Alignment Scoring
            </div>
            <div className="flex items-center gap-2 text-cyan-300 bg-[#131725] px-3 py-1.5 rounded-xl border border-cyan-500/20">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              International Territory Pre-Sales Pull
            </div>
          </div>
        </div>
      </section>

      {/* 11-STEP MULTI-AGENT ROADMAP */}
      <section className="p-8 md:p-10 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-indigo-400 font-bold bg-indigo-500/10 px-3.5 py-1 rounded-full border border-indigo-500/20">
            Autonomous Agent Orchestration
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            The 11-Step Agentic Intelligence Pipeline
          </h2>
          <p className="text-sm text-slate-400">
            Four specialized agents collaborate autonomously to convert raw screenplay pitches into evidence-backed studio dossiers.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 text-center">
          {[
            { step: '01', role: 'Director', title: 'Concept Ingestion', desc: 'Narrative DNA & parameters' },
            { step: '02', role: 'Director', title: 'Deep Analysis', desc: 'Archetypes & research goals' },
            { step: '03', role: 'Director', title: 'Research Plan', desc: 'Structured query objectives' },
            { step: '04', role: 'Research', title: 'Tool / MCP Use', desc: 'Partner MCP & Parallel API' },
            { step: '05', role: 'Analyst', title: 'Evidence Matrix', desc: 'FACT vs AI interpretation' },
            { step: '06', role: 'Casting', title: 'Studio Dossier', desc: 'Report & Exportable PDF' }
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#121622] border border-[#202738] hover:border-indigo-500/40 transition-colors space-y-1.5 text-left">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-indigo-300 px-2 py-0.5 rounded-md bg-indigo-500/20 border border-indigo-500/30">
                  {item.step}
                </span>
                <span className="text-[9px] font-semibold text-purple-300 bg-purple-500/15 px-2 py-0.5 rounded-full border border-purple-500/20">
                  {item.role}
                </span>
              </div>
              <h4 className="text-xs font-bold text-white pt-1">{item.title}</h4>
              <p className="text-[11px] text-slate-400 leading-snug">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMPLIANCE & READY BANNER */}
      <section className="p-8 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-3 py-0.5 rounded-full text-xs font-medium border border-white/20">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            <span>Hackathon Verified • Google Cloud + Gemini 3.7 + Partner MCP</span>
          </div>
          <h3 className="text-2xl font-bold text-white">Ready to evaluate your film development slate?</h3>
          <p className="text-xs text-indigo-100">Test an original film premise or inspect real-time studio case studies instantly.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onStartAnalysis}
            className="px-6 py-3 rounded-2xl bg-white text-indigo-950 font-bold text-xs hover:bg-slate-100 transition-all shadow-lg hover:scale-[1.02]"
          >
            Start New Film Analysis
          </button>
          {onViewCompliance && (
            <button
              onClick={onViewCompliance}
              className="px-5 py-3 rounded-2xl bg-indigo-950/40 text-white border border-white/30 text-xs font-semibold hover:bg-indigo-950/60 transition-colors backdrop-blur-md"
            >
              View Compliance Matrix
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

