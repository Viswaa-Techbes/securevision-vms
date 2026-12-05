import React, { useState } from 'react';
import {
  Shield,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  Info,
  Wrench,
  Building2,
  Sun,
  Moon,
} from 'lucide-react';
import { useVms } from '../context/VmsContext';

export const LoginPage: React.FC = () => {
  const { loginDemo, loginAsPortal, theme, toggleTheme } = useVms();
  const [email, setEmail] = useState('admin@securevision.demo');
  const [password, setPassword] = useState('Demo@123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginDemo(email, password);
    if (!res.ok) {
      setError(res.error || 'Authentication failed');
    } else {
      setError('');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#09090B] text-slate-900 dark:text-zinc-100 flex flex-col lg:flex-row relative overflow-hidden transition-colors">
      {/* Theme Toggle in Corner */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-30 p-2.5 rounded-xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 shadow-sm cursor-pointer"
        title={theme === 'light' ? 'Switch to Obsidian Dark' : 'Switch to Crisp Light'}
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
      </button>

      {/* Left Deep Slate Showcase Panel */}
      <div className="lg:w-1/2 p-8 lg:p-14 flex flex-col justify-between bg-[#0F172A] text-white border-b lg:border-b-0 lg:border-r border-slate-800">
        <div>
          <div className="inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-blue-600/25">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">SecureVision</span>
              <span className="ml-2 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                VMS SaaS
              </span>
            </div>
          </div>

          <div className="mt-12 max-w-lg">
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              Multi-Tenant Managed Video Security
            </p>
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
              One Platform for CCTV Installers &amp; Enterprise Customers
            </h1>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Experience both sides of a commercial Video Management System: provision client
              organizations and cloud storage as an Installer Admin, or monitor live sites and
              AI search as an End-User Customer.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg">
            {[
              {
                title: 'Installer / Super Admin',
                desc: 'Multi-client provisioning, storage quotas & fleet health',
              },
              {
                title: 'Customer Portal',
                desc: '16-cam live matrix, smart search & two-way gate intercom',
              },
              {
                title: 'Hybrid Cloud & CMVR',
                desc: 'Flexible edge buffering with AES-256 cloud archive',
              },
              {
                title: 'AI Forensic Search',
                desc: 'Instant natural-language person & vehicle filtering',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60"
              >
                <p className="text-xs font-semibold text-white">{item.title}</p>
                <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-400">
          <Info className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            Frontend-Only Interactive Demo · All feeds, AI detections &amp; billing tiers are
            simulated in-browser.
          </span>
        </div>
      </div>

      {/* Right Login & 1-Click Portal Cards */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-5">
          {/* 1-Click Portal Switcher Cards */}
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-2.5">
              Instant 1-Click Demo Launch
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => loginAsPortal('installer_admin')}
                className="text-left p-4 rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-white dark:bg-[#121215] hover:border-blue-500 dark:hover:border-blue-400 shadow-sm hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-zinc-100 mt-3">
                  Installer / Super Admin
                </p>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                  Multi-tenant provisioning &amp; NOC
                </p>
                <p className="text-[10px] font-mono text-blue-600 dark:text-blue-400 mt-2 truncate">
                  admin@securevision.demo
                </p>
              </button>

              <button
                type="button"
                onClick={() => loginAsPortal('customer')}
                className="text-left p-4 rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-white dark:bg-[#121215] hover:border-emerald-500 dark:hover:border-emerald-400 shadow-sm hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-zinc-100 mt-3">
                  Customer / End-User
                </p>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                  Client site operations &amp; viewing
                </p>
                <p className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 mt-2 truncate">
                  client@apexlogistics.demo
                </p>
              </button>
            </div>
          </div>

          {/* Standard Sign-In Form */}
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-7 shadow-xl shadow-slate-900/5 dark:shadow-black/50">
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Or Sign In with Credentials
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                  Password for both demo portals: <span className="font-mono font-semibold">Demo@123</span>
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-[10px] font-mono font-semibold text-amber-700 dark:text-amber-300 uppercase shrink-0">
                Demo Auth
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-sm text-slate-900 dark:text-zinc-100 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    placeholder="admin@securevision.demo"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-sm text-slate-900 dark:text-zinc-100 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-xs text-rose-700 dark:text-rose-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                Sign In to Selected Portal
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
