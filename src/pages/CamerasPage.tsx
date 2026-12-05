import React, { useState } from 'react';
import { Plus, Search, Disc, Info } from 'lucide-react';
import { useVms } from '../context/VmsContext';
import { Modal } from '../components/Modal';
import type { SceneType, StreamQuality } from '../types/vms';

export const CamerasPage: React.FC = () => {
  const { cameras, addCamera, toggleCameraRecording } = useVms();
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);

  const [name, setName] = useState('');
  const [location, setLocation] = useState('Building B · Floor 2');
  const [zone, setZone] = useState('Public Access');
  const [brand, setBrand] = useState('Axis Communications');
  const [model, setModel] = useState('P3265-LVE');
  const [ipAddress, setIpAddress] = useState('10.24.16.204');
  const [storageMode, setStorageMode] = useState<'Cloud' | 'Local' | 'Hybrid'>('Hybrid');
  const [sceneType, setSceneType] = useState<SceneType>('lobby');

  const filtered = cameras.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.location.toLowerCase().includes(search.toLowerCase()) ||
      c.ipAddress.includes(search)
  );

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    addCamera({
      name,
      location,
      zone,
      brand,
      model,
      ipAddress,
      status: 'online',
      recordingStatus: 'recording',
      resolution: '2560x1440',
      fps: 30,
      bitrateMbps: 4.8,
      streamQuality: '1080p HD' as StreamQuality,
      storageMode,
      bridgeName: storageMode === 'Cloud' ? 'SV-Camera-Direct' : 'SV-Bridge-East-01',
      twoWayAudio: true,
      sceneType,
    });
    setName('');
    setAddOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Camera Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Device inventory, bridge assignments, and simulated camera onboarding
          </p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Camera (Demo)
        </button>
      </div>

      {/* Search Bar */}
      <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ID, name, location, or IP..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 placeholder-slate-500 focus:outline-none focus:border-sky-500"
          />
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
          {filtered.length} of {cameras.length} devices
        </span>
      </div>

      {/* Inventory Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/60 text-[10px] font-mono uppercase text-slate-500 dark:text-zinc-400">
                <th className="px-4 py-3">Camera ID</th>
                <th className="px-4 py-3">Name &amp; Location</th>
                <th className="px-4 py-3">Brand / Model</th>
                <th className="px-4 py-3">IP Address (Demo)</th>
                <th className="px-4 py-3">Connection</th>
                <th className="px-4 py-3">Recording</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-zinc-800">
              {filtered.map((cam) => (
                <tr key={cam.id} className="hover:bg-slate-100 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="px-4 py-3.5 font-mono text-blue-600 dark:text-blue-400 font-medium">{cam.id}</td>
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-slate-900 dark:text-zinc-100">{cam.name}</div>
                    <div className="text-[11px] text-slate-500 dark:text-zinc-400">{cam.location}</div>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-zinc-300">
                    <div>{cam.brand}</div>
                    <div className="text-[11px] font-mono text-slate-500">{cam.model}</div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-slate-700 dark:text-zinc-300">{cam.ipAddress}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border ${
                        cam.status === 'online'
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : cam.status === 'degraded'
                          ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                          : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          cam.status === 'online'
                            ? 'bg-emerald-400'
                            : cam.status === 'degraded'
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                        }`}
                      />
                      {cam.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-mono ${
                        cam.recordingStatus === 'recording'
                          ? 'text-blue-700 dark:text-blue-300'
                          : 'text-slate-500'
                      }`}
                    >
                      <Disc className="w-3 h-3" />
                      {cam.recordingStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      onClick={() => toggleCameraRecording(cam.id)}
                      className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-[11px] text-slate-700 dark:text-zinc-300 cursor-pointer"
                    >
                      {cam.recordingStatus === 'recording' ? 'Pause Rec' : 'Start Rec'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Camera Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Register New Camera (Simulated)"
        subtitle="Adds a mock camera to local state — no RTSP or ONVIF connection is attempted"
      >
        <form onSubmit={handleRegister} className="space-y-4 text-xs">
          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/25 text-sky-200 flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400" />
            <span>Demo onboarding only. No network scan or RTSP handshake occurs.</span>
          </div>

          <div>
            <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Camera Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., North Annex — Loading Bay 1"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Location</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Zone</label>
              <input
                type="text"
                required
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Brand</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              >
                <option>Axis Communications</option>
                <option>Hanwha Vision</option>
                <option>Bosch Security</option>
                <option>i-PRO</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Model</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Dummy IP</label>
              <input
                type="text"
                value={ipAddress}
                onChange={(e) => setIpAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Storage Mode</label>
              <select
                value={storageMode}
                onChange={(e) =>
                  setStorageMode(e.target.value as 'Cloud' | 'Local' | 'Hybrid')
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              >
                <option value="Hybrid">Hybrid (Bridge + Cloud)</option>
                <option value="Cloud">Camera Direct to Cloud</option>
                <option value="Local">Local CMVR Only</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Demo Scene Preview</label>
              <select
                value={sceneType}
                onChange={(e) => setSceneType(e.target.value as SceneType)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              >
                <option value="lobby">Lobby / Turnstiles</option>
                <option value="parking">Parking Lot</option>
                <option value="warehouse">Warehouse Aisle</option>
                <option value="server_room">Server Vault</option>
                <option value="gate">Security Gate</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
            >
              Register Camera
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
