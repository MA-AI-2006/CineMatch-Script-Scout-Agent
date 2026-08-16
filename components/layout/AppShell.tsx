'use client';

import React, { useState } from 'react';
import { 
  Clapperboard, 
  LayoutDashboard, 
  PlusCircle, 
  FolderGit2, 
  TrendingUp, 
  Film, 
  Users, 
  BookOpenCheck, 
  FileText, 
  Settings, 
  Search, 
  Bell, 
  LogOut, 
  User as UserIcon, 
  Menu, 
  X, 
  Sparkles, 
  Layers, 
  Radio, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Cpu,
  Compass
} from 'lucide-react';
import { User } from 'firebase/auth';
import { AuthUser } from '@/services/firebase';

export type NavView = 
  | 'landing'
  | 'dashboard'
  | 'new-analysis'
  | 'my-projects'
  | 'market-intelligence'
  | 'similar-films'
  | 'casting-intelligence'
  | 'research-sources'
  | 'reports'
  | 'mcp-connectors'
  | 'compliance'
  | 'settings'
  | 'report-detail';

interface AppShellProps {
  currentView: NavView;
  onNavigate: (view: NavView) => void;
  currentUser: User | AuthUser | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  children: React.ReactNode;
}

export default function AppShell({
  currentView,
  onNavigate,
  currentUser,
  onOpenAuth,
  onSignOut,
  searchQuery,
  onSearchChange,
  children
}: AppShellProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const navCategories = [
    {
      title: 'CORE STUDIO',
      items: [
        { id: 'dashboard', label: 'Studio Dashboard', icon: LayoutDashboard },
        { id: 'new-analysis', label: 'New Film Analysis', icon: PlusCircle, highlight: true },
        { id: 'my-projects', label: 'Projects Slate', icon: FolderGit2, badge: 'Active' },
      ]
    },
    {
      title: 'MARKET & REASONING',
      items: [
        { id: 'market-intelligence', label: 'Market Momentum', icon: TrendingUp },
        { id: 'similar-films', label: 'Similar Comps', icon: Film },
        { id: 'casting-intelligence', label: 'Casting Intelligence', icon: Users },
        { id: 'research-sources', label: 'Research Library', icon: BookOpenCheck },
      ]
    },
    {
      title: 'SYSTEM & OUTPUTS',
      items: [
        { id: 'reports', label: 'Studio Dossiers', icon: FileText },
        { id: 'mcp-connectors', label: 'Partner MCP & Agents', icon: Layers, badge: 'GCP Live' },
        { id: 'compliance', label: 'Hackathon Audit', icon: ShieldCheck, badge: 'Verified' },
        { id: 'settings', label: 'Settings & Cloud', icon: Settings },
      ]
    }
  ];

  const getPageTitle = (view: NavView) => {
    switch (view) {
      case 'dashboard': return { title: 'Studio Executive Dashboard', subtitle: 'Real-Time Box Office Momentum & AI Film Intelligence' };
      case 'new-analysis': return { title: 'Autonomous Film Analysis', subtitle: '11-Step Multi-Agent Reasoning Pipeline' };
      case 'my-projects': return { title: 'Studio Development Slate', subtitle: 'Film Concepts & Multi-Vector Viability Tracking' };
      case 'market-intelligence': return { title: 'Market Intelligence & Signals', subtitle: 'Theatrical Box Office & Streaming Buyer Appetite' };
      case 'similar-films': return { title: 'Comparative Film Benchmarks', subtitle: 'Semantic Vector Match & Multiples Analysis' };
      case 'casting-intelligence': return { title: 'Casting & Talent Alignment', subtitle: 'Performer Archetypes & International Pre-Sales Pull' };
      case 'research-sources': return { title: 'Verified Research Library', subtitle: 'Factual Industry Grounding & Trade Sources' };
      case 'reports': return { title: 'Executive Dossiers Archive', subtitle: 'Historical Appraisals & Exportable Studio Packages' };
      case 'mcp-connectors': return { title: 'Partner MCP Architecture', subtitle: 'Google Cloud Agent Builder & Industry Tool Integrations' };
      case 'compliance': return { title: 'Hackathon Compliance Matrix', subtitle: 'Gemini 3.7, Cloud Secret Security & Evaluation Rubric' };
      case 'settings': return { title: 'Settings & Security', subtitle: 'Firebase Auth & Cloud Architecture Configuration' };
      case 'report-detail': return { title: 'CineMatch Studio Dossier', subtitle: 'Multi-Agent Intelligence Assessment' };
      default: return { title: 'CineMatch', subtitle: 'AI Film Intelligence' };
    }
  };

  const currentInfo = getPageTitle(currentView);

  const notifications = [
    {
      id: 'n-1',
      title: 'Genre Velocity: Contained Thrillers',
      desc: 'Buyer acquisition signals for elevated psychological concepts up +28% this quarter.',
      time: '12m ago',
      unread: true
    },
    {
      id: 'n-2',
      title: 'Festival Pre-Sales Market',
      desc: 'European co-production packages showing high demand for grounded sci-fi.',
      time: '2h ago',
      unread: false
    },
    {
      id: 'n-3',
      title: 'Agentic Engine Ready',
      desc: '11-Step Multi-Agent Pipeline connected to Google Cloud Agent Builder & Gemini.',
      time: '5h ago',
      unread: false
    }
  ];

  return (
    <div id="cinematch-app-shell" className="min-h-screen bg-[#090a0f] text-slate-100 flex flex-col md:flex-row font-sans selection:bg-indigo-500/30">
      {/* DESKTOP SIDEBAR - STITCH DESIGN */}
      <aside 
        id="desktop-sidebar"
        className="hidden md:flex flex-col w-64 lg:w-72 bg-[#0c0e15] border-r border-[#1a1f2c] shrink-0 sticky top-0 h-screen z-30 select-none"
      >
        {/* LOGO & BRAND */}
        <div 
          onClick={() => onNavigate('dashboard')}
          className="p-5 border-b border-[#1a1f2c] flex items-center justify-between cursor-pointer group hover:bg-[#10131d] transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0c0e15] rounded-[14px] flex items-center justify-center text-indigo-400">
                <Clapperboard className="w-5 h-5 text-indigo-400 group-hover:text-pink-400 transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-extrabold tracking-tight text-white">CINEMATCH</span>
                <span className="text-[9px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.2 rounded-full">
                  PRO
                </span>
              </div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block font-medium">
                Studio Intelligence
              </span>
            </div>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-5">
          {navCategories.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-1">
              <div className="px-3 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                {cat.title}
              </div>

              {cat.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id || (item.id === 'reports' && currentView === 'report-detail');
                
                if (item.highlight) {
                  return (
                    <button
                      key={item.id}
                      id={`nav-item-${item.id}`}
                      onClick={() => onNavigate(item.id as NavView)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all duration-200 ${
                        isActive 
                          ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-500/25' 
                          : 'bg-gradient-to-r from-indigo-600/15 via-purple-600/15 to-pink-600/10 text-indigo-200 border border-indigo-500/30 hover:border-indigo-500/60 hover:bg-indigo-600/20'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-indigo-400'}`} />
                        <span>{item.label}</span>
                      </div>
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                        isActive ? 'bg-white/20 text-white' : 'bg-indigo-500/20 text-indigo-300'
                      }`}>
                        AI AGENT
                      </span>
                    </button>
                  );
                }

                return (
                  <button
                    key={item.id}
                    id={`nav-item-${item.id}`}
                    onClick={() => onNavigate(item.id as NavView)}
                    className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs transition-all duration-150 group ${
                      isActive 
                        ? 'bg-indigo-600/15 text-indigo-300 font-semibold border border-indigo-500/40 shadow-sm' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-[#131722]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-md border ${
                        item.badge === 'Verified' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* AGENT ENGINE WORKER BADGE */}
        <div className="p-3 mx-3 mb-3 bg-[#10131d] border border-[#1d2332] rounded-2xl text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Multi-Agent Engine</span>
            </div>
            <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded font-mono border border-indigo-500/20">
              Gemini 3.7
            </span>
          </div>
          <p className="text-[10px] text-slate-400 leading-snug">
            11-Step autonomous orchestrator with GCP Agent Builder & MCP Grounding.
          </p>
        </div>

        {/* BOTTOM USER MENU */}
        <div className="p-3.5 border-t border-[#1a1f2c] bg-[#0c0e15] flex items-center justify-between">
          {currentUser ? (
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-sm">
                {currentUser.displayName ? currentUser.displayName[0].toUpperCase() : currentUser.email ? currentUser.email[0].toUpperCase() : 'U'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-white truncate">
                  {currentUser.displayName || currentUser.email?.split('@')[0] || 'Studio Executive'}
                </p>
                <p className="text-[10px] text-slate-500 truncate font-mono">
                  {currentUser.isAnonymous ? 'Demo Guest Session' : currentUser.email}
                </p>
              </div>
              <button
                id="btn-sidebar-signout"
                onClick={onSignOut}
                title="Sign Out"
                className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-white/5 rounded-lg transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              id="btn-sidebar-signin"
              onClick={onOpenAuth}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#141724] hover:bg-[#1a2030] border border-[#232a3d] text-xs font-semibold text-indigo-300 transition-colors"
            >
              <UserIcon className="w-3.5 h-3.5 text-indigo-400" />
              <span>Studio Sign In</span>
            </button>
          )}
        </div>
      </aside>

      {/* MOBILE TOP BAR */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#0c0e15] border-b border-[#1a1f2c] sticky top-0 z-40">
        <div 
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center text-white">
            <Clapperboard className="w-4 h-4" />
          </div>
          <div>
            <span className="text-base font-extrabold text-white">CINEMATCH</span>
            <span className="text-[9px] uppercase font-mono text-indigo-400 block font-semibold">
              Studio Intelligence
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-mobile-new-analysis"
            onClick={() => onNavigate('new-analysis')}
            className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Analyze</span>
          </button>
          <button
            id="btn-toggle-mobile-drawer"
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            className="p-2 text-slate-300 hover:text-white bg-[#141724] rounded-xl border border-[#232a3d]"
          >
            {mobileDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      {mobileDrawerOpen && (
        <div id="mobile-drawer" className="md:hidden fixed inset-0 top-[53px] bg-[#090a0f] z-40 p-4 overflow-y-auto space-y-4 border-b border-[#1a1f2c]">
          {navCategories.map((cat, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase text-slate-500 font-semibold px-2">
                {cat.title}
              </div>
              {cat.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id as NavView);
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-medium ${
                      isActive ? 'bg-indigo-600 text-white font-bold' : 'bg-[#10131d] text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                );
              })}
            </div>
          ))}
          
          <div className="pt-3 border-t border-[#1a1f2c]">
            {currentUser ? (
              <button
                onClick={() => { onSignOut(); setMobileDrawerOpen(false); }}
                className="w-full flex items-center justify-center gap-2 p-3 bg-rose-950/40 text-rose-300 border border-rose-800/40 rounded-xl text-xs font-semibold"
              >
                <LogOut className="w-4 h-4" />
                Sign Out ({currentUser.displayName || currentUser.email || 'User'})
              </button>
            ) : (
              <button
                onClick={() => { onOpenAuth(); setMobileDrawerOpen(false); }}
                className="w-full flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl text-xs"
              >
                <UserIcon className="w-4 h-4" />
                Sign In to CineMatch
              </button>
            )}
          </div>
        </div>
      )}

      {/* MAIN VIEWPORT CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#090a0f]">
        {/* DESKTOP TOP BAR */}
        <header id="desktop-topbar" className="hidden md:flex items-center justify-between px-8 py-3.5 bg-[#0c0e15]/85 backdrop-blur-xl border-b border-[#1a1f2c] sticky top-0 z-20">
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2.5">
              {currentInfo.title}
              {currentView === 'new-analysis' && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                  Active Intake
                </span>
              )}
            </h1>
            <p className="text-[11px] text-slate-400">{currentInfo.subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Global Search Bar */}
            <div className="relative w-64 lg:w-72">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
              <input 
                id="topbar-global-search"
                type="text"
                value={searchQuery}
                onChange={e => onSearchChange(e.target.value)}
                placeholder="Search slates, comps, talent..."
                className="w-full pl-8.5 pr-8 py-1.5 bg-[#121520] border border-[#202738] rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 transition-colors"
              />
              <kbd className="absolute right-2.5 top-2 text-[9px] font-mono text-slate-500 bg-[#1a1f2d] px-1.5 py-0.5 rounded border border-[#283248]">
                ⌘K
              </kbd>
            </div>

            {/* Notifications Menu */}
            <div className="relative">
              <button
                id="btn-notifications-bell"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 text-slate-400 hover:text-white hover:bg-[#151926] rounded-xl border border-[#202738] transition-colors"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
              </button>

              {notificationsOpen && (
                <div 
                  id="notifications-dropdown"
                  className="absolute right-0 mt-2 w-80 bg-[#10131d] border border-[#232a3d] rounded-2xl p-4 shadow-2xl z-50 animate-fadeIn text-xs space-y-3"
                >
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#1d2332]">
                    <span className="font-bold text-white">Studio Alerts</span>
                    <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                      3 Active
                    </span>
                  </div>
                  <div className="space-y-2">
                    {notifications.map(n => (
                      <div key={n.id} className="p-2.5 rounded-xl bg-[#141724] border border-[#202638] hover:border-indigo-500/40 transition-colors">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-slate-200">{n.title}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{n.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-snug">{n.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Action Button */}
            {currentView !== 'new-analysis' && (
              <button
                id="topbar-btn-new-analysis"
                onClick={() => onNavigate('new-analysis')}
                className="flex items-center gap-1.5 py-1.5 px-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold text-xs hover:opacity-95 transition-all shadow-md shadow-indigo-500/20"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>New Analysis</span>
              </button>
            )}

            {/* User Profile Avatar */}
            <button
              id="topbar-avatar-btn"
              onClick={currentUser ? onSignOut : onOpenAuth}
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-[#151926] border border-transparent hover:border-[#202738] transition-all"
              title={currentUser ? "Click to Sign Out" : "Click to Sign In"}
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                {currentUser?.displayName?.[0] || currentUser?.email?.[0] || <UserIcon className="w-3.5 h-3.5" />}
              </div>
            </button>
          </div>
        </header>

        {/* DYNAMIC VIEW CONTENT */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

