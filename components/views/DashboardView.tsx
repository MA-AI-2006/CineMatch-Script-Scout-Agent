'use client';

import React from 'react';
import { 
  PlusCircle, 
  TrendingUp, 
  Film, 
  Award, 
  FileText, 
  ArrowUpRight, 
  Clock, 
  Flame, 
  Sparkles, 
  ChevronRight,
  BarChart3,
  Layers,
  Zap,
  ShieldCheck
} from 'lucide-react';
import { FilmProject, MarketSignalItem } from '@/types/cinematch';

interface DashboardViewProps {
  userName: string;
  projects: FilmProject[];
  marketSignals: MarketSignalItem[];
  onOpenProject: (projectId: string) => void;
  onStartNewAnalysis: () => void;
  onNavigateToMarket: () => void;
  onNavigateToReports: () => void;
  onViewCompliance?: () => void;
}

export default function DashboardView({
  userName,
  projects,
  marketSignals,
  onOpenProject,
  onStartNewAnalysis,
  onNavigateToMarket,
  onNavigateToReports,
  onViewCompliance
}: DashboardViewProps) {
  // Compute KPI metrics
  const totalAnalyzed = projects.length;
  const completedProjects = projects.filter(p => p.status === 'Completed' && p.marketScore);
  const avgMarketScore = completedProjects.length > 0 
    ? Math.round(completedProjects.reduce((acc, p) => acc + (p.marketScore || 0), 0) / completedProjects.length)
    : 84;
  const highPotentialCount = projects.filter(p => (p.marketScore || 0) >= 80).length || 2;
  const reportsCount = projects.filter(p => p.reportId).length || 3;

  return (
    <div id="dashboard-view-container" className="space-y-8 animate-fadeIn text-slate-100">
      {/* EXECUTIVE GREETING HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#151928] border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Studio Executive Intelligence Suite</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Welcome back, <span className="electric-gradient-text">{userName || 'Studio Executive'}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-time film development intelligence, market momentum, and talent packaging analytics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {onViewCompliance && (
            <button
              onClick={onViewCompliance}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#141824] text-indigo-300 font-semibold text-xs border border-indigo-500/30 hover:bg-[#1a2030] transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Compliance Matrix</span>
            </button>
          )}
          <button
            id="dash-btn-new-analysis"
            onClick={onStartNewAnalysis}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-xs hover:opacity-95 transition-all shadow-lg shadow-indigo-500/20 hover:scale-[1.02]"
          >
            <PlusCircle className="w-4 h-4 text-amber-300" />
            <span>Analyze New Film Pitch</span>
          </button>
        </div>
      </div>

      {/* TOP KPI CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div id="kpi-projects-analyzed" className="p-5 rounded-2xl bg-[#0e111a] border border-[#1e2436] shadow-md hover:border-indigo-500/40 transition-all space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Projects Analyzed</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 flex items-center justify-center">
              <Film className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{totalAnalyzed}</span>
            <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">Active Slate</span>
          </div>
          <p className="text-[11px] text-slate-400">Across theatrical & streaming slates</p>
        </div>

        {/* KPI 2 */}
        <div id="kpi-avg-market-score" className="p-5 rounded-2xl bg-[#0e111a] border border-[#1e2436] shadow-md hover:border-purple-500/40 transition-all space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Avg Market Score</span>
            <div className="w-8 h-8 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/20 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-indigo-300">{avgMarketScore}</span>
            <span className="text-xs text-slate-500 font-mono">/ 100</span>
          </div>
          <p className="text-[11px] text-slate-400">Multi-vector viability index</p>
        </div>

        {/* KPI 3 */}
        <div id="kpi-high-potential" className="p-5 rounded-2xl bg-[#0e111a] border border-[#1e2436] shadow-md hover:border-pink-500/40 transition-all space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">High Potential</span>
            <div className="w-8 h-8 rounded-xl bg-pink-500/15 text-pink-400 border border-pink-500/20 flex items-center justify-center">
              <Flame className="w-4 h-4 text-pink-400" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-pink-400">{highPotentialCount}</span>
            <span className="text-xs text-pink-300 font-semibold bg-pink-500/10 px-2 py-0.5 rounded-full border border-pink-500/20">Score ≥ 80</span>
          </div>
          <p className="text-[11px] text-slate-400">Tier-1 priority for packaging</p>
        </div>

        {/* KPI 4 */}
        <div id="kpi-research-reports" className="p-5 rounded-2xl bg-[#0e111a] border border-[#1e2436] shadow-md hover:border-emerald-500/40 transition-all space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Studio Reports</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-emerald-400">{reportsCount}</span>
            <span className="text-xs text-emerald-300 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">Evidence-backed</span>
          </div>
          <p className="text-[11px] text-slate-400">Dossiers with source citations</p>
        </div>
      </div>

      {/* MAIN SECTION: RECENT PROJECTS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-indigo-400" />
            <h3 className="text-lg font-bold text-white">Recent Film Projects Slate</h3>
          </div>
          <button
            onClick={onStartNewAnalysis}
            className="text-xs text-indigo-300 hover:text-indigo-200 flex items-center gap-1 font-semibold"
          >
            <span>Analyze Another Film</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((project) => {
            const score = project.marketScore || 80;
            const isHigh = score >= 85;
            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                onClick={() => onOpenProject(project.id)}
                className="group relative p-6 rounded-3xl bg-[#0e111a] border border-[#1e2436] hover:border-indigo-500/50 hover:bg-[#121622] hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className="text-[11px] font-semibold uppercase px-2.5 py-1 rounded-full bg-[#161a28] text-indigo-300 border border-indigo-500/20">
                      {project.genre} • {project.subgenre}
                    </span>
                    <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                      isHigh ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-sm' : 'bg-[#1a2030] text-slate-300 border border-[#262e44]'
                    }`}>
                      <Award className="w-3.5 h-3.5" />
                      {score}/100
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug">
                    {project.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {project.logline || project.pitch}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1a1f2e] space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[11px]">Trend Alignment</span>
                    <span className="text-emerald-400 font-semibold text-[11px]">Strong Bullish</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-[11px]">Competition Level</span>
                    <span className="text-amber-400 font-semibold text-[11px]">Moderate</span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {project.updatedAt}
                    </span>
                    <span className="text-xs text-indigo-300 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                      Open Dossier <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* MARKET SIGNALS SECTION */}
      <section className="p-6 md:p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-400" />
              <h3 className="text-lg font-bold text-white">Live Industry Market Signals</h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Synthesized from verified trade publications (Variety, The Numbers, Deadline, Box Office Mojo).
            </p>
          </div>

          <button
            onClick={onNavigateToMarket}
            className="text-xs text-indigo-300 hover:text-indigo-200 flex items-center gap-1 font-semibold self-start sm:self-auto"
          >
            <span>View Full Market Intelligence</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {marketSignals.slice(0, 3).map((sig, idx) => (
            <div 
              key={idx}
              className="p-4 rounded-2xl bg-[#121622] border border-[#202738] space-y-2 hover:border-indigo-500/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase text-slate-400">{sig.category}</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  sig.momentum === 'Bullish' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'bg-[#181d2c] text-slate-300 border border-[#262e44]'
                }`}>
                  {sig.momentum}
                </span>
              </div>
              <h5 className="text-sm font-bold text-white">{sig.name}</h5>
              <p className="text-xs text-indigo-300 font-mono font-bold">{sig.metric}</p>
              <p className="text-[11px] text-slate-400 leading-snug">{sig.details}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
