'use client';

import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Award, 
  Download, 
  Trash2, 
  Clock, 
  ChevronRight
} from 'lucide-react';
import { CineMatchReport } from '@/types/cinematch';
import { exportReportAsJSON, exportReportAsMarkdown } from '@/services/pdfExport';

interface ReportsViewProps {
  reports: CineMatchReport[];
  onOpenReport: (report: CineMatchReport) => void;
  onDeleteReport: (reportId: string) => void;
}

export default function ReportsView({ reports, onOpenReport, onDeleteReport }: ReportsViewProps) {
  const [search, setSearch] = useState('');

  const filtered = reports.filter(r => 
    r.projectTitle.toLowerCase().includes(search.toLowerCase()) ||
    r.executiveSummary.overallAssessment.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div id="reports-archive-view" className="space-y-8 animate-fadeIn text-slate-100">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-2xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151928] border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <FileText className="w-3.5 h-3.5" />
            <span>Studio Intelligence Dossiers</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Generated Reports Archive
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Comprehensive market viability dossiers, multi-vector comps, and talent packaging intelligence briefs.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-64">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
          <input 
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search dossiers..."
            className="w-full pl-9 pr-3 py-2 bg-[#121622] border border-[#202738] rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* REPORTS LIST */}
      <div className="space-y-4">
        {filtered.map((report) => (
          <div 
            key={report.id}
            id={`report-item-${report.id}`}
            className="p-6 rounded-3xl bg-[#0e111a] border border-[#1e2436] hover:border-indigo-500/50 shadow-xl transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-purple-400" />
                  Score: {report.marketViabilityScore}/100
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {report.date}
                </span>
                <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  Confidence: {report.confidenceScore}%
                </span>
              </div>

              <div>
                <h3 
                  onClick={() => onOpenReport(report)}
                  className="text-xl font-bold text-white hover:text-indigo-400 cursor-pointer transition-colors"
                >
                  {report.projectTitle}
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                  {report.executiveSummary.overallAssessment}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
                <span>{report.comparableFilms.length} Comps Mapped</span>
                <span>• {report.castingIntelligence.length} Performer Matches</span>
                <span>• {report.researchSources.length} Verified Sources</span>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-2 self-start lg:self-center shrink-0">
              <button
                onClick={() => onOpenReport(report)}
                className="px-4 py-2 rounded-2xl bg-indigo-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-opacity flex items-center gap-1.5"
              >
                <span>Open Dossier</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => exportReportAsMarkdown(report)}
                title="Download Markdown"
                className="p-2.5 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] text-slate-300 hover:text-indigo-400 transition-colors"
              >
                <Download className="w-4 h-4 text-indigo-400" />
              </button>

              <button
                onClick={() => exportReportAsJSON(report)}
                title="Download JSON"
                className="p-2.5 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
              </button>

              <button
                onClick={() => onDeleteReport(report.id)}
                title="Delete Report"
                className="p-2.5 rounded-2xl bg-[#141824] hover:bg-rose-500/20 border border-[#22293d] hover:border-rose-500/40 text-slate-400 hover:text-rose-400 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

