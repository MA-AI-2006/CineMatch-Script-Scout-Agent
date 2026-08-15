'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  Users, 
  Film, 
  BookOpenCheck, 
  FileDown, 
  Printer, 
  ChevronRight, 
  ExternalLink, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldCheck, 
  Layers,
  ArrowLeft,
  Check
} from 'lucide-react';
import { CineMatchReport, FilmProject } from '@/types/cinematch';
import { exportReportAsJSON, exportReportAsMarkdown, triggerPrintReport } from '@/services/pdfExport';

interface ReportViewProps {
  report: CineMatchReport;
  project?: FilmProject;
  onBackToProjects: () => void;
  onReAnalyze: () => void;
}

export default function ReportView({ report, onBackToProjects, onReAnalyze }: ReportViewProps) {
  const [activeTab, setActiveTab] = useState<'summary' | 'comps' | 'casting' | 'signals' | 'sources' | 'dna'>('summary');
  const [copied, setCopied] = useState(false);

  const getScoreGradient = (score: number) => {
    if (score >= 85) return 'from-indigo-500 via-purple-500 to-pink-500';
    if (score >= 75) return 'from-purple-500 to-pink-500';
    if (score >= 60) return 'from-amber-500 to-orange-500';
    return 'from-rose-500 to-pink-600';
  };

  const handleCopyMarkdown = () => {
    exportReportAsMarkdown(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="cinematch-report-container" className="space-y-8 animate-fadeIn max-w-6xl mx-auto text-slate-100">
      {/* TOP CONTROLS & BREADCRUMBS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1e2436]">
        <button
          onClick={onBackToProjects}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects Slate</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            id="btn-export-markdown"
            onClick={handleCopyMarkdown}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] text-xs font-semibold text-slate-200 shadow-sm transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <FileDown className="w-3.5 h-3.5 text-indigo-400" />}
            <span>{copied ? 'Dossier Downloaded' : 'Export Studio Dossier (MD)'}</span>
          </button>

          <button
            id="btn-export-json"
            onClick={() => exportReportAsJSON(report)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] text-xs font-semibold text-slate-200 shadow-sm transition-all"
          >
            <FileDown className="w-3.5 h-3.5 text-cyan-400" />
            <span>JSON</span>
          </button>

          <button
            id="btn-print-report"
            onClick={triggerPrintReport}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] text-xs font-semibold text-slate-200 shadow-sm transition-all"
          >
            <Printer className="w-3.5 h-3.5 text-slate-400" />
            <span>Print Dossier</span>
          </button>

          <button
            id="btn-reanalyze-report"
            onClick={onReAnalyze}
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/20 hover:opacity-95 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Re-Analyze</span>
          </button>
        </div>
      </div>

      {/* HERO HEADER & TITLE */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-500/10 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
              Studio Intelligence Dossier
            </span>
            <span className="text-xs font-mono text-slate-400">
              Date: {report.date}
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Verified Multi-Agent
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            {report.projectTitle}
          </h2>

          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
            {report.conceptBreakdown?.coreHook || report.executiveSummary.overallAssessment}
          </p>
        </div>

        {/* HERO MARKET VIABILITY SCORE */}
        <div className="relative z-10 flex items-center gap-5 p-5 rounded-2xl bg-[#141824] border border-[#262e44] shadow-xl shrink-0">
          <div className={`relative flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-tr ${getScoreGradient(report.marketViabilityScore)} text-white shadow-xl shadow-indigo-500/25`}>
            <div className="text-center">
              <span className="text-3xl font-extrabold">{report.marketViabilityScore}</span>
              <span className="text-[9px] block uppercase font-mono opacity-90">/ 100</span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Market Viability
            </span>
            <h4 className="text-sm font-bold text-white">
              {report.marketViabilityScore >= 85 ? 'High Commercial Profile' : report.marketViabilityScore >= 75 ? 'Strong Distribution Profile' : 'Moderate Profile'}
            </h4>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Confidence: {report.confidenceScore}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* COMPONENT SCORES BREAKDOWN */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { label: 'Market Momentum', val: report.componentScores.marketMomentum, color: 'from-indigo-500 to-cyan-500' },
          { label: 'Audience Fit', val: report.componentScores.audienceFit, color: 'from-purple-500 to-indigo-500' },
          { label: 'Competitive Position', val: report.componentScores.competitivePosition, color: 'from-pink-500 to-purple-500' },
          { label: 'Concept Differentiation', val: report.componentScores.conceptDifferentiation, color: 'from-amber-500 to-pink-500' },
          { label: 'Genre Alignment', val: report.componentScores.genreAlignment, color: 'from-emerald-500 to-cyan-500' },
        ].map((item, idx) => (
          <div key={idx} className="p-4 rounded-2xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="truncate font-medium">{item.label}</span>
              <span className="text-indigo-400 font-bold font-mono">{item.val}%</span>
            </div>
            <div className="w-full h-2 bg-[#141824] rounded-full overflow-hidden border border-[#22293d]">
              <div 
                className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                style={{ width: `${item.val}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* NAVIGATION TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-[#1e2436]">
        {[
          { id: 'summary', label: 'Executive Summary', icon: FileDown },
          { id: 'dna', label: 'Concept DNA', icon: Layers },
          { id: 'comps', label: `Comparable Films (${report.comparableFilms.length})`, icon: Film },
          { id: 'casting', label: `Casting Intelligence (${report.castingIntelligence.length})`, icon: Users },
          { id: 'signals', label: 'Market Signals', icon: TrendingUp },
          { id: 'sources', label: `Research & Citations (${report.researchSources.length})`, icon: BookOpenCheck },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' 
                  : 'text-slate-400 hover:text-white hover:bg-[#141824]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT: 1. EXECUTIVE SUMMARY */}
      {activeTab === 'summary' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Executive Summary Big Card */}
          <div className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#1a1f2e] pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">Executive Summary</h3>
                <p className="text-xs text-slate-400 mt-0.5">High-level strategic briefing tailored for studio heads and development executives.</p>
              </div>
              <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
                Studio Briefing
              </span>
            </div>

            {/* Overall Assessment */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Overall Strategic Assessment</span>
              <p className="text-sm text-slate-200 leading-relaxed font-normal bg-[#121622] p-5 rounded-2xl border border-[#202738]">
                {report.executiveSummary.overallAssessment}
              </p>
            </div>

            {/* Opportunity & Risk 2-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Key Commercial Opportunity</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {report.executiveSummary.keyOpportunity}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-rose-500/10 border border-rose-500/25 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-xs">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>Key Structural Risk & Mitigation</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {report.executiveSummary.keyRisk}
                </p>
              </div>
            </div>

            {/* Recommended Positioning & Next Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-[#121622] border border-[#202738] space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">Recommended Positioning</span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {report.executiveSummary.recommendedPositioning}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#121622] border border-[#202738] space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">Recommended Next Step</span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {report.executiveSummary.recommendedNextStep}
                </p>
              </div>
            </div>
          </div>

          {/* Methodology Safe Banner */}
          <div className="p-4 rounded-2xl bg-[#121622] border border-indigo-500/30 flex items-start gap-3 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <span>
              <strong>Methodology Note:</strong> This assessment is an AI-assisted analysis synthesizing historical comparative releases, genre trade indicators, and talent packaging algorithms with real source citations.
            </span>
          </div>
        </div>
      )}

      {/* TAB CONTENT: 2. CONCEPT DNA */}
      {activeTab === 'dna' && (
        <div className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-6 animate-fadeIn">
          <div className="border-b border-[#1a1f2e] pb-4">
            <h3 className="text-xl font-bold text-white">Concept & Narrative DNA</h3>
            <p className="text-xs text-slate-400 mt-0.5">Structural analysis of the core premise, thematic weight, and audience resonance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-[#121622] border border-[#202738] space-y-2">
              <span className="text-[11px] font-bold uppercase text-indigo-400">Target Audience Quadrant</span>
              <p className="text-sm font-semibold text-white">{report.conceptBreakdown?.targetQuadrant}</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#121622] border border-[#202738] space-y-2">
              <span className="text-[11px] font-bold uppercase text-purple-400">Pacing & Tone Guidance</span>
              <p className="text-xs text-slate-300 leading-relaxed">{report.conceptBreakdown?.pacingAndToneGuidance}</p>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-bold uppercase text-slate-400">Narrative Strengths</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {report.conceptBreakdown?.narrativeStrengths.map((str, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-2.5 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{str}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-bold uppercase text-slate-400">Structural Vulnerabilities & Watch-Outs</span>
            <div className="space-y-2">
              {report.conceptBreakdown?.structuralVulnerabilities.map((vuln, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-2.5 text-xs text-slate-200">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{vuln}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#121622] border border-[#202738] space-y-1.5">
            <span className="text-[11px] font-bold uppercase text-indigo-400">Thematic Resonance</span>
            <p className="text-xs text-slate-300 leading-relaxed">{report.conceptBreakdown?.thematicResonance}</p>
          </div>
        </div>
      )}

      {/* TAB CONTENT: 3. COMPARABLE FILMS */}
      {activeTab === 'comps' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 rounded-2xl bg-[#0e111a] border border-[#1e2436] flex items-center justify-between shadow-xl">
            <div>
              <h3 className="text-lg font-bold text-white">Comparable Film Benchmarks</h3>
              <p className="text-xs text-slate-400 mt-0.5">Historical financial records and thematic models for positioning calibration.</p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
              {report.comparableFilms.length} Comps Benchmarked
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {report.comparableFilms.map((comp) => (
              <div 
                key={comp.id}
                className="p-6 rounded-3xl bg-[#0e111a] border border-[#1e2436] hover:border-indigo-500/50 shadow-xl transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="font-bold text-indigo-400">{comp.genre}</span>
                    <span className="font-mono font-semibold">{comp.year}</span>
                  </div>

                  <h4 className="text-xl font-bold text-white">{comp.title}</h4>
                  
                  <div className="mt-3 p-3 rounded-2xl bg-[#121622] border border-[#202738] text-xs font-mono space-y-1 text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Budget:</span>
                      <span className="font-bold text-white">{comp.budget || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Gross / SVOD:</span>
                      <span className="text-emerald-400 font-bold">{comp.boxOfficeOrStreamingMetrics}</span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-1.5 text-xs">
                    <span className="text-[10px] font-bold uppercase text-slate-400">Why Comparable:</span>
                    <p className="text-slate-300 leading-relaxed">{comp.whyComparable}</p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {comp.relevantThemes.map((theme, i) => (
                      <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#141824] text-slate-300 border border-[#262e44]">
                        {theme}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#1a1f2e] space-y-2">
                  <div className="p-3 rounded-2xl bg-[#151928] border border-indigo-500/30 text-xs text-slate-200">
                    <span className="text-[10px] font-bold uppercase text-indigo-400 block mb-1">Key Studio Takeaway:</span>
                    <p className="text-[11px] leading-snug">{comp.keyTakeaway}</p>
                  </div>
                  
                  {comp.sourceCitations?.[0] && (
                    <a
                      href={comp.sourceCitations[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-semibold text-slate-400 hover:text-indigo-400 flex items-center gap-1 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>{comp.sourceCitations[0].publisher} ({comp.sourceCitations[0].type})</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* What CineMatch Learns */}
          <div className="p-6 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>What CineMatch Learns From These Comparisons</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {report.whatCineMatchLearns.map((lesson, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#121622] border border-[#202738] text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{lesson}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: 4. CASTING INTELLIGENCE */}
      {activeTab === 'casting' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 rounded-2xl bg-[#0e111a] border border-[#1e2436] flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xl">
            <div>
              <h3 className="text-lg font-bold text-white">Casting Intelligence & Performer Matches</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Performer fit evaluated strictly against publicly available filmography, critical reviews, and genre affinity.
              </p>
            </div>
            <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
              Zero Availability Speculation
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {report.castingIntelligence.map((performer) => (
              <div 
                key={performer.id}
                className="p-6 rounded-3xl bg-[#0e111a] border border-[#1e2436] hover:border-indigo-500/50 shadow-xl transition-all space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-bold uppercase text-slate-400">
                      {performer.roleNameOrArchetype}
                    </span>
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0">
                      Fit: {performer.castingFitScore}%
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-white">{performer.actorName}</h4>
                  
                  <div className="mt-4 space-y-2 text-xs">
                    <p className="text-slate-300 leading-relaxed bg-[#121622] p-3.5 rounded-2xl border border-[#202738]">
                      {performer.characterMatchDetails}
                    </p>
                  </div>

                  <div className="mt-3 space-y-1 text-xs">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Genre Track Record:</span>
                    <p className="text-slate-300 text-[11px] leading-snug">{performer.genreExperience}</p>
                  </div>

                  <div className="mt-3 space-y-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Professional Strengths:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {performer.professionalStrengths.map((str, i) => (
                        <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
                          {str}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#1a1f2e] space-y-2 text-[10px] text-slate-400">
                  <p className="leading-snug">{performer.publicEvidenceNote}</p>
                  {performer.evidenceLinks?.[0] && (
                    <a
                      href={performer.evidenceLinks[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-400 hover:underline flex items-center gap-1 font-semibold mt-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>{performer.evidenceLinks[0].title}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: 5. MARKET SIGNALS */}
      {activeTab === 'signals' && (
        <div className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-6 animate-fadeIn">
          <div className="border-b border-[#1a1f2e] pb-4">
            <h3 className="text-xl font-bold text-white">Market Signals & Distribution Telemetry</h3>
            <p className="text-xs text-slate-400 mt-0.5">Real-time indicators tracking audience demand vectors and distributor acquisition velocity.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {report.marketSignals.map((signal, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#121622] border border-[#202738] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-slate-400">{signal.category}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {signal.momentum}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white">{signal.name}</h4>
                <p className="text-xs font-mono font-bold text-indigo-400">{signal.metric}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{signal.details}</p>
                {signal.source && (
                  <span className="text-[10px] font-mono text-slate-500 block pt-1">
                    Source: {signal.source}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: 6. RESEARCH SOURCES */}
      {activeTab === 'sources' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 rounded-2xl bg-[#0e111a] border border-[#1e2436] flex items-center justify-between shadow-xl">
            <div>
              <h3 className="text-lg font-bold text-white">Verified Research Sources & Citations</h3>
              <p className="text-xs text-slate-400 mt-0.5">Factual cinema industry evidence powering this report.</p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
              {report.researchSources.length} Primary Citations
            </span>
          </div>

          <div className="space-y-3">
            {report.researchSources.map((source) => (
              <div 
                key={source.id}
                className="p-5 rounded-2xl bg-[#0e111a] border border-[#1e2436] hover:border-indigo-500/50 shadow-xl transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
                      {source.type}
                    </span>
                    <span className="text-xs font-bold text-white">{source.title}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{source.finding}</p>
                  <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500">
                    <span>Publisher: {source.publisher}</span>
                    {source.credibilityTier && <span>• {source.credibilityTier}</span>}
                  </div>
                </div>

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] text-xs font-semibold text-indigo-300 flex items-center gap-1.5 transition-colors self-start md:self-center"
                >
                  <span>Open Source</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

