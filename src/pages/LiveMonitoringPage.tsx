import React, { useState } from 'react';
import {
  Grid2x2,
  Grid3x3,
  LayoutGrid,
  Square,
  Maximize2,
  Volume2,
  VolumeX,
  Camera as CameraIcon,
  Search,
  Info,
} from 'lucide-react';
import { useVms } from '../context/VmsContext';
import { CameraFeedCanvas } from '../components/CameraFeedCanvas';
import { Modal } from '../components/Modal';
import type { Camera, StreamQuality } from '../types/vms';

type GridLayout = 1 | 4 | 9 | 16;

export const LiveMonitoringPage: React.FC = () => {
  const { cameras, updateCameraQuality, pushToast } = useVms();
  const [layout, setLayout] = useState<GridLayout>(4);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'online' | 'offline'>('all');
  const [zoneFilter, setZoneFilter] = useState<string>('all');
  const [selectedCameraId, setSelectedCameraId] = useState<string>(cameras[0]?.id || '');
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [fullscreenCam, setFullscreenCam] = useState<Camera | null>(null);

  const zones = ['all', ...Array.from(new Set(cameras.map((c) => c.zone)))];

  const filtered = cameras.filter((cam) => {
    const matchesSearch =
      cam.name.toLowerCase().includes(search.toLowerCase()) ||
      cam.id.toLowerCase().includes(search.toLowerCase()) ||
      cam.location.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || cam.status === statusFilter;
    const matchesZone = zoneFilter === 'all' || cam.zone === zoneFilter;
    return matchesSearch && matchesStatus && matchesZone;
  });

  const displayed =
    layout === 1
      ? filtered.filter((c) => c.id === selectedCameraId).length > 0
        ? filtered.filter((c) => c.id === selectedCameraId)
        : filtered.slice(0, 1)
      : filtered.slice(0, layout);

  const gridColsClass =
    layout === 1
      ? 'grid-cols-1'
      : layout === 4
      ? 'grid-cols-1 md:grid-cols-2'
      : layout === 9
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  const handleScreenshot = (cam: Camera) => {
    pushToast({
      title: `Snapshot Captured (Demo)`,
      description: `Saved simulated frame from ${cam.id} (${cam.name}).`,
      variant: 'success',
    });
  };

  const toggleMute = (id: string) => {
    setMutedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5">
      {/* Header + Demo Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Live CCTV Monitoring
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Multi-camera SOC matrix with stream quality profiles and interactive controls
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/25 text-xs text-sky-200">
          <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <span>Demonstration feeds only — simulated video canvases, not live RTSP streams.</span>
        </div>
      </div>

      {/* Controls Toolbar */}
      <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm flex flex-wrap items-center justify-between gap-3">
        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter cameras or locations..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'online' | 'offline')}
            className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 focus:outline-none focus:border-sky-500 cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="online">Online Only</option>
            <option value="offline">Offline Only</option>
          </select>

          <select
            value={zoneFilter}
            onChange={(e) => setZoneFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 focus:outline-none focus:border-sky-500 cursor-pointer"
          >
            {zones.map((z) => (
              <option key={z} value={z}>
                {z === 'all' ? 'All Zones' : z}
              </option>
            ))}
          </select>
        </div>

        {/* Layout Switcher (1, 4, 9, 16) */}
        <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-[#09090B] p-1 rounded-xl border border-slate-200 dark:border-zinc-800">
          {[
            { val: 1 as GridLayout, label: '1', icon: Square },
            { val: 4 as GridLayout, label: '4', icon: Grid2x2 },
            { val: 9 as GridLayout, label: '9', icon: Grid3x3 },
            { val: 16 as GridLayout, label: '16', icon: LayoutGrid },
          ].map((btn) => {
            const Icon = btn.icon;
            const active = layout === btn.val;
            return (
              <button
                key={btn.val}
                onClick={() => setLayout(btn.val)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:text-zinc-100'
                }`}
                title={`${btn.val}-Camera Layout`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Camera Selection Strip (useful in 1-cam or quick jump) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filtered.map((cam) => {
          const isSelected = cam.id === selectedCameraId;
          return (
            <button
              key={cam.id}
              onClick={() => setSelectedCameraId(cam.id)}
              className={`shrink-0 px-3 py-1.5 rounded-xl border text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-sky-500/60 bg-blue-50 dark:bg-blue-500/15 text-sky-200'
                  : 'border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:text-zinc-200'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  cam.status === 'online'
                    ? 'bg-emerald-400'
                    : cam.status === 'degraded'
                    ? 'bg-amber-400'
                    : 'bg-rose-500'
                }`}
              />
              <span className="font-mono text-[11px]">{cam.id}</span>
              <span className="truncate max-w-[140px]">{cam.name}</span>
            </button>
          );
        })}
      </div>

      {/* Camera Grid */}
      {displayed.length === 0 ? (
        <div className="p-12 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm text-center text-sm text-slate-500 dark:text-zinc-400">
          No cameras match your current search or filter criteria.
        </div>
      ) : (
        <div className={`grid ${gridColsClass} gap-4`}>
          {displayed.map((cam) => {
            const isMuted = mutedMap[cam.id] ?? true;
            const isSelected = cam.id === selectedCameraId;
            return (
              <div
                key={cam.id}
                onClick={() => setSelectedCameraId(cam.id)}
                className={`rounded-2xl border overflow-hidden bg-white dark:bg-[#121215] shadow-sm transition-all flex flex-col ${
                  isSelected
                    ? 'border-sky-500/70 ring-1 ring-sky-500/30'
                    : 'border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:border-zinc-700'
                }`}
              >
                {/* Video Canvas */}
                <div className="aspect-video w-full relative">
                  <CameraFeedCanvas
                    cameraId={cam.id}
                    cameraName={cam.name}
                    sceneType={cam.sceneType}
                    status={cam.status}
                    recording={cam.recordingStatus === 'recording'}
                    quality={cam.streamQuality}
                    fps={cam.fps}
                    compact={layout >= 9}
                  />
                </div>

                {/* Camera Card Controls Footer */}
                <div className="px-3 py-2.5 flex items-center justify-between gap-2 border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          cam.status === 'online'
                            ? 'bg-emerald-400'
                            : cam.status === 'degraded'
                            ? 'bg-amber-400'
                            : 'bg-rose-500'
                        }`}
                      />
                      <span className="text-xs font-semibold text-slate-800 dark:text-zinc-200 truncate">
                        {cam.location}
                      </span>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-1 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <select
                      value={cam.streamQuality}
                      onChange={(e) =>
                        updateCameraQuality(cam.id, e.target.value as StreamQuality)
                      }
                      aria-label={`Stream quality for ${cam.name}`}
                      className="px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-[11px] font-mono text-slate-700 dark:text-zinc-300 focus:outline-none focus:border-sky-500 cursor-pointer"
                    >
                      <option value="4K UHD">4K UHD</option>
                      <option value="1080p HD">1080p HD</option>
                      <option value="720p">720p</option>
                      <option value="480p">480p</option>
                    </select>

                    <button
                      onClick={() => toggleMute(cam.id)}
                      className="p-1.5 rounded-lg text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                      title={isMuted ? 'Unmute audio (demo)' : 'Mute audio'}
                      aria-label="Toggle volume"
                    >
                      {isMuted ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      )}
                    </button>

                    <button
                      onClick={() => handleScreenshot(cam)}
                      className="p-1.5 rounded-lg text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                      title="Capture snapshot (demo)"
                      aria-label="Capture snapshot"
                    >
                      <CameraIcon className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => setFullscreenCam(cam)}
                      className="p-1.5 rounded-lg text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                      title="Expand camera"
                      aria-label="Fullscreen camera"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Fullscreen Camera Modal */}
      <Modal
        open={Boolean(fullscreenCam)}
        onClose={() => setFullscreenCam(null)}
        title={fullscreenCam ? `${fullscreenCam.id} — ${fullscreenCam.name}` : ''}
        subtitle={
          fullscreenCam
            ? `${fullscreenCam.location} · ${fullscreenCam.brand} ${fullscreenCam.model} · Demo Stream`
            : ''
        }
        maxWidthClass="max-w-4xl"
      >
        {fullscreenCam && (
          <div className="space-y-4">
            <div className="aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800">
              <CameraFeedCanvas
                cameraId={fullscreenCam.id}
                cameraName={fullscreenCam.name}
                sceneType={fullscreenCam.sceneType}
                status={fullscreenCam.status}
                recording={fullscreenCam.recordingStatus === 'recording'}
                quality={fullscreenCam.streamQuality}
                fps={fullscreenCam.fps}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-zinc-400">
              <div className="font-mono">
                IP: {fullscreenCam.ipAddress} · Bridge: {fullscreenCam.bridgeName} ·{' '}
                {fullscreenCam.bitrateMbps} Mbps
              </div>
              <button
                onClick={() => handleScreenshot(fullscreenCam)}
                className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <CameraIcon className="w-3.5 h-3.5" />
                Save Snapshot (Demo)
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
