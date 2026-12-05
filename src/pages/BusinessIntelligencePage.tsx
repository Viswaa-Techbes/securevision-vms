import React, { useState } from 'react';
import { Download, BarChart3, ShieldCheck, Users, Disc } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { BI_UPTIME_DATA, BI_ZONE_UTILIZATION } from '../data/mockData';
import { useVms } from '../context/VmsContext';

export const BusinessIntelligencePage: React.FC = () => {
  const { pushToast, users, cameras } = useVms();
  const [timeframe, setTimeframe] = useState<'Daily' | 'Weekly' | 'Monthly'>('Weekly');

  const handleExport = () => {
    pushToast({
      title: 'BI Report Exported (Demo)',
      description: `Generated ${timeframe} Executive Security & Uptime CSV/PDF package.`,
      variant: 'success',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Business Intelligence &amp; Reports
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Uptime SLAs, camera utilization, user access audits, and recording metrics
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex rounded-xl bg-white dark:bg-[#121215] shadow-sm border border-slate-200 dark:border-zinc-800 p-1">
            {(['Daily', 'Weekly', 'Monthly'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  timeframe === tf
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:text-zinc-200'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <button
            onClick={handleExport}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export Report
          </button>
        </div>
      </div>

      {/* Report Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Camera Uptime Report', val: '99.52%', sub: `${timeframe} SLA average`, icon: ShieldCheck, color: 'text-emerald-400' },
          { label: 'Camera Utilization', val: '78.4%', sub: `${cameras.length} active channels`, icon: BarChart3, color: 'text-blue-600 dark:text-blue-400' },
          { label: 'User Access Audits', val: `${users.length} Operators`, sub: '100% RBAC tracked', icon: Users, color: 'text-indigo-400' },
          { label: 'Recording Statistics', val: '1.38 TB/day', sub: 'Hybrid cloud ingestion', icon: Disc, color: 'text-amber-400' },
        ].map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-zinc-400">{c.label}</span>
                <Icon className={`w-4 h-4 ${c.color}`} />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">{c.val}</p>
              <p className="text-[11px] text-slate-500 mt-1">{c.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Interactive Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
            Camera Uptime &amp; Utilization ({timeframe})
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mb-4">Fleet availability vs. bandwidth load %</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={BI_UPTIME_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="period" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} domain={[60, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Line type="monotone" dataKey="uptime" name="Uptime %" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="utilization" name="Utilization %" stroke="#0EA5E9" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
            Security Events by Facility Zone ({timeframe})
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mb-4">Alert &amp; motion volume per zone</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BI_ZONE_UTILIZATION}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="zone" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="events" name="Security Events" fill="#6366F1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
