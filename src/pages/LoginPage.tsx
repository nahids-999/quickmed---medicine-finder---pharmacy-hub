import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LogIn,
  Mail,
  Lock,
  User,
  Building2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser, users } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Quick Demo Login Handlers
  const handleQuickLogin = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    const result = loginUser(demoEmail, demoPass);
    if (result.success) {
      if (result.user?.role === 'pharmacy_owner') {
        navigate('/pharmacy-admin');
      } else {
        navigate('/dashboard');
      }
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your registered email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const result = loginUser(email, password);
      setIsLoading(false);

      if (result.success) {
        if (result.user?.role === 'pharmacy_owner') {
          navigate('/pharmacy-admin');
        } else {
          navigate('/dashboard');
        }
      } else {
        setError(result.message);
      }
    }, 300);
  };

  return (
    <div className="min-h-[80vh] py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-blue-50/40 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 sm:p-7 text-white text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/30 text-blue-300 border border-blue-400/40 mx-auto flex items-center justify-center">
            <LogIn className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            Welcome Back to QuickMed
          </h1>
          <p className="text-xs text-slate-300 font-normal">
            Sign in to access your pharmacy orders, saved dose schedules, and health records.
          </p>
        </div>

        {/* Quick 1-Click Demo Accounts */}
        <div className="p-4 bg-blue-50/70 border-b border-blue-100 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-blue-900">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Instant 1-Click Demo Logins:</span>
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('alex@quickmed.com', 'password123')}
              className="p-2 rounded-xl bg-white border border-blue-200 hover:border-blue-400 hover:bg-blue-50 text-left transition shadow-2xs"
            >
              <div className="text-[11px] font-bold text-slate-900 flex items-center gap-1">
                <User className="w-3 h-3 text-blue-600" />
                <span>Alex Morgan</span>
              </div>
              <div className="text-[10px] text-slate-500">Patient Demo</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('sarah@citycare.com', 'password123')}
              className="p-2 rounded-xl bg-white border border-blue-200 hover:border-blue-400 hover:bg-blue-50 text-left transition shadow-2xs"
            >
              <div className="text-[11px] font-bold text-slate-900 flex items-center gap-1">
                <Building2 className="w-3 h-3 text-blue-600" />
                <span>Dr. Jenkins</span>
              </div>
              <div className="text-[10px] text-slate-500">Pharmacy Owner</div>
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                placeholder="alex@quickmed.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-slate-700">
                Password
              </label>
              <span className="text-[11px] text-slate-400">
                Demo: <strong className="text-slate-600 font-mono">password123</strong>
              </span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm shadow-blue-500/20 transition active:scale-[0.98] flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <span>Verifying Credentials...</span>
            ) : (
              <>
                <span>Sign In to Account</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>

          <div className="text-center pt-3 border-t border-slate-100 text-xs text-slate-500">
            <span>Don't have an account yet? </span>
            <Link to="/register" className="font-bold text-blue-600 hover:underline">
              Create a New Account
            </Link>
          </div>
        </form>

      </div>
    </div>
  );
};
