import React, { useEffect, useState } from 'react';
import { WifiOff, AlertTriangle } from 'lucide-react';
import type { CameraStatus, SceneType } from '../types/vms';

interface HighlightBox {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

interface CameraFeedCanvasProps {
  cameraId: string;
  cameraName: string;
  sceneType: SceneType;
  status?: CameraStatus;
  recording?: boolean;
  quality?: string;
  fps?: number;
  compact?: boolean;
  highlightBox?: HighlightBox;
  showDemoWatermark?: boolean;
  isPlaying?: boolean;
  playbackTimeOverride?: string;
}

const SCENE_PALETTES: Record<
  SceneType,
  { bgFrom: string; bgTo: string; accent: string; floor: string }
> = {
  lobby: { bgFrom: '#0F1B2D', bgTo: '#09111E', accent: '#38BDF8', floor: '#132238' },
  parking: { bgFrom: '#101826', bgTo: '#070B12', accent: '#F59E0B', floor: '#172030' },
  warehouse: { bgFrom: '#161D28', bgTo: '#0A0E14', accent: '#34D399', floor: '#1B2432' },
  server_room: { bgFrom: '#0A1526', bgTo: '#050A14', accent: '#22D3EE', floor: '#0F1D32' },
  perimeter: { bgFrom: '#0D171B', bgTo: '#060A0D', accent: '#A3E635', floor: '#111F24' },
  loading_dock: { bgFrom: '#181C24', bgTo: '#0B0D12', accent: '#FB923C', floor: '#1F2430' },
  corridor: { bgFrom: '#121A2A', bgTo: '#080C15', accent: '#60A5FA', floor: '#172136' },
  gate: { bgFrom: '#111924', bgTo: '#070B10', accent: '#38BDF8', floor: '#16202E' },
};

export const CameraFeedCanvas: React.FC<CameraFeedCanvasProps> = ({
  cameraId,
  cameraName,
  sceneType,
  status = 'online',
  recording = true,
  quality = '1080p HD',
  fps = 30,
  compact = false,
  highlightBox,
  showDemoWatermark = true,
  isPlaying = true,
  playbackTimeOverride,
}) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!isPlaying || status === 'offline') return;
    const interval = setInterval(() => {
      setTick((t) => (t + 1) % 3600);
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, status]);

  const palette = SCENE_PALETTES[sceneType] || SCENE_PALETTES.lobby;

  const formatTime = () => {
    if (playbackTimeOverride) return playbackTimeOverride;
    const baseSec = 19 * 3600 + 28 * 60 + 18 + tick;
    const h = String(Math.floor(baseSec / 3600) % 24).padStart(2, '0');
    const m = String(Math.floor((baseSec % 3600) / 60)).padStart(2, '0');
    const s = String(baseSec % 60).padStart(2, '0');
    return `2026-12-05 ${h}:${m}:${s}`;
  };

  // Slight animated horizontal offset for simulated scene activity
  const driftX = isPlaying ? Math.sin(tick * 0.35) * 4 : 0;

  if (status === 'offline') {
    return (
      <div className="relative w-full h-full bg-[#090D16] flex flex-col items-center justify-center overflow-hidden select-none border border-slate-800/80">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, #1E293B 0px, #1E293B 1px, transparent 1px, transparent 4px)',
          }}
        />
        <WifiOff className={`${compact ? 'w-5 h-5' : 'w-8 h-8'} text-rose-500/80 mb-1.5`} />
        <p className="text-[11px] font-mono font-semibold text-rose-400 tracking-wider uppercase">
          NO VIDEO SIGNAL
        </p>
        {!compact && (
          <p className="text-[10px] text-slate-500 mt-0.5 font-mono">
            {cameraId} · HEARTBEAT TIMEOUT (DEMO)
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{
        background: `linear-gradient(180deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
      }}
    >
      {/* Architectural / Surveillance Scene SVG */}
      <svg
        viewBox="0 0 400 225"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-90"
      >
        {/* Perspective Floor */}
        <polygon points="0,145 400,145 400,225 0,225" fill={palette.floor} />
        <line x1="0" y1="145" x2="400" y2="145" stroke="#334155" strokeWidth="1" opacity="0.5" />
        {/* Perspective grid lines */}
        <line x1="200" y1="145" x2="40" y2="225" stroke="#475569" strokeWidth="0.6" opacity="0.35" />
        <line x1="200" y1="145" x2="140" y2="225" stroke="#475569" strokeWidth="0.6" opacity="0.35" />
        <line x1="200" y1="145" x2="260" y2="225" stroke="#475569" strokeWidth="0.6" opacity="0.35" />
        <line x1="200" y1="145" x2="360" y2="225" stroke="#475569" strokeWidth="0.6" opacity="0.35" />

        {/* Scene-specific structures */}
        {sceneType === 'lobby' && (
          <g>
            {/* Glass wall panels & turnstiles */}
            <rect x="40" y="35" width="320" height="110" fill="#1E293B" opacity="0.4" />
            <line x1="120" y1="35" x2="120" y2="145" stroke="#334155" strokeWidth="1.5" />
            <line x1="200" y1="35" x2="200" y2="145" stroke="#334155" strokeWidth="1.5" />
            <line x1="280" y1="35" x2="280" y2="145" stroke="#334155" strokeWidth="1.5" />
            {/* Turnstiles */}
            <rect x="135" y="132" width="16" height="30" rx="2" fill="#334155" />
            <rect x="185" y="132" width="16" height="30" rx="2" fill="#334155" />
            <rect x="235" y="132" width="16" height="30" rx="2" fill="#334155" />
            <circle cx="143" cy="138" r="2" fill="#10B981" />
            <circle cx="193" cy="138" r="2" fill="#10B981" />
            <circle cx="243" cy="138" r="2" fill="#38BDF8" />
            {/* Simulated person silhouette */}
            <g transform={`translate(${160 + driftX}, 96)`}>
              <circle cx="10" cy="8" r="6" fill="#94A3B8" opacity="0.7" />
              <rect x="3" y="16" width="14" height="28" rx="3" fill="#38BDF8" opacity="0.55" />
              <rect x="4" y="44" width="5" height="20" fill="#64748B" opacity="0.65" />
              <rect x="11" y="44" width="5" height="20" fill="#64748B" opacity="0.65" />
            </g>
          </g>
        )}

        {sceneType === 'parking' && (
          <g>
            {/* Parking stalls & gate arm */}
            <polygon points="30,210 110,155 150,155 85,210" fill="#1E293B" opacity="0.5" />
            <line x1="65" y1="145" x2="20" y2="215" stroke="#F59E0B" strokeWidth="1.2" opacity="0.45" />
            <line x1="150" y1="145" x2="120" y2="215" stroke="#F59E0B" strokeWidth="1.2" opacity="0.45" />
            <line x1="250" y1="145" x2="280" y2="215" stroke="#F59E0B" strokeWidth="1.2" opacity="0.45" />
            {/* Gate barrier */}
            <rect x="60" y="128" width="12" height="26" fill="#334155" />
            <line x1="72" y1="133" x2="195" y2="133" stroke="#EF4444" strokeWidth="3" strokeDasharray="10 6" />
            {/* Parked / entering white vehicle */}
            <g transform={`translate(${115 + driftX * 0.6}, 126)`}>
              <rect x="0" y="14" width="84" height="26" rx="5" fill="#CBD5E1" opacity="0.75" />
              <polygon points="14,14 26,2 60,2 72,14" fill="#94A3B8" opacity="0.75" />
              <circle cx="18" cy="40" r="7" fill="#0F172A" />
              <circle cx="66" cy="40" r="7" fill="#0F172A" />
              <circle cx="4" cy="24" r="2.5" fill="#FEF08A" />
            </g>
          </g>
        )}

        {(sceneType === 'warehouse' || sceneType === 'loading_dock') && (
          <g>
            {/* High-bay shelving & dock doors */}
            <rect x="25" y="45" width="75" height="105" fill="#1E293B" stroke="#334155" strokeWidth="1" />
            <line x1="25" y1="75" x2="100" y2="75" stroke="#475569" strokeWidth="1" />
            <line x1="25" y1="105" x2="100" y2="105" stroke="#475569" strokeWidth="1" />
            <rect x="300" y="45" width="75" height="105" fill="#1E293B" stroke="#334155" strokeWidth="1" />
            <line x1="300" y1="75" x2="375" y2="75" stroke="#475569" strokeWidth="1" />
            <line x1="300" y1="105" x2="375" y2="105" stroke="#475569" strokeWidth="1" />
            {/* Pallet */}
            <rect x="235" y="138" width="42" height="24" rx="2" fill="#B45309" opacity="0.6" />
            <rect x="240" y="122" width="32" height="16" rx="1" fill="#475569" opacity="0.8" />
          </g>
        )}

        {sceneType === 'server_room' && (
          <g>
            {/* Server racks with blinking LEDs */}
            {[55, 115, 225, 285].map((x, idx) => (
              <g key={x}>
                <rect x={x} y="42" width="52" height="112" rx="2" fill="#0F172A" stroke="#1E293B" strokeWidth="1.5" />
                {[55, 70, 85, 100, 115, 130].map((y, r) => (
                  <g key={y}>
                    <line x1={x + 6} y1={y} x2={x + 46} y2={y} stroke="#1E293B" strokeWidth="3" />
                    <circle
                      cx={x + 42}
                      cy={y}
                      r="1.5"
                      fill={(tick + idx + r) % 3 === 0 ? '#22D3EE' : '#10B981'}
                    />
                  </g>
                ))}
              </g>
            ))}
          </g>
        )}

        {(sceneType === 'perimeter' || sceneType === 'gate' || sceneType === 'corridor') && (
          <g>
            {/* Perimeter fence / corridor walls */}
            <rect x="0" y="55" width="400" height="90" fill="#0F172A" opacity="0.55" />
            {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
              <line key={x} x1={x} y1="55" x2={x} y2="145" stroke="#334155" strokeWidth="1" opacity="0.6" />
            ))}
            <g transform={`translate(${210 + driftX}, 98)`}>
              <circle cx="9" cy="7" r="5" fill="#94A3B8" opacity="0.6" />
              <rect x="3" y="14" width="12" height="24" rx="2" fill="#475569" opacity="0.8" />
            </g>
          </g>
        )}

        {/* Camera crosshair reticle */}
        <line x1="194" y1="112" x2="206" y2="112" stroke={palette.accent} strokeWidth="0.7" opacity="0.3" />
        <line x1="200" y1="106" x2="200" y2="118" stroke={palette.accent} strokeWidth="0.7" opacity="0.3" />
      </svg>

      {/* Subtle scanline */}
      <div className="pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-sky-400/[0.04] to-transparent animate-scanline" />

      {/* Optional AI Bounding Box (Smart Search / Analytics) */}
      {highlightBox && (
        <div
          className="absolute border-2 border-amber-400 rounded bg-amber-400/10 pointer-events-none"
          style={{
            left: `${highlightBox.x}%`,
            top: `${highlightBox.y}%`,
            width: `${highlightBox.w}%`,
            height: `${highlightBox.h}%`,
          }}
        >
          <span className="absolute -top-5 left-0 px-1.5 py-0.5 rounded bg-amber-400 text-[#070B14] text-[9px] font-bold whitespace-nowrap shadow">
            {highlightBox.label}
          </span>
        </div>
      )}

      {/* Top-left HUD: REC & Status */}
      <div className="absolute top-2 left-2 flex items-center gap-1.5">
        {recording && (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/65 backdrop-blur-sm border border-white/10 text-[10px] font-mono font-semibold text-rose-400">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
            REC
          </span>
        )}
        {status === 'degraded' && (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-[10px] font-mono text-amber-300">
            <AlertTriangle className="w-2.5 h-2.5" />
            LOW FPS
          </span>
        )}
        {showDemoWatermark && (
          <span className="px-1.5 py-0.5 rounded bg-sky-500/15 border border-sky-400/30 text-[9px] font-mono uppercase tracking-wider text-sky-300">
            DEMO SIM
          </span>
        )}
      </div>

      {/* Top-right HUD: Quality / FPS */}
      {!compact && (
        <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/65 backdrop-blur-sm border border-white/10 text-[10px] font-mono text-slate-300">
          {quality} · {fps}fps
        </div>
      )}

      {/* Bottom HUD: Camera ID + Timestamp */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-2.5 py-1.5 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-slate-100 truncate">{cameraName}</p>
          {!compact && (
            <p className="text-[10px] font-mono text-slate-400">{cameraId}</p>
          )}
        </div>
        <span className="text-[10px] font-mono text-slate-300 shrink-0 tabular-nums">
          {formatTime()}
        </span>
      </div>
    </div>
  );
};
