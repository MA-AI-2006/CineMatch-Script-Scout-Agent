'use client';

import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Lock, 
  Mail, 
  AlertCircle,
  Clapperboard
} from 'lucide-react';
import { loginWithGoogle, loginWithEmail, registerWithEmail, loginGuest, AuthUser } from '@/services/firebase';
import { User } from 'firebase/auth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUserAuthenticated: (user: User | AuthUser | null) => void;
}

export default function AuthModal({ isOpen, onClose, onUserAuthenticated }: AuthModalProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const user = await loginWithGoogle();
      if (user) {
        onUserAuthenticated(user);
        onClose();
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to authenticate with Google. You can use Instant Studio Guest mode below.');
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
    try {
      let user: User | AuthUser | null;
      if (isRegister) {
        user = await registerWithEmail(email, password);
      } else {
        user = await loginWithEmail(email, password);
      }
      if (user) {
        onUserAuthenticated(user);
        onClose();
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestDemo = async () => {
    setLoading(true);
    setError(null);
    try {
      const user = await loginGuest();
      onUserAuthenticated(user || ({
        uid: 'guest-studio-exec',
        email: 'executive@studio.cinematch.dev',
        displayName: 'Studio Executive (Guest)',
        isAnonymous: true
      } as any));
      onClose();
    } catch {
      onUserAuthenticated({
        uid: 'guest-studio-exec',
        email: 'executive@studio.cinematch.dev',
        displayName: 'Studio Executive (Guest)',
        isAnonymous: true
      } as any);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        id="auth-modal-card"
        className="relative w-full max-w-md bg-[#0e111a] border border-[#1e2436] rounded-3xl p-8 shadow-2xl text-slate-100 overflow-hidden"
      >
        {/* Decorative Gradient Auras */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

        <button 
          id="btn-close-auth-modal"
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors p-1.5 rounded-full hover:bg-[#141824]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6 relative z-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-500/30 mb-3">
            <Clapperboard className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-extrabold tracking-tight text-white">
            {isRegister ? 'Create Studio Account' : 'Sign in to CineMatch'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Access advanced film development & market intelligence
          </p>
        </div>

        {error && (
          <div id="auth-error-banner" className="mb-5 p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-xs text-rose-300 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Google One-Click Button */}
        <button
          id="btn-google-auth"
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] text-slate-200 text-sm font-semibold transition-all mb-4 disabled:opacity-50 shadow-sm"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" />
            <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
            <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 14.8s.7 5.1 1.9 7.5l3.7-2.9z" />
            <path fill="#34A853" d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z" />
          </svg>
          Continue with Google
        </button>

        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#1e2436]" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[#0e111a] px-3 text-slate-500 font-mono tracking-widest text-[10px]">or studio email</span>
          </div>
        </div>

        <form onSubmit={handleEmailAuth} className="space-y-3.5 relative z-10">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Studio Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
              <input 
                id="input-auth-email"
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="executive@studio.com"
                className="w-full pl-10 pr-4 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
              <input 
                id="input-auth-password"
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-[#121622] border border-[#202738] rounded-2xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <button
            id="btn-submit-email-auth"
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-sm hover:opacity-95 transition-all shadow-lg shadow-indigo-500/25 disabled:opacity-50 mt-2"
          >
            {loading ? 'Authenticating...' : isRegister ? 'Create Account' : 'Sign In to Workspace'}
          </button>
        </form>

        <div className="mt-4 text-center relative z-10">
          <button
            id="btn-toggle-register"
            type="button"
            onClick={() => { setIsRegister(!isRegister); setError(null); }}
            className="text-xs font-medium text-slate-400 hover:text-indigo-400 transition-colors"
          >
            {isRegister ? 'Already have an account? Sign in' : "Don't have an account? Create one"}
          </button>
        </div>

        {/* Fast Demo Bypass */}
        <div className="mt-6 pt-5 border-t border-[#1e2436] text-center relative z-10">
          <p className="text-xs text-slate-400 mb-2 font-medium">Evaluating CineMatch for your studio slate?</p>
          <button
            id="btn-guest-demo"
            type="button"
            onClick={handleGuestDemo}
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-2xl bg-[#141824] hover:bg-[#1a2030] border border-[#262e44] hover:border-indigo-500/40 text-xs font-bold text-indigo-300 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Enter Instant Studio Demo Mode (No Login Required)</span>
          </button>
        </div>
      </div>
    </div>
  );
}

