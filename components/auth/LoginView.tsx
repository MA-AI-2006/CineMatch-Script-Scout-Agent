'use client';

import React, { useState, useEffect } from 'react';
import { 
  Clapperboard, 
  Sparkles, 
  Lock, 
  Mail, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  Copy, 
  Check, 
  Globe, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Film, 
  Users, 
  Layers,
  ChevronDown,
  ChevronUp,
  ExternalLink
} from 'lucide-react';
import { loginWithGoogle, loginWithEmail, registerWithEmail, loginGuest, AuthUser } from '@/services/firebase';
import { User } from 'firebase/auth';

interface LoginViewProps {
  onUserAuthenticated: (user: User | AuthUser | null) => void;
}

export default function LoginView({ onUserAuthenticated }: LoginViewProps) {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup' | 'demo'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [currentDomain] = useState<string>('ais-dev-auauzzdtaxgk3tolt2lmub-413838864275.asia-southeast1.run.app');
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [showDomainHelp, setShowDomainHelp] = useState(false);

  const handleCopyDomain = () => {
    const domainToCopy = (typeof window !== 'undefined' && window.location.hostname) ? window.location.hostname : currentDomain;
    if (domainToCopy) {
      navigator.clipboard.writeText(domainToCopy);
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 2500);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    try {
      const user = await loginWithGoogle();
      if (user) {
        setSuccessMsg('Successfully authenticated with Google.');
        setTimeout(() => onUserAuthenticated(user), 400);
      }
    } catch (err: any) {
      console.error('Google Auth Failed:', err);
      const isDomainError = err?.message?.includes('unauthorized-domain') || err?.code === 'auth/unauthorized-domain';
      if (isDomainError) {
        setShowDomainHelp(true);
        setError(`Domain "${currentDomain || 'current domain'}" is not yet authorized in Firebase. You can add it in Firebase Console or use Instant Studio Demo Access below.`);
      } else {
        setError(err?.message || 'Google Sign-In was interrupted. Please try again or use Instant Demo mode.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }
    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    try {
      let user: User | AuthUser | null = null;
      if (activeTab === 'signup') {
        user = await registerWithEmail(email, password);
        setSuccessMsg('Account created successfully.');
      } else {
        user = await loginWithEmail(email, password);
        setSuccessMsg('Signed in successfully.');
      }
      if (user) {
        setTimeout(() => onUserAuthenticated(user), 350);
      }
    } catch (err: any) {
      console.error(err);
      if (err?.code === 'auth/invalid-credential' || err?.code === 'auth/wrong-password' || err?.code === 'auth/user-not-found') {
        setError('Invalid email or password. Please verify credentials or switch to Sign Up / Studio Demo.');
      } else if (err?.code === 'auth/email-already-in-use') {
        setError('An account with this email already exists. Please switch to Sign In.');
      } else {
        setError(err.message || 'Authentication encountered an issue. You can enter via Instant Studio Demo.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGuestDemo = async () => {
    setLoading(true);
    setError(null);
    try {
      const user = await loginGuest();
      setSuccessMsg('Access granted: Entering CineMatch Studio Executive Suite...');
      setTimeout(() => onUserAuthenticated(user), 450);
    } catch (err) {
      console.error(err);
      onUserAuthenticated({
        uid: 'guest-studio-exec',
        email: 'executive@studio.cinematch.dev',
        displayName: 'Studio Executive (Guest)',
        isAnonymous: true
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="cinematch-login-page" className="min-h-screen w-full relative bg-[#090d16] overflow-x-hidden flex items-center justify-center p-4 sm:p-6 lg:p-10 font-sans text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* RICH MULTI-COLORED AMBIENT LIGHTING BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c101c] via-[#0f172a] to-[#1e1b4b] pointer-events-none" />
      
      {/* Luminous Atmospheric Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[550px] h-[550px] bg-indigo-600/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[650px] h-[650px] bg-purple-600/20 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-[40%] right-[25%] w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[20%] w-[350px] h-[350px] bg-fuchsia-500/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#818cf8 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      />

      {/* MAIN CONTAINER */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* LEFT COLUMN: HERO SHOWCASE & PLATFORM CAPABILITIES */}
        <div className="lg:col-span-6 xl:col-span-7 space-y-6 text-left py-4">
          
          {/* Studio Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-pink-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-semibold backdrop-blur-md shadow-lg shadow-indigo-950/40">
            <Sparkles className="w-4 h-4 text-indigo-300 animate-pulse" />
            <span className="tracking-wide">AI Multi-Agent Studio Intelligence & Comps Platform</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-black text-white tracking-tight leading-[1.15]">
              Deconstruct Screenplays. <br />
              <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                Benchmark Box Office.
              </span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              CineMatch deploys four specialized autonomous agents (Director, Research, Analyst, Casting) to analyze narrative DNA, query verified market trade telemetry, and package high-conviction cinematic slates.
            </p>
          </div>

          {/* Feature Highlight Bento Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#161c2e]/90 to-[#121626]/80 border border-[#232b42] backdrop-blur-md shadow-lg hover:border-indigo-500/40 transition-all">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 mb-2.5">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="text-white font-bold text-sm">11-Step Agent Pipeline</h4>
              <p className="text-xs text-slate-400 mt-1 leading-normal">
                Autonomous concept deconstruction, thematic taxonomy, and live research vectoring.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#161c2e]/90 to-[#121626]/80 border border-[#232b42] backdrop-blur-md shadow-lg hover:border-purple-500/40 transition-all">
              <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-2.5">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="text-white font-bold text-sm">Verified Box Office Comps</h4>
              <p className="text-xs text-slate-400 mt-1 leading-normal">
                Granular budget-to-gross multiples grounded in Variety, Deadline & The Numbers trade data.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#161c2e]/90 to-[#121626]/80 border border-[#232b42] backdrop-blur-md shadow-lg hover:border-cyan-500/40 transition-all">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 mb-2.5">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-white font-bold text-sm">Casting & Star Power</h4>
              <p className="text-xs text-slate-400 mt-1 leading-normal">
                Public performer alignment, quadrant resonance scoring, and territory pre-sales value.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#161c2e]/90 to-[#121626]/80 border border-[#232b42] backdrop-blur-md shadow-lg hover:border-pink-500/40 transition-all">
              <div className="w-9 h-9 rounded-xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-300 mb-2.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-white font-bold text-sm">100% Citation Grounding</h4>
              <p className="text-xs text-slate-400 mt-1 leading-normal">
                Strict Fact vs. AI Interpretation matrix with verified timestamped trade sources.
              </p>
            </div>
          </div>

          {/* Trust Badge */}
          <div className="flex items-center gap-3 pt-2 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" /> Ready for Live Evaluation
            </span>
            <span>•</span>
            <span>Cloud Firestore Sync</span>
            <span>•</span>
            <span>MCP Parallel AI Connectors</span>
          </div>
        </div>

        {/* RIGHT COLUMN: LUXURIOUS GLASSMORPHIC AUTH CARD */}
        <div className="lg:col-span-6 xl:col-span-5">
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-pink-500/40 shadow-2xl shadow-indigo-950/70">
            <div className="rounded-[23px] bg-[#0e1424]/95 backdrop-blur-xl p-6 sm:p-8 space-y-6">
              
              {/* BRAND HEADER */}
              <div className="flex items-center justify-between pb-4 border-b border-[#20293d]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                    <Clapperboard className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-white tracking-tight">CineMatch</h2>
                    <p className="text-[11px] text-indigo-300 font-medium">Studio Development Suite</p>
                  </div>
                </div>

                <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Online
                </div>
              </div>

              {/* AUTH TABS */}
              <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#141b2e] border border-[#222c44]">
                <button
                  id="tab-btn-signin"
                  type="button"
                  onClick={() => { setActiveTab('signin'); setError(null); }}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'signin'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Studio Sign In
                </button>
                <button
                  id="tab-btn-signup"
                  type="button"
                  onClick={() => { setActiveTab('signup'); setError(null); }}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'signup'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Create Account
                </button>
              </div>

              {/* ERROR / SUCCESS BANNERS */}
              {error && (
                <div id="auth-error-alert" className="p-3.5 bg-rose-500/15 border border-rose-500/30 rounded-2xl text-xs text-rose-200 flex items-start gap-2.5 animate-fadeIn">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-semibold block">Authentication Notice</span>
                    <span className="text-[11px] leading-tight text-rose-200/90">{error}</span>
                  </div>
                </div>
              )}

              {successMsg && (
                <div id="auth-success-alert" className="p-3 bg-emerald-500/15 border border-emerald-500/30 rounded-2xl text-xs text-emerald-200 flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* GOOGLE SIGN IN BUTTON */}
              <div className="space-y-3">
                <button
                  id="btn-google-login-main"
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 text-sm font-bold transition-all shadow-lg hover:shadow-indigo-500/10 active:scale-[0.99] disabled:opacity-50"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" />
                    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                    <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 14.8s.7 5.1 1.9 7.5l3.7-2.9z" />
                    <path fill="#34A853" d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z" />
                  </svg>
                  <span>Continue with Google</span>
                </button>
              </div>

              {/* DIVIDER */}
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#20293d]" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-[#0e1424] px-3 text-slate-500 font-mono tracking-widest text-[10px]">
                    or with studio email
                  </span>
                </div>
              </div>

              {/* EMAIL & PASSWORD FORM */}
              <form onSubmit={handleEmailAuth} className="space-y-3.5">
                {activeTab === 'signup' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Executive Name</label>
                    <input 
                      id="input-signup-name"
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="e.g., Warner / A24 Development Team"
                      className="w-full px-4 py-2.5 bg-[#141b2e] border border-[#222c44] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Studio Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                    <input 
                      id="input-login-email"
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="executive@studio.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#141b2e] border border-[#222c44] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                    <input 
                      id="input-login-password"
                      type="password"
                      required
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#141b2e] border border-[#222c44] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                <button
                  id="btn-submit-email-login"
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm hover:opacity-95 transition-all shadow-lg shadow-indigo-600/30 active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
                >
                  {loading ? (
                    <span>Authenticating...</span>
                  ) : activeTab === 'signup' ? (
                    <>
                      <span>Create Studio Account</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>Enter Studio Workspace</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* 1-CLICK INSTANT GUEST/DEMO ACCESS */}
              <div className="pt-4 border-t border-[#20293d] space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-slate-300">Evaluating for Hackathon / Studio Review?</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 font-bold">1-Click</span>
                </div>

                <button
                  id="btn-instant-studio-demo"
                  type="button"
                  onClick={handleGuestDemo}
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#172036] via-[#1c243f] to-[#172036] hover:from-[#1e2947] hover:to-[#1e2947] border border-indigo-500/40 text-xs font-bold text-indigo-200 hover:text-white transition-all shadow-md flex items-center justify-center gap-2 group"
                >
                  <Sparkles className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
                  <span>Instant Studio Executive Access (Bypass Login)</span>
                </button>
              </div>

              {/* FIREBASE DOMAIN HELPER ACCORDION */}
              <div className="pt-2">
                <button
                  id="btn-toggle-domain-helper"
                  type="button"
                  onClick={() => setShowDomainHelp(!showDomainHelp)}
                  className="w-full flex items-center justify-between py-2 text-[11px] text-slate-400 hover:text-indigo-300 transition-colors"
                >
                  <span className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-indigo-400" />
                    Firebase Authorized Domain Setup
                  </span>
                  {showDomainHelp ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {showDomainHelp && (
                  <div id="domain-helper-box" className="p-4 rounded-2xl bg-[#090d16]/90 border border-[#222c44] text-xs text-slate-300 space-y-3 animate-fadeIn mt-1">
                    <p className="text-[11px] leading-relaxed text-slate-400">
                      To enable Google Popup Sign-In, add this exact domain to your Firebase Console:
                    </p>

                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#141b2e] border border-[#2d3752] font-mono text-[11px] text-indigo-200">
                      <span className="truncate pr-2">{currentDomain || 'ais-dev-auauzzdtaxgk3tolt2lmub-413838864275.asia-southeast1.run.app'}</span>
                      <button
                        id="btn-copy-domain"
                        type="button"
                        onClick={handleCopyDomain}
                        className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-[10px] font-bold shrink-0 flex items-center gap-1"
                      >
                        {copiedDomain ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                        {copiedDomain ? 'Copied' : 'Copy'}
                      </button>
                    </div>

                    <div className="text-[10px] text-slate-400 space-y-1">
                      <p className="font-semibold text-slate-300">Steps in Firebase Console:</p>
                      <p>1. Open <strong className="text-white">Firebase Console &gt; cinematch-36361</strong></p>
                      <p>2. Go to <strong className="text-white">Authentication &gt; Settings &gt; Authorized domains</strong></p>
                      <p>3. Click <strong className="text-indigo-300">Add domain</strong> and paste your copied domain.</p>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
