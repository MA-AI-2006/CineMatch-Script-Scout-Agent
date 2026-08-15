'use client';

import React, { useState } from 'react';
import { 
  FolderGit2, 
  PlusCircle, 
  Search, 
  Award, 
  Clock, 
  Trash2, 
  ChevronRight
} from 'lucide-react';
import { FilmProject } from '@/types/cinematch';

interface MyProjectsViewProps {
  projects: FilmProject[];
  onOpenProject: (projectId: string) => void;
  onNewAnalysis: () => void;
  onDeleteProject: (projectId: string) => void;
}

export default function MyProjectsView({
  projects,
  onOpenProject,
  onNewAnalysis,
  onDeleteProject
}: MyProjectsViewProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'high' | 'completed' | 'drafts'>('all');

  const filtered = projects.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.logline && p.logline.toLowerCase().includes(search.toLowerCase())) ||
      p.genre.toLowerCase().includes(search.toLowerCase());

    if (!matchSearch) return false;
    if (filter === 'high') return (p.marketScore || 0) >= 80;
    if (filter === 'completed') return p.status === 'Completed';
    if (filter === 'drafts') return p.status === 'Draft';
    return true;
  });

  return (
    <div id="my-projects-slate-view" className="space-y-8 animate-fadeIn text-slate-100">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-2xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151928] border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Studio Development Pipeline</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            My Projects Slate
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Manage your film concepts, script treatments, and associated multi-vector intelligence dossiers.
          </p>
        </div>

        <button
          id="btn-slate-new-project"
          onClick={onNewAnalysis}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-xs hover:opacity-95 transition-all shadow-lg shadow-indigo-500/25 self-start md:self-auto shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* SEARCH & FILTERS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: 'all', label: `All Projects (${projects.length})` },
            { id: 'high', label: 'High Potential (Score ≥ 80)' },
            { id: 'completed', label: 'Completed Dossiers' },
            { id: 'drafts', label: 'Drafts' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
                filter === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-[#141824] text-slate-400 hover:text-white border border-[#22293d] hover:bg-[#1a2030]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
          <input 
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-9 pr-3 py-2 bg-[#121622] border border-[#202738] rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* PROJECTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => {
          const score = project.marketScore;
          return (
            <div 
              key={project.id}
              id={`slate-card-${project.id}`}
              className="p-6 rounded-3xl bg-[#0e111a] border border-[#1e2436] hover:border-indigo-500/50 shadow-xl transition-all flex flex-col justify-between space-y-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-[#151928] text-indigo-300 border border-indigo-500/30">
                    {project.genre} {project.subgenre ? `• ${project.subgenre}` : ''}
                  </span>
                  {score ? (
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                      <Award className="w-3 h-3 text-purple-400" />
                      {score}/100
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#141824] text-slate-400 border border-[#262e44]">
                      {project.status}
                    </span>
                  )}
                </div>

                <h3 
                  onClick={() => onOpenProject(project.id)}
                  className="text-xl font-bold text-white hover:text-indigo-400 cursor-pointer transition-colors"
                >
                  {project.title}
                </h3>

                <p className="text-xs text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                  {project.logline || project.pitch}
                </p>

                <div className="mt-4 pt-3 border-t border-[#1a1f2e] text-[11px] text-slate-400 space-y-1">
                  {project.budgetRange && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Budget Tier:</span>
                      <span className="font-semibold text-slate-300">{project.budgetRange}</span>
                    </div>
                  )}
                  {project.targetAudience && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Audience:</span>
                      <span className="truncate max-w-[160px] font-semibold text-slate-300">{project.targetAudience}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1a1f2e] flex items-center justify-between">
                <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                  <Clock className="w-3 h-3" /> {project.updatedAt}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenProject(project.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:opacity-95 shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1"
                  >
                    <span>{project.reportId ? 'View Dossier' : 'Analyze'}</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => onDeleteProject(project.id)}
                    title="Delete Project"
                    className="p-1.5 rounded-xl bg-[#141824] hover:bg-rose-500/20 border border-[#22293d] hover:border-rose-500/40 text-slate-400 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

