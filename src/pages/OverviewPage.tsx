import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Cctv,
  Wifi,
  WifiOff,
  Disc,
  BellRing,
  HardDrive,
  ArrowUpRight,
  Activity,
  UserCheck,
  ShieldAlert,
  Briefcase,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useVms } from '../context/VmsContext';
import { RECORDING_ACTIVITY_24H } from '../data/mockData';
import { CameraFeedCanvas } from '../components/CameraFeedCanvas';

export const OverviewPage: React.FC = () => {
  const {
    portalRole,
    organizations,
    allCameras,
    cameras,
    events,
    storagePools,
    users,
    activeOrg,
    markEventRead,
    theme,
  } = useVms();
  const navigate = useNavigate();

  const totalCameras = cameras.length;
  const onlineCameras = cameras.filter((c) => c.status === 'online').length;
  const offlineCameras = cameras.filter((c) => c.status === 'offline').length;
  const recordingCameras = cameras.filter((c) => c.recordingStatus === 'recording').length;
  const activeAlerts = events.filter((e) => !e.acknowledged).length;

  const totalTB = storagePools.reduce((acc, p) => acc + p.totalTB, 0);
  const usedTB = storagePools.reduce((acc, p) => acc + p.usedTB, 0);
  const storagePct = Math.round((usedTB / totalTB) * 100);

  const avgUptime = (
    cameras.reduce((acc, c) => acc + c.uptimePercent, 0) / Math.max(cameras.length, 1)
  ).toFixed(2);

  const kpis = [
    {
      label: 'Site Cameras',
      value: totalCameras,
      sub: `${activeOrg.sites} monitored site${activeOrg.sites > 1 ? 's' : ''}`,
      icon: Cctv,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/30',
      to: portalRole === 'installer_admin' ? '/cameras' : '/live',
    },
    {
      label: 'Online Cameras',
      value: onlineCameras,
      sub: `${Math.round((onlineCameras / Math.max(totalCameras, 1)) * 100)}% fleet active`,
      icon: Wifi,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30',
      to: '/live',
    },
    {
      label: 'Offline Cameras',
      value: offlineCameras,
      sub: offlineCameras > 0 ? 'Requires PoE check' : 'All channels healthy',
      icon: WifiOff,
      color: 'text-rose-600 dark:text-rose-400',
      bg: 'bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/30',
      to: portalRole === 'installer_admin' ? '/cameras' : '/alerts',
    },
    {
      label: 'Recording Active',
      value: recordingCameras,
      sub: 'Hybrid & Cloud streams',
      icon: Disc,
      color: 'text-indigo-600 dark:text-indigo-400',
      bg: 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200 dark:border-indigo-500/30',
      to: '/playback',
    },
    {
      label: 'Active Alerts',
      value: activeAlerts,
      sub: 'Unacknowledged events',
      icon: BellRing,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30',
      to: '/alerts',
    },
    {
      label: 'Storage Utilization',
      value: `${storagePct}%`,
      sub: `${activeOrg.usedStorageTB} / ${activeOrg.allocatedStorageTB} TB`,
      icon: HardDrive,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30',
      to: portalRole === 'installer_admin' ? '/storage' : '/playback',
    },
  ];

  const isDark = theme === 'dark';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {portalRole === 'installer_admin'
              ? 'Installer NOC & Security Overview'
              : 'My Security Overview'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            {activeOrg.name} · {activeOrg.region} · {activeOrg.plan}
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate('/smart-search')}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-[#121215] hover:bg-slate-50 dark:hover:bg-zinc-800 text-xs font-medium text-slate-700 dark:text-zinc-200 transition-colors cursor-pointer shadow-sm"
          >
            Smart Video Search
          </button>
          <button
            onClick={() => navigate('/live')}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm shadow-blue-600/20"
          >
            Open Live Matrix
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Installer-Only Multi-Tenant Portfolio Banner */}
      {portalRole === 'installer_admin' && (
        <div className="p-4 rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-gradient-to-r from-blue-50 via-white to-emerald-50 dark:from-blue-950/30 dark:via-[#121215] dark:to-emerald-950/20 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600 text-white shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Managed Security Provider Portfolio
              </p>
              <p className="text-xs text-slate-600 dark:text-zinc-400 mt-0.5">
                <strong>{organizations.length}</strong> client organizations ·{' '}
                <strong>{allCameras.length}</strong> total provisioned cameras across{' '}
                <strong>{organizations.reduce((a, o) => a + o.sites, 0)}</strong> sites
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate('/clients')}
            className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-zinc-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-zinc-900 text-xs font-semibold flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
          >
            Manage Client Sites
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              onClick={() => navigate(kpi.to)}
              className="text-left p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] hover:border-blue-400 dark:hover:border-zinc-700 shadow-sm hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                  {kpi.label}
                </span>
                <div className={`p-2 rounded-xl border ${kpi.bg}`}>
                  <Icon className={`w-4 h-4 ${kpi.color}`} />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-3 tabular-nums">
                {kpi.value}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1 group-hover:text-slate-700 dark:group-hover:text-zinc-300 transition-colors">
                {kpi.sub}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Middle Row: Recording Activity Chart + Recent Security Events */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                24-Hour Recording &amp; Ingestion Activity
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                Cloud Vault vs. Local Bridge throughput (GB/hr · simulated)
              </p>
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-sm bg-blue-600" />
                Cloud Vault
              </span>
              <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
                Local CMVR
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={RECORDING_ACTIVITY_24H}>
                <defs>
                  <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="localGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={isDark ? '#27272A' : '#E2E8F0'}
                  vertical={false}
                />
                <XAxis
                  dataKey="hour"
                  stroke={isDark ? '#71717A' : '#64748B'}
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis
                  stroke={isDark ? '#71717A' : '#64748B'}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#121215' : '#FFFFFF',
                    borderColor: isDark ? '#27272A' : '#E2E8F0',
                    color: isDark ? '#F4F4F5' : '#0F172A',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="cloudGB"
                  name="Cloud Vault (GB)"
                  stroke="#2563EB"
                  strokeWidth={2}
                  fill="url(#cloudGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="localGB"
                  name="Local CMVR (GB)"
                  stroke="#10B981"
                  strokeWidth={2}
                  fill="url(#localGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Security Events */}
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Recent Security Events
              </h2>
            </div>
            <button
              onClick={() => navigate('/alerts')}
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>

          <div className="space-y-2.5 flex-1 overflow-y-auto pr-1">
            {events.slice(0, 5).map((ev) => {
              const sevColor =
                ev.severity === 'critical'
                  ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30'
                  : ev.severity === 'high'
                  ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30'
                  : ev.severity === 'medium'
                  ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30'
                  : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 border-slate-200 dark:border-zinc-700';

              return (
                <button
                  key={ev.id}
                  onClick={() => {
                    markEventRead(ev.id);
                    navigate('/alerts');
                  }}
                  className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-[#09090B]/70 hover:border-blue-300 dark:hover:border-zinc-700 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md border text-[10px] font-mono uppercase ${sevColor}`}
                    >
                      {ev.severity}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{ev.relativeTime}</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100 mt-1.5 truncate">
                    {ev.title}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 truncate">
                    {ev.cameraName} · {ev.location}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Featured Live Previews, Camera Health Stats, User Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Priority Feeds (Demo)
            </h2>
            <button
              onClick={() => navigate('/live')}
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Expand Matrix
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {cameras.slice(0, 4).map((cam) => (
              <div
                key={cam.id}
                onClick={() => navigate('/live')}
                className="aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 hover:border-blue-500 transition-colors cursor-pointer"
              >
                <CameraFeedCanvas
                  cameraId={cam.id}
                  cameraName={cam.name}
                  sceneType={cam.sceneType}
                  status={cam.status}
                  recording={cam.recordingStatus === 'recording'}
                  compact
                />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-emerald-500" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Camera Health Statistics
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-zinc-400">Site 30-Day Uptime</p>
                <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 tabular-nums">
                  {avgUptime}%
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-[11px] font-mono text-emerald-700 dark:text-emerald-300">
                SLA NOMINAL
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  label: '4K UHD Streams',
                  pct: 25,
                  count: cameras.filter((c) => c.streamQuality === '4K UHD').length,
                  color: 'bg-blue-600',
                },
                {
                  label: '1080p HD Streams',
                  pct: 56,
                  count: cameras.filter((c) => c.streamQuality === '1080p HD').length,
                  color: 'bg-emerald-500',
                },
                {
                  label: 'Offline / Degraded',
                  pct: 19,
                  count: cameras.filter((c) => c.status !== 'online').length,
                  color: 'bg-rose-500',
                },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 dark:text-zinc-300">{row.label}</span>
                    <span className="font-mono text-slate-500 dark:text-zinc-400">
                      {row.count} cams
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.color}`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                {portalRole === 'installer_admin' ? 'Operator Activity' : 'Staff & Guard Activity'}
              </h2>
            </div>
            <button
              onClick={() => navigate('/users')}
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Manage
            </button>
          </div>
          <div className="space-y-3">
            {users.slice(0, 4).map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-900 dark:text-zinc-100 truncate">
                    {u.name}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                    {u.activityHistory[0]?.action || u.role}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-slate-400 shrink-0">
                  {u.lastActive}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
