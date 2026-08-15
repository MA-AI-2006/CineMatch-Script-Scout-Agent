'use client';

import React, { useState } from 'react';
import { 
  Clapperboard, 
  Sparkles, 
  UploadCloud, 
  FileText, 
  HelpCircle, 
  ArrowRight, 
  Bookmark, 
  CheckCircle2, 
  X,
  Layers,
  Globe2,
  DollarSign,
  MonitorPlay,
  Film,
  Zap,
  Cpu
} from 'lucide-react';
import { FilmProject, ReleaseFormat } from '@/types/cinematch';

interface NewAnalysisViewProps {
  onRunAnalysis: (project: FilmProject) => void;
  onSaveDraft: (project: FilmProject) => void;
}

export default function NewAnalysisView({ onRunAnalysis, onSaveDraft }: NewAnalysisViewProps) {
  const [title, setTitle] = useState('');
  const [logline, setLogline] = useState('');
  const [pitch, setPitch] = useState('');
  const [genre, setGenre] = useState('Sci-Fi');
  const [subgenre, setSubgenre] = useState('Psychological Thriller');
  const [targetAudience, setTargetAudience] = useState('Adults 18-39 (Prestige Genre & Festival Cinephiles)');
  const [region, setRegion] = useState('South Asia / International');
  const [language, setLanguage] = useState('Urdu & English');
  const [budgetRange, setBudgetRange] = useState('$4M - $8M');
  const [releaseFormat, setReleaseFormat] = useState<ReleaseFormat>('Theatrical');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [scriptSnippet, setScriptSnippet] = useState<string>('');

  const samplePresets = [
    {
      name: 'Echoes of Karachi (AI Thriller)',
      title: 'Echoes of Karachi',
      logline: 'A Pakistani university student develops an AI system capable of predicting murders before they happen, only to find his mentor next on the casualty ledger.',
      pitch: 'A prodigy at a top Karachi university develops a neural network capable of predicting impending murders by synthesizing civic sensor feeds and localized behavioural anomalies. Thrust into an existential cat-and-mouse game with deep-state enforcers, he discovers the algorithm has marked his revered academic mentor as the next target.',
      genre: 'Sci-Fi',
      subgenre: 'Psychological Thriller',
      targetAudience: 'Adults 18-39 (Elevated Sci-Fi & Cross-Cultural Thriller Cinephiles)',
      region: 'South Asia / Global',
      language: 'Urdu & English',
      budgetRange: '$4M - $8M',
      releaseFormat: 'Theatrical' as ReleaseFormat
    },
    {
      name: 'The Quantum Heist',
      title: 'The Quantum Heist',
      logline: 'A disgraced cryptographic physicist is coerced into stealing a quantum processor capable of breaking global financial encryption.',
      pitch: 'Set in Zurich and London, an exiled quantum physicist is recruited by a rogue international syndicate to execute an impossible heist inside a sub-zero particle lab. As the security net tightens, she discovers the heist is a smoke screen to execute an irreversible wipe of sovereign debt.',
      genre: 'Action',
      subgenre: 'Elevated Tech Thriller',
      targetAudience: 'Males 18-34, Secondary: Tech Enthusiasts 25-45',
      region: 'Western Europe / North America',
      language: 'English & German',
      budgetRange: '$18M - $30M',
      releaseFormat: 'Theatrical' as ReleaseFormat
    },
    {
      name: 'Whispers in the Pine',
      title: 'Whispers in the Pine',
      logline: 'An estranged forensic genealogist travels to an isolated Arctic settlement to investigate a century-old disappearance, uncovering an ancient ritual cult.',
      pitch: 'A forensic specialist investigates historical unclosed disappearances in northern Scandinavia, only to uncover that the community preserves an ancient pre-Christian pact requiring seasonal biological sacrifices to the surrounding ancient forest.',
      genre: 'Horror',
      subgenre: 'Folk Mystery / Psychological Horror',
      targetAudience: 'Adults 18-40 (A24 / Neon Elevated Horror Demographic)',
      region: 'Nordic / International',
      language: 'Swedish & English',
      budgetRange: '$3M - $6M',
      releaseFormat: 'Festival' as ReleaseFormat
    }
  ];

  const applyPreset = (preset: typeof samplePresets[0]) => {
    setTitle(preset.title);
    setLogline(preset.logline);
    setPitch(preset.pitch);
    setGenre(preset.genre);
    setSubgenre(preset.subgenre);
    setTargetAudience(preset.targetAudience);
    setRegion(preset.region);
    setLanguage(preset.language);
    setBudgetRange(preset.budgetRange);
    setReleaseFormat(preset.releaseFormat);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text) {
          setScriptSnippet(text.slice(0, 3000));
          if (!pitch) {
            setPitch(text.slice(0, 800));
          }
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || (!pitch && !logline)) {
      alert('Please provide at least a Film Title and Pitch / Outline to run analysis.');
      return;
    }

    const project: FilmProject = {
      id: `proj-${Date.now()}`,
      title,
      logline,
      pitch: pitch || logline,
      genre,
      subgenre,
      targetAudience,
      region,
      language,
      budgetRange,
      releaseFormat,
      scriptFileName: uploadedFileName || undefined,
      scriptContentSnippet: scriptSnippet || undefined,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status: 'Analyzing',
      tags: [genre, subgenre, region]
    };

    onRunAnalysis(project);
  };

  const handleSaveDraftOnly = () => {
    if (!title) {
      alert('Please provide a Project Title to save draft.');
      return;
    }
    const project: FilmProject = {
      id: `proj-${Date.now()}`,
      title,
      logline,
      pitch,
      genre,
      subgenre,
      targetAudience,
      region,
      language,
      budgetRange,
      releaseFormat,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status: 'Draft',
      tags: [genre, subgenre]
    };
    onSaveDraft(project);
  };

  return (
    <div id="new-analysis-view" className="max-w-4xl mx-auto space-y-8 animate-fadeIn text-slate-100">
      {/* HEADER & ONE-CLICK PRESET PICKER */}
      <div className="space-y-4">
        <div className="p-6 md:p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#151928] border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>AI Multi-Agent Concept Evaluation Engine</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Analyze a New Film Concept
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Submit your pitch, script treatment, or logline. CineMatch orchestrates four autonomous agents to query live market telemetry, benchmark comparable releases, and synthesize evidence-backed studio intelligence.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="p-5 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-lg space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              1-Click Benchmark Presets (For Instant Hackathon Testing)
            </span>
            <span className="text-[11px] text-indigo-400 font-semibold">Autofills Form</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {samplePresets.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => applyPreset(preset)}
                className="px-4 py-2 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] text-xs font-semibold text-slate-200 hover:border-indigo-500/50 hover:text-indigo-300 transition-all text-left flex items-center gap-2 shadow-sm hover:scale-[1.02]"
              >
                <Clapperboard className="w-3.5 h-3.5 text-indigo-400" />
                <span>{preset.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN FORM */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Core Identity */}
        <div className="p-6 md:p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-5">
          <h3 className="text-base font-bold text-white border-b border-[#1a1f2e] pb-3 flex items-center gap-2">
            <Film className="w-4 h-4 text-indigo-400" />
            <span>1. Film Concept & Script Treatment</span>
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Film / Project Title <span className="text-pink-400">*</span>
            </label>
            <input 
              id="input-film-title"
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Echoes of Karachi"
              className="w-full px-4 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:bg-[#151928] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Logline (Single Sentence Hook)
            </label>
            <input 
              id="input-film-logline"
              type="text"
              value={logline}
              onChange={e => setLogline(e.target.value)}
              placeholder="e.g. A university student in Karachi invents an AI that forecasts murders, but discovers his mentor is marked next."
              className="w-full px-4 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:bg-[#151928] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Film Pitch / Script Outline / Synopsis <span className="text-pink-400">*</span>
            </label>
            <textarea 
              id="textarea-film-pitch"
              rows={5}
              required
              value={pitch}
              onChange={e => setPitch(e.target.value)}
              placeholder="Describe your film idea in detail... (e.g. A Pakistani psychological sci-fi thriller about a university student who develops an AI system capable of predicting murders before they happen...)"
              className="w-full p-4 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:bg-[#151928] transition-colors leading-relaxed"
            />
          </div>

          {/* Script / Treatment Upload */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Optional: Upload Script / Treatment (.pdf, .txt, .fountain, .doc)
            </label>
            <div className="relative border-2 border-dashed border-[#262e44] hover:border-indigo-500/50 rounded-2xl p-6 text-center transition-colors bg-[#121622]">
              <input 
                id="input-script-upload"
                type="file"
                accept=".txt,.pdf,.fountain,.doc,.docx"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/25 flex items-center justify-center">
                  <UploadCloud className="w-5 h-5" />
                </div>
                {uploadedFileName ? (
                  <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Loaded: {uploadedFileName}</span>
                  </div>
                ) : (
                  <p className="text-xs">
                    Drag & drop treatment file or <span className="text-indigo-400 font-semibold underline">browse file</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Genre, Budget & Market Demographics */}
        <div className="p-6 md:p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-5">
          <h3 className="text-base font-bold text-white border-b border-[#1a1f2e] pb-3 flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-indigo-400" />
            <span>2. Genre Classification & Production Parameters</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Primary Genre</label>
              <select
                id="select-genre"
                value={genre}
                onChange={e => setGenre(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Sci-Fi">Sci-Fi</option>
                <option value="Thriller">Thriller</option>
                <option value="Drama">Drama</option>
                <option value="Horror">Horror</option>
                <option value="Action">Action</option>
                <option value="Crime / Neo-Noir">Crime / Neo-Noir</option>
                <option value="Historical / Epic">Historical / Epic</option>
                <option value="Comedy / Satire">Comedy / Satire</option>
                <option value="Mystery">Mystery</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Subgenre / Tone</label>
              <input 
                id="input-subgenre"
                type="text"
                value={subgenre}
                onChange={e => setSubgenre(e.target.value)}
                placeholder="e.g. Psychological Thriller, Cyberpunk"
                className="w-full px-3.5 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Production Region</label>
              <input 
                id="input-region"
                type="text"
                value={region}
                onChange={e => setRegion(e.target.value)}
                placeholder="e.g. South Asia, North America, Europe"
                className="w-full px-3.5 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Primary Language(s)</label>
              <input 
                id="input-language"
                type="text"
                value={language}
                onChange={e => setLanguage(e.target.value)}
                placeholder="e.g. Urdu & English"
                className="w-full px-3.5 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Estimated Budget Tier</label>
              <select
                id="select-budget"
                value={budgetRange}
                onChange={e => setBudgetRange(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Micro (< $1M)">Micro (&lt; $1M)</option>
                <option value="$1M - $4M">$1M - $4M (Indie Contained)</option>
                <option value="$4M - $8M">$4M - $8M (Elevated Genre Tier)</option>
                <option value="$8M - $20M">$8M - $20M (Mid-Budget Studio)</option>
                <option value="$20M - $50M">$20M - $50M (High-Concept Studio)</option>
                <option value="$50M+">$50M+ (Major Tentpole)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Preferred Release Strategy</label>
              <select
                id="select-release-format"
                value={releaseFormat}
                onChange={e => setReleaseFormat(e.target.value as ReleaseFormat)}
                className="w-full px-3.5 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Theatrical">Theatrical Priority</option>
                <option value="Streaming">Direct-to-SVOD Global</option>
                <option value="Festival">Prestige Festival Launch (TIFF/Sundance/Cannes)</option>
                <option value="Television">Prestige Television / Limited</option>
                <option value="Unknown">Flexible / Buyer Dependent</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Target Audience Quadrant</label>
            <input 
              id="input-target-audience"
              type="text"
              value={targetAudience}
              onChange={e => setTargetAudience(e.target.value)}
              placeholder="e.g. Adults 18-35 (Both Theatrical Genre Fans and Prestige Streamers)"
              className="w-full px-3.5 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* PRE-ANALYSIS EXPLANATION */}
        <div className="p-5 rounded-3xl bg-[#121622] border border-indigo-500/20 flex items-start gap-3.5 text-xs text-slate-300">
          <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-white">How CineMatch Evaluates Your Concept</span>
            <p className="mt-0.5 text-slate-400 leading-relaxed">
              CineMatch executes an 11-step agentic pipeline using Gemini 3.7 and Google Cloud Agent tools: deconstructing story DNA, querying box-office telemetry, finding verified comps, evaluating casting archetypes, and compiling a structured studio dossier.
            </p>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
          <button
            id="btn-save-draft"
            type="button"
            onClick={handleSaveDraftOnly}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] text-slate-300 text-xs font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <Bookmark className="w-4 h-4 text-slate-400" />
            <span>Save Draft Slate</span>
          </button>

          <button
            id="btn-run-analysis"
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm hover:opacity-95 transition-all shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 group hover:scale-[1.02]"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Run Agentic Intelligence Pipeline</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </form>
    </div>
  );
}

