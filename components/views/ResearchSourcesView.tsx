'use client';

import React, { useState } from 'react';
import { 
  ExternalLink, 
  Search, 
  Database
} from 'lucide-react';
import { VERIFIED_CINEMA_SOURCES_LIBRARY } from '@/services/research';

export default function ResearchSourcesView() {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [search, setSearch] = useState('');

  const categories: { label: string; value: string }[] = [
    { label: 'All Sources', value: 'all' },
    { label: 'Industry News', value: 'Industry News' },
    { label: 'Box Office', value: 'Box Office' },
    { label: 'Film Releases', value: 'Film Releases' },
    { label: 'Audience / Trends', value: 'Audience / Trends' },
    { label: 'Casting', value: 'Casting' },
    { label: 'Reviews', value: 'Reviews' },
  ];

  const filtered = VERIFIED_CINEMA_SOURCES_LIBRARY.filter(s => {
    const matchType = selectedType === 'all' || s.type === selectedType;
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.finding.toLowerCase().includes(search.toLowerCase()) ||
      s.publisher.toLowerCase().includes(search.toLowerCase()) ||
      s.topic.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div id="research-sources-view" className="space-y-8 animate-fadeIn text-slate-100">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-2xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151928] border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Database className="w-3.5 h-3.5" />
            <span>Verified Source Library</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Research Sources & Evidence Citations
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Every CineMatch report is grounded in factual cinema trade publications, verified box-office databases, and critical trade indices.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-64">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
          <input 
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search verified trade citations..."
            className="w-full pl-9 pr-3 py-2 bg-[#121622] border border-[#202738] rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* FILTER PILLS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedType(cat.value)}
            className={`px-4 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedType === cat.value
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                : 'bg-[#141824] text-slate-400 hover:text-white border border-[#22293d] hover:bg-[#1a2030]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* SOURCES DIRECTORY */}
      <div className="space-y-4">
        {filtered.map((source) => (
          <div 
            key={source.id}
            className="p-6 rounded-3xl bg-[#0e111a] border border-[#1e2436] hover:border-indigo-500/50 shadow-xl transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
                  {source.type}
                </span>
                <span className="text-sm font-bold text-white">{source.title}</span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {source.finding}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 font-medium">
                <span>Publisher: <strong className="text-slate-200">{source.publisher}</strong></span>
                {source.date && <span>• Date: {source.date}</span>}
                {source.credibilityTier && <span>• <strong className="text-emerald-400">{source.credibilityTier}</strong></span>}
                <span>• Topic: {source.topic}</span>
              </div>
            </div>

            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] hover:border-indigo-500/40 text-xs font-semibold text-indigo-300 flex items-center gap-1.5 transition-colors self-start md:self-center shrink-0"
            >
              <span>View Source</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

