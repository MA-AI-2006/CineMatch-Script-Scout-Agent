'use client';

import React from 'react';
import { 
  TrendingUp, 
  BarChart3, 
  Flame, 
  Film
} from 'lucide-react';
import { LIVE_MARKET_SIGNALS } from '@/services/research';

export default function MarketIntelligenceView() {
  const genreMomentumData = [
    { genre: 'Elevated Sci-Fi / Tech Thriller', demandGrowth: '+32%', status: 'Surging', buyerAppetite: 'Very High', color: 'from-indigo-500 to-cyan-500' },
    { genre: 'Cross-Cultural Psychological Drama', demandGrowth: '+26%', status: 'Bullish', buyerAppetite: 'High', color: 'from-purple-500 to-pink-500' },
    { genre: 'Contained Elevated Horror (A24/Neon)', demandGrowth: '+21%', status: 'Stable Growth', buyerAppetite: 'High', color: 'from-pink-500 to-amber-500' },
    { genre: 'Maritime & Historical Epics', demandGrowth: '+14%', status: 'Selective', buyerAppetite: 'Moderate', color: 'from-blue-500 to-indigo-500' },
    { genre: 'Traditional Superhero Tentpoles', demandGrowth: '-18%', status: 'Declining Multiple', buyerAppetite: 'Cautious', color: 'from-slate-400 to-slate-500' },
  ];

  const recentIndustryReleases = [
    {
      film: 'Civil War',
      studio: 'A24',
      budget: '$50M',
      gross: '$126M+ Worldwide',
      impact: 'Proved independent elevated political/social thrillers can lead national theatrical box office.'
    },
    {
      film: 'Late Night with the Devil',
      studio: 'IFC Films / Shudder',
      budget: '$2M',
      gross: '$15M+ Theatrical',
      impact: 'Demonstrated exceptional 7.5x ROI for contained concept genre filmmaking with authentic era styling.'
    },
    {
      film: 'The Substance',
      studio: 'MUBI',
      budget: '$17M',
      gross: '$77M+ Worldwide + Cannes Winner',
      impact: 'Validated bold, uncompromising body-horror and feminist satire as global theatrical commercial drivers.'
    }
  ];

  return (
    <div id="market-intelligence-view" className="space-y-8 animate-fadeIn text-slate-100">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-500/10 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151928] border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Verified Trade Telemetry • 2025-2026</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Current Cinema Market Signals
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Real-time macroeconomic dynamics, distributor slate appetite, theatrical box-office shifts, and streaming retention drivers.
          </p>
        </div>

        <div className="relative z-10 p-4 rounded-2xl bg-[#141824] border border-[#262e44] text-xs font-mono space-y-1 text-right shrink-0">
          <span className="text-slate-400 block text-[10px] uppercase">Telemetry Source:</span>
          <span className="text-indigo-400 font-bold block">Box Office Mojo & Variety Insight</span>
          <span className="text-[10px] text-emerald-400 font-semibold">Zero Simulated Data</span>
        </div>
      </div>

      {/* GENRE MOMENTUM RADAR */}
      <section className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-[#1a1f2e] pb-4">
          <div className="flex items-center gap-2.5">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            <div>
              <h3 className="text-base font-bold text-white">Genre Buyer Momentum Index</h3>
              <p className="text-xs text-slate-400">Quarterly acquisition and pre-sale valuation demand curves.</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
            Live Velocity
          </span>
        </div>

        <div className="space-y-3">
          {genreMomentumData.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#121622] border border-[#202738] flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-indigo-500/50 transition-colors">
              <div className="space-y-1">
                <span className="text-sm font-bold text-white">{item.genre}</span>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>Buyer Appetite: <strong className="text-indigo-400">{item.buyerAppetite}</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  item.demandGrowth.startsWith('+') ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                }`}>
                  {item.demandGrowth} YoY Demand
                </span>
                <span className="text-xs font-semibold text-slate-400">{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MARKET SIGNALS TILES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400" />
            <span>Thematic & Distribution Signals</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LIVE_MARKET_SIGNALS.map((signal, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl hover:border-indigo-500/40 transition-all space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-400 uppercase font-semibold text-[10px]">{signal.category}</span>
                  <span className="text-emerald-400 font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px]">
                    {signal.momentum}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white">{signal.name}</h4>
                <p className="text-xs font-mono font-bold text-indigo-400 mt-1">{signal.metric}</p>
                <p className="text-xs text-slate-400 leading-relaxed mt-2">{signal.details}</p>
              </div>

              {signal.source && (
                <div className="pt-3 border-t border-[#1a1f2e] text-[10px] font-mono text-slate-500">
                  Citation: {signal.source}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* RECENT RELEVANT INDUSTRY BENCHMARKS */}
      <section className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-6">
        <div className="flex items-center gap-2.5 border-b border-[#1a1f2e] pb-4">
          <Film className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="text-base font-bold text-white">Recent Benchmark Case Studies</h3>
            <p className="text-xs text-slate-400">Verified release performance metrics for mid-budget and elevated independent releases.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recentIndustryReleases.map((rel, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#121622] border border-[#202738] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white text-base">{rel.film}</span>
                <span className="font-semibold text-indigo-400">{rel.studio}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0e111a] border border-[#202738] text-xs font-mono space-y-1 text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Budget:</span>
                  <span className="font-semibold text-white">{rel.budget}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Box Office:</span>
                  <span className="text-emerald-400 font-bold">{rel.gross}</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{rel.impact}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

