import React, { useState } from 'react';
import {
  Building2,
  Bell,
  Shield,
  Monitor,
  HardDrive,
  Lock,
  Info,
  Save,
} from 'lucide-react';
import { useVms } from '../context/VmsContext';

type SettingsTab =
  | 'organization'
  | 'notifications'
  | 'permissions'
  | 'display'
  | 'storage'
  | 'security'
  | 'about';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, activeOrg, pushToast } = useVms();
  const [tab, setTab] = useState<SettingsTab>('organization');

  const tabs: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
    { id: 'organization', label: 'Organization Profile', icon: Building2 },
    { id: 'notifications', label: 'Notification Preferences', icon: Bell },
    { id: 'permissions', label: 'User Permissions', icon: Shield },
    { id: 'display', label: 'Display Settings', icon: Monitor },
    { id: 'storage', label: 'Storage Preferences', icon: HardDrive },
    { id: 'security', label: 'Security Settings', icon: Lock },
    { id: 'about', label: 'Application Info', icon: Info },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    pushToast({
      title: 'Settings Saved (Demo)',
      description: 'Updated preferences in local browser state.',
      variant: 'success',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          System Settings
        </h1>
        <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
          Configure organization defaults, SOC notifications, display preferences, and security
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabs Sidebar */}
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm p-2 space-y-1 h-fit">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30'
                    : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-800/50 border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Settings Panel */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm p-6 space-y-6 text-xs"
        >
          {tab === 'organization' && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Organization Profile</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    value={settings.orgDisplayName}
                    onChange={(e) => updateSettings({ orgDisplayName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Primary Timezone</label>
                  <select
                    value={settings.timezone}
                    onChange={(e) => updateSettings({ timezone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
                  >
                    <option>America/New_York (EST)</option>
                    <option>America/Los_Angeles (PST)</option>
                    <option>Europe/Berlin (CET)</option>
                    <option>Asia/Kolkata (IST)</option>
                  </select>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                Active Tenant ID: {activeOrg.id} · Region: {activeOrg.region} · Plan: {activeOrg.plan}
              </div>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Notification Preferences</h2>
              {[
                {
                  key: 'emailAlerts' as const,
                  label: 'Email Digest & Incident Summaries',
                  desc: 'Send critical alert snapshots to SOC distribution list (simulated)',
                },
                {
                  key: 'pushAlerts' as const,
                  label: 'Real-Time Console Toast Alerts',
                  desc: 'Display live popups for high-severity events in the dashboard',
                },
                {
                  key: 'criticalSms' as const,
                  label: 'SMS Escalation for Offline Cameras',
                  desc: 'Notify on-call field technician when PoE heartbeat fails',
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 cursor-pointer"
                >
                  <div>
                    <p className="font-medium text-slate-800 dark:text-zinc-200">{item.label}</p>
                    <p className="text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings[item.key]}
                    onChange={(e) => updateSettings({ [item.key]: e.target.checked })}
                    className="accent-sky-500 w-4 h-4"
                  />
                </label>
              ))}
            </div>
          )}

          {tab === 'permissions' && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Default User Permissions</h2>
              <p className="text-slate-500 dark:text-zinc-400">
                Role-based policies govern live stream access, clip export, and bridge configuration.
                Manage individual accounts in the User Management screen.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { role: 'Super Admin', scope: 'Full multi-org & billing control' },
                  { role: 'Security Manager', scope: 'Rules, exports, and alert triage' },
                  { role: 'Security Operator', scope: 'Live matrix & smart search' },
                  { role: 'Viewer', scope: 'Read-only public zone cameras' },
                ].map((r) => (
                  <div key={r.role} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800">
                    <p className="font-semibold text-blue-700 dark:text-blue-300">{r.role}</p>
                    <p className="text-slate-500 dark:text-zinc-400 mt-0.5">{r.scope}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'display' && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Display Settings</h2>
              <div>
                <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">
                  Default Live Matrix Layout
                </label>
                <select
                  value={settings.defaultLayout}
                  onChange={(e) =>
                    updateSettings({ defaultLayout: e.target.value as '1' | '4' | '9' | '16' })
                  }
                  className="w-full max-w-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
                >
                  <option value="1">1 Camera (Focus)</option>
                  <option value="4">4 Cameras (2x2)</option>
                  <option value="9">9 Cameras (3x3)</option>
                  <option value="16">16 Cameras (4x4)</option>
                </select>
              </div>
              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 cursor-pointer">
                <div>
                  <p className="font-medium text-slate-800 dark:text-zinc-200">Show AI Bounding Box Overlays</p>
                  <p className="text-slate-500 mt-0.5">Highlight detected people &amp; vehicles</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.showBoundingBoxes}
                  onChange={(e) => updateSettings({ showBoundingBoxes: e.target.checked })}
                  className="accent-sky-500 w-4 h-4"
                />
              </label>
            </div>
          )}

          {tab === 'storage' && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Storage Preferences</h2>
              <div>
                <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">
                  Default Cloud Retention (Days)
                </label>
                <input
                  type="number"
                  min={7}
                  max={365}
                  value={settings.defaultRetentionDays}
                  onChange={(e) =>
                    updateSettings({ defaultRetentionDays: Number(e.target.value) })
                  }
                  className="w-full max-w-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100 font-mono"
                />
              </div>
              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 cursor-pointer">
                <div>
                  <p className="font-medium text-slate-800 dark:text-zinc-200">Auto-Archive Motion Clips to Cloud</p>
                  <p className="text-slate-500 mt-0.5">Replicate local CMVR events to S3 vault</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoArchiveCloud}
                  onChange={(e) => updateSettings({ autoArchiveCloud: e.target.checked })}
                  className="accent-sky-500 w-4 h-4"
                />
              </label>
            </div>
          )}

          {tab === 'security' && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Security Settings</h2>
              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 cursor-pointer">
                <div>
                  <p className="font-medium text-slate-800 dark:text-zinc-200">Enforce SAML 2.0 / OIDC SSO (Demo)</p>
                  <p className="text-slate-500 mt-0.5">Require enterprise identity provider</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.ssoEnforced}
                  onChange={(e) => updateSettings({ ssoEnforced: e.target.checked })}
                  className="accent-sky-500 w-4 h-4"
                />
              </label>
              <div>
                <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">
                  Idle Session Timeout (Minutes)
                </label>
                <input
                  type="number"
                  min={5}
                  max={120}
                  value={settings.sessionTimeoutMin}
                  onChange={(e) =>
                    updateSettings({ sessionTimeoutMin: Number(e.target.value) })
                  }
                  className="w-full max-w-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100 font-mono"
                />
              </div>
            </div>
          )}

          {tab === 'about' && (
            <div className="space-y-3">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Application Information</h2>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 space-y-2 font-mono text-[11px] text-slate-700 dark:text-zinc-300">
                <div>Product: SecureVision VMS — Interactive Frontend Demo</div>
                <div>Version: 4.2.0-demo</div>
                <div>Architecture: React 19 + TypeScript + Vite + Tailwind CSS</div>
                <div>Status: Frontend-Only Simulation (No Backend / RTSP Connected)</div>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-zinc-800 flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              Save Preferences
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
