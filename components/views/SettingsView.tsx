'use client';

import React, { useState } from 'react';
import { 
  Settings, 
  User as UserIcon, 
  Database, 
  Sliders, 
  RotateCcw, 
  Check
} from 'lucide-react';
import { User } from 'firebase/auth';
import { AuthUser } from '@/services/firebase';

interface SettingsViewProps {
  currentUser: User | AuthUser | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onResetDemoData: () => void;
}

export default function SettingsView({
  currentUser,
  onOpenAuth,
  onSignOut,
  onResetDemoData
}: SettingsViewProps) {
  const [groundingSensitivity, setGroundingSensitivity] = useState<'strict' | 'balanced'>('strict');
  const [citationFormat, setCitationFormat] = useState<'inline' | 'footnote'>('inline');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSavePreferences = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div id="settings-view" className="max-w-4xl mx-auto space-y-8 animate-fadeIn text-slate-100">
      {/* HEADER */}
      <div className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-2xl space-y-2 relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151928] border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Settings className="w-3.5 h-3.5" />
          <span>Studio System Configuration</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">
          Settings & Security
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Manage Firebase user authentication, Google Cloud agent parameters, and research grounding preferences.
        </p>
      </div>

      {/* USER ACCOUNT & FIREBASE AUTH */}
      <section className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-5">
        <h3 className="text-base font-bold text-white border-b border-[#1a1f2e] pb-3 flex items-center gap-2">
          <UserIcon className="w-4 h-4 text-indigo-400" />
          <span>User Authentication & Profile</span>
        </h3>

        {currentUser ? (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#121622] border border-[#202738]">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-base flex items-center justify-center shadow-lg shadow-indigo-500/25">
                  {currentUser.displayName?.[0] || currentUser.email?.[0]?.toUpperCase() || 'U'}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {currentUser.displayName || currentUser.email?.split('@')[0] || 'Studio Executive'}
                  </h4>
                  <p className="text-xs text-slate-400 font-mono">
                    {currentUser.email || 'Anonymous Session'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Firebase Authenticated
                </span>
                <button
                  onClick={onSignOut}
                  className="px-3.5 py-1.5 rounded-xl bg-[#141824] hover:bg-rose-500/20 border border-[#22293d] hover:border-rose-500/40 text-rose-300 text-xs font-semibold transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-[#121622] border border-[#202738] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white">Guest Demo Mode</h4>
              <p className="text-xs text-slate-400">
                Sign in with email/password or create an account to save projects permanently in Firebase Firestore.
              </p>
            </div>
            <button
              onClick={onOpenAuth}
              className="px-5 py-2.5 rounded-2xl bg-indigo-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all shrink-0"
            >
              Studio Sign In
            </button>
          </div>
        )}
      </section>

      {/* AGENT ENGINE & GROUNDING PREFERENCES */}
      <section className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-6">
        <h3 className="text-base font-bold text-white border-b border-[#1a1f2e] pb-3 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-400" />
          <span>AI Engine & Grounding Parameters</span>
        </h3>

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#121622] border border-[#202738]">
            <div className="space-y-0.5">
              <span className="text-sm font-bold text-white">Grounding & Evidence Strictness</span>
              <p className="text-xs text-slate-400">Enforce verified trade citations for all comparative box office claims.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setGroundingSensitivity('strict')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  groundingSensitivity === 'strict'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-[#141824] border border-[#262e44] text-slate-400 hover:text-white'
                }`}
              >
                Strict Grounding
              </button>
              <button
                onClick={() => setGroundingSensitivity('balanced')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  groundingSensitivity === 'balanced'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-[#141824] border border-[#262e44] text-slate-400 hover:text-white'
                }`}
              >
                Balanced
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#121622] border border-[#202738]">
            <div className="space-y-0.5">
              <span className="text-sm font-bold text-white">Citation Link Formatting</span>
              <p className="text-xs text-slate-400">Render verified links inline or as footnote appendices in exported dossiers.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCitationFormat('inline')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  citationFormat === 'inline'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-[#141824] border border-[#262e44] text-slate-400 hover:text-white'
                }`}
              >
                Inline Links
              </button>
              <button
                onClick={() => setCitationFormat('footnote')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  citationFormat === 'footnote'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-[#141824] border border-[#262e44] text-slate-400 hover:text-white'
                }`}
              >
                Footnotes
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {savedNotice ? (
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Preferences saved!
            </span>
          ) : <div />}

          <button
            onClick={handleSavePreferences}
            className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all"
          >
            Save Preferences
          </button>
        </div>
      </section>

      {/* DEMO SLATE RESET & DATA CONTROLS */}
      <section className="p-8 rounded-3xl bg-[#0e111a] border border-[#1e2436] shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white border-b border-[#1a1f2e] pb-3 flex items-center gap-2">
          <Database className="w-4 h-4 text-indigo-400" />
          <span>Demo Data & State Management</span>
        </h3>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#121622] border border-[#202738]">
          <div className="space-y-1">
            <span className="text-sm font-bold text-white">Reset Demo Slate</span>
            <p className="text-xs text-slate-400">Restore default demo projects, sample dossiers, and verified citations.</p>
          </div>
          <button
            onClick={onResetDemoData}
            className="px-4 py-2 rounded-xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] hover:border-indigo-500/40 text-xs font-semibold text-indigo-300 flex items-center gap-1.5 transition-colors shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </section>
    </div>
  );
}

