import React, { useState } from 'react';
import {
  Wifi,
  Globe,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Zap,
  MonitorCheck,
  Info,
  Radio,
} from 'lucide-react';
import { useVms } from '../context/VmsContext';
import { CameraFeedCanvas } from '../components/CameraFeedCanvas';

export const LocalAudioPage: React.FC = () => {
  const { cameras, pushToast } = useVms();
  const audioCameras = cameras.filter((c) => c.twoWayAudio);
  const [selectedCamId, setSelectedCamId] = useState(audioCameras[0]?.id || cameras[0].id);
  const [micActive, setMicActive] = useState(false);
  const [speakerActive, setSpeakerActive] = useState(true);
  const [localViewingMode, setLocalViewingMode] = useState<'LAN Direct' | 'Cloud Relay'>('LAN Direct');

  const activeCam = cameras.find((c) => c.id === selectedCamId) || cameras[0];

  const toggleMic = () => {
    const next = !micActive;
    setMicActive(next);
    pushToast({
      title: next ? 'Two-Way Intercom Mic Armed (UI Demo)' : 'Intercom Mic Muted',
      description: next
        ? `Simulated push-to-talk active for ${activeCam.id}. No actual audio transmitted.`
        : 'Microphone input disabled.',
      variant: next ? 'info' : 'warning',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Local Viewing &amp; Two-Way Audio
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Low-latency LAN bridge diagnostics and simulated two-way intercom controls
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>UI demonstration only — no actual audio stream or hardware microphone is connected.</span>
        </div>
      </div>

      {/* Network & Latency Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-zinc-400">Local Video Viewing</p>
            <p className="text-lg font-bold text-emerald-400 mt-1">{localViewingMode}</p>
            <p className="text-[11px] font-mono text-slate-500 mt-0.5">Bridge: {activeCam.bridgeName}</p>
          </div>
          <MonitorCheck className="w-5 h-5 text-emerald-400" />
        </div>

        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-zinc-400">Network Connection</p>
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400 mt-1">1000 Mbps LAN</p>
            <p className="text-[11px] font-mono text-slate-500 mt-0.5">VLAN 24 · PoE+ Healthy</p>
          </div>
          <Wifi className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>

        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-zinc-400">Low-Latency Indicator</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
              {localViewingMode === 'LAN Direct' ? '18 ms' : '64 ms'}
            </p>
            <p className="text-[11px] font-mono text-emerald-400 mt-0.5">WebRTC / Sub-100ms (Demo)</p>
          </div>
          <Zap className="w-5 h-5 text-amber-400" />
        </div>

        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-zinc-400">Internet Uplink</p>
            <p className="text-lg font-bold text-emerald-400 mt-1">Connected</p>
            <p className="text-[11px] font-mono text-slate-500 mt-0.5">Cloud Sync · TLS 1.3</p>
          </div>
          <Globe className="w-5 h-5 text-indigo-400" />
        </div>
      </div>

      {/* Main Split: Feed + Two-Way Audio Console */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
            <select
              value={selectedCamId}
              onChange={(e) => setSelectedCamId(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 cursor-pointer"
            >
              {audioCameras.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id} · {c.name}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1 bg-slate-50 dark:bg-[#09090B] p-1 rounded-xl border border-slate-200 dark:border-zinc-800">
              {(['LAN Direct', 'Cloud Relay'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setLocalViewingMode(mode)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${
                    localViewingMode === mode
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:text-zinc-200'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="aspect-video w-full">
            <CameraFeedCanvas
              cameraId={activeCam.id}
              cameraName={activeCam.name}
              sceneType={activeCam.sceneType}
              status={activeCam.status}
              quality={activeCam.streamQuality}
              fps={activeCam.fps}
            />
          </div>
        </div>

        {/* Two-Way Audio Control Panel */}
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm p-5 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Radio className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Two-Way Audio Console</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Simulated half-duplex intercom for {activeCam.name}
            </p>

            {/* Status Pill */}
            <div className="mt-4 p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-zinc-400">Audio Channel Status</span>
                <span
                  className={`font-mono font-semibold ${
                    micActive ? 'text-rose-400' : speakerActive ? 'text-emerald-400' : 'text-slate-500'
                  }`}
                >
                  {micActive ? 'TX ACTIVE (DEMO)' : speakerActive ? 'RX LISTENING (DEMO)' : 'IDLE'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-zinc-400">Codec (Simulated)</span>
                <span className="font-mono text-slate-700 dark:text-zinc-300">Opus 48kHz / AAC</span>
              </div>
            </div>
          </div>

          {/* Mic & Speaker Toggles */}
          <div className="space-y-3">
            <button
              onClick={toggleMic}
              className={`w-full py-3 px-4 rounded-xl border font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                micActive
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                  : 'bg-sky-500 hover:bg-sky-400 border-sky-500 text-[#070B14]'
              }`}
            >
              {micActive ? <Mic className="w-4 h-4 animate-pulse" /> : <MicOff className="w-4 h-4" />}
              {micActive ? 'Stop Talking (Mute Mic)' : 'Push to Talk (Enable Mic)'}
            </button>

            <button
              onClick={() => setSpeakerActive((s) => !s)}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                speakerActive
                  ? 'bg-slate-50 dark:bg-[#09090B] border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-50 dark:bg-[#09090B] border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400'
              }`}
            >
              {speakerActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              {speakerActive ? 'Speaker Output Enabled' : 'Speaker Output Muted'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
