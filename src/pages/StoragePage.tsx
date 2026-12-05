import React, { useState } from 'react';
import { HardDrive, Cloud, Layers, RefreshCw, Sliders } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useVms } from '../context/VmsContext';
import { Modal } from '../components/Modal';
import type { StoragePool } from '../types/vms';

export const StoragePage: React.FC = () => {
  const { storagePools, backupJobs, updateStoragePool, triggerBackup } = useVms();
  const [configPool, setConfigPool] = useState<StoragePool | null>(null);
  const [retentionInput, setRetentionInput] = useState(90);

  const totalTB = storagePools.reduce((acc, p) => acc + p.totalTB, 0);
  const usedTB = storagePools.reduce((acc, p) => acc + p.usedTB, 0);
  const availTB = totalTB - usedTB;

  const chartData = storagePools.map((p) => ({
    name: p.architecture,
    used: p.usedTB,
    available: Number((p.totalTB - p.usedTB).toFixed(1)),
  }));

  const openConfig = (pool: StoragePool) => {
    setConfigPool(pool);
    setRetentionInput(pool.retentionDays);
  };

  const saveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    if (!configPool) return;
    updateStoragePool(configPool.id, { retentionDays: retentionInput });
    setConfigPool(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Storage Management
        </h1>
        <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
          Simulated Cloud, Local CMVR, and Hybrid Bridge storage pools &amp; retention policies
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <p className="text-xs text-slate-500 dark:text-zinc-400">Total Provisioned Capacity</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1.5 tabular-nums">{totalTB} TB</p>
          <p className="text-[11px] text-slate-500 mt-1">Across 3 simulated storage tiers</p>
        </div>
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <p className="text-xs text-slate-500 dark:text-zinc-400">Used Storage</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1.5 tabular-nums">
            {usedTB.toFixed(1)} TB
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {Math.round((usedTB / totalTB) * 100)}% utilized
          </p>
        </div>
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <p className="text-xs text-slate-500 dark:text-zinc-400">Available Capacity</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1.5 tabular-nums">
            {availTB.toFixed(1)} TB
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Estimated ~42 days headroom</p>
        </div>
      </div>

      {/* Storage Tiers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {storagePools.map((pool) => {
          const pct = Math.round((pool.usedTB / pool.totalTB) * 100);
          const Icon =
            pool.architecture === 'Cloud'
              ? Cloud
              : pool.architecture === 'Local'
              ? HardDrive
              : Layers;

          return (
            <div
              key={pool.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-blue-600 dark:text-blue-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-blue-600 dark:text-blue-400">
                      {pool.architecture} Storage
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{pool.name}</h3>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono text-emerald-300">
                  {pool.backupStatus}
                </span>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-500 dark:text-zinc-400">
                    {pool.usedTB} TB / {pool.totalTB} TB
                  </span>
                  <span className="font-mono text-slate-800 dark:text-zinc-200">{pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
                  <div className="h-full rounded-full bg-sky-500" style={{ width: `${pct}%` }} />
                </div>
              </div>

              <div className="text-[11px] text-slate-500 dark:text-zinc-400 space-y-1 font-mono">
                <div>Retention: {pool.retentionDays} days</div>
                <div>Encryption: {pool.encryption}</div>
                <div>Location: {pool.location}</div>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-zinc-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => openConfig(pool)}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs text-slate-800 dark:text-zinc-200 flex items-center gap-1.5 cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  Configure
                </button>
                <button
                  onClick={() => triggerBackup(pool.id)}
                  className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-500/15 hover:bg-sky-500/25 border border-blue-200 dark:border-blue-500/30 text-xs text-blue-700 dark:text-blue-300 flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Run Backup
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart + Backup History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
            Storage Utilization by Architecture (TB)
          </h2>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="used" name="Used (TB)" stackId="a" fill="#0EA5E9" />
                <Bar dataKey="available" name="Available (TB)" stackId="a" fill="#1E293B" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Backup History (Simulated)</h2>
          <div className="space-y-2.5">
            {backupJobs.map((job) => (
              <div
                key={job.id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800 dark:text-zinc-200 truncate">{job.poolName}</p>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                    {job.id} · {job.timestamp} · {job.duration}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono text-slate-800 dark:text-zinc-200">{job.sizeGB} GB</p>
                  <span className="text-[10px] font-mono text-emerald-400">{job.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Storage Config Modal */}
      <Modal
        open={Boolean(configPool)}
        onClose={() => setConfigPool(null)}
        title={`Configure ${configPool?.name || ''}`}
        subtitle="Simulated retention policy adjustment"
      >
        <form onSubmit={saveConfig} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">
              Retention Period (Days)
            </label>
            <input
              type="number"
              min={7}
              max={365}
              value={retentionInput}
              onChange={(e) => setRetentionInput(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100 font-mono"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setConfigPool(null)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
            >
              Save Policy
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
