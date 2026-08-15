'use client';

import React, { useState } from 'react';
import { HACKATHON_COMPLIANCE_CHECKLIST } from '@/services/agent/compliance';
import { ShieldCheck, CheckCircle2, Code2 } from 'lucide-react';

export default function ComplianceView() {
  const [filter, setFilter] = useState<'All' | 'Satisfied' | 'Ready for Token' | 'Architecture Implemented'>('All');

  const filteredItems = HACKATHON_COMPLIANCE_CHECKLIST.filter(item => {
    if (filter === 'All') return true;
    return item.status === filter;
  });

  const total = HACKATHON_COMPLIANCE_CHECKLIST.length;
  const satisfied = HACKATHON_COMPLIANCE_CHECKLIST.filter(i => i.status === 'Satisfied').length;

  return (
    <div id="compliance-view" className="space-y-8 animate-fadeIn text-slate-100">
      {/* HEADER BANNER */}
      <div className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-indigo-500/10 via-purple-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151928] border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Official Hackathon Compliance Verification</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Hackathon Rule & Architecture Matrix
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Comprehensive audit matrix verifying strict adherence to Google Cloud Agent Builder, Gemini 3.7 AI tooling, Partner MCP architecture, and server-side credential isolation.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-[#141824] p-5 rounded-2xl border border-[#262e44] shadow-xl shrink-0">
            <div className="text-center">
              <span className="text-3xl font-black text-indigo-400 font-mono">{satisfied}/{total}</span>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">Rules Satisfied</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="pt-6 border-t border-[#1a1f2e] flex flex-wrap items-center gap-2">
          {(['All', 'Satisfied', 'Ready for Token', 'Architecture Implemented'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                filter === tab 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' 
                  : 'bg-[#141824] text-slate-400 hover:text-white hover:bg-[#1a2030] border border-[#22293d]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* CHECKLIST CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((item, idx) => {
          return (
            <div 
              key={item.id}
              className="p-6 rounded-2xl bg-[#0e111a] border border-[#1e2436] hover:border-indigo-500/50 shadow-xl transition-all space-y-3 relative overflow-hidden group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono font-bold text-indigo-400 px-2 py-0.5 rounded bg-[#151928] border border-indigo-500/30">
                    REQ-{String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {item.status}
                </span>
              </div>

              <p className="text-xs text-slate-300 font-medium leading-relaxed">
                {item.requirement}
              </p>

              <div className="p-3 rounded-xl bg-[#121622] border border-[#202738] text-xs text-slate-300 space-y-1">
                <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider block">Verification Evidence:</span>
                <p className="text-[11px] leading-relaxed">{item.evidence}</p>
              </div>

              <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                  {item.codeReference}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

