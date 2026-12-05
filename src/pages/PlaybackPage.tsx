import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Download,
  Calendar,
  Film,
  CheckCircle2,
} from 'lucide-react';
import { useVms } from '../context/VmsContext';
import { RECORDING_CLIPS } from '../data/mockData';
import { CameraFeedCanvas } from '../components/CameraFeedCanvas';
import { Modal } from '../components/Modal';

export const PlaybackPage: React.FC = () => {
  const { cameras, pushToast } = useVms();
  const [selectedCamId, setSelectedCamId] = useState(cameras[0]?.id || 'CAM-0101');
  const [selectedDate, setSelectedDate] = useState('2026-12-05');
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<1 | 2 | 4>(1);
  const [timelineMinute, setTimelineMinute] = useState(1140); // 19:00
  const [selectedClipId, setSelectedClipId] = useState<string>(RECORDING_CLIPS[0].id);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<'MP4 (H.264)' | 'MKV (Lossless)'>('MP4 (H.264)');

  const activeCam = cameras.find((c) => c.id === selectedCamId) || cameras[0];
  const camClips = RECORDING_CLIPS.filter((c) => c.cameraId === selectedCamId);
  const activeClips = camClips.length > 0 ? camClips : RECORDING_CLIPS;

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTimelineMinute((m) => (m >= 1439 ? 0 : m + 1));
    }, 1000 / speed);
    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const formatMinute = (totalMin: number) => {
    const h = String(Math.floor(totalMin / 60)).padStart(2, '0');
    const m = String(totalMin % 60).padStart(2, '0');
    return `${h}:${m}:00`;
  };

  const handlePrevNextEvent = (dir: -1 | 1) => {
    const idx = activeClips.findIndex((c) => c.id === selectedClipId);
    const nextIdx = (idx + dir + activeClips.length) % activeClips.length;
    const nextClip = activeClips[nextIdx];
    setSelectedClipId(nextClip.id);
    const [hh, mm] = nextClip.startTime.split(':').map(Number);
    setTimelineMinute(hh * 60 + mm);
    pushToast({
      title: dir === 1 ? 'Jumped to Next Event' : 'Jumped to Previous Event',
      description: `${nextClip.eventTitle || 'Continuous Segment'} (${nextClip.startTime})`,
      variant: 'info',
    });
  };

  const handleExportConfirm = () => {
    setExportOpen(false);
    pushToast({
      title: 'Recording Export Queued (Demo)',
      description: `Exporting ${activeCam.id} (${selectedDate}) as ${exportFormat}.`,
      variant: 'success',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Recordings &amp; Playback
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Simulated timeline scrubbing, variable speed playback, and clip export
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedCamId}
            onChange={(e) => setSelectedCamId(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white dark:bg-[#121215] shadow-sm border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 cursor-pointer"
          >
            {cameras.map((c) => (
              <option key={c.id} value={c.id}>
                {c.id} · {c.name}
              </option>
            ))}
          </select>

          <div className="relative">
            <Calendar className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-[#121215] shadow-sm border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200"
            />
          </div>

          <button
            onClick={() => setExportOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export Recording
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Player + Timeline */}
        <div className="xl:col-span-2 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm overflow-hidden">
            <div className="aspect-video w-full">
              <CameraFeedCanvas
                cameraId={activeCam.id}
                cameraName={activeCam.name}
                sceneType={activeCam.sceneType}
                status={activeCam.status === 'offline' ? 'online' : activeCam.status}
                recording={false}
                quality={activeCam.streamQuality}
                fps={activeCam.fps || 30}
                isPlaying={isPlaying}
                playbackTimeOverride={`${selectedDate} ${formatMinute(timelineMinute)} (${speed}x)`}
              />
            </div>

            {/* Playback Controls Bar */}
            <div className="p-4 border-t border-slate-200 dark:border-zinc-800 space-y-4">
              {/* Availability & Scrubber */}
              <div>
                <div className="flex items-center justify-between text-[11px] mb-2">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Recording Available (Hybrid Cloud + NVR · Simulated)
                  </span>
                  <span className="font-mono text-slate-700 dark:text-zinc-300 tabular-nums">
                    {selectedDate} · {formatMinute(timelineMinute)}
                  </span>
                </div>

                {/* Visual Timeline Bar with event markers */}
                <div className="relative h-8 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 px-2 flex items-center">
                  {/* Continuous availability band */}
                  <div className="absolute inset-x-2 h-2 rounded-full bg-sky-500/20" />
                  {/* Motion / AI event markers */}
                  <div className="absolute left-[25%] w-2 h-3 rounded-sm bg-amber-400/80" title="Motion Event" />
                  <div className="absolute left-[54%] w-2 h-3 rounded-sm bg-amber-400/80" title="Motion Event" />
                  <div className="absolute left-[78%] w-3 h-3 rounded-sm bg-rose-500/90" title="AI Alert Event" />
                  <input
                    type="range"
                    min={0}
                    max={1439}
                    value={timelineMinute}
                    onChange={(e) => setTimelineMinute(Number(e.target.value))}
                    className="relative z-10 w-full accent-sky-500 cursor-pointer"
                    aria-label="Recording timeline scrubber"
                  />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                  <span>00:00</span>
                  <span>06:00</span>
                  <span>12:00</span>
                  <span>18:00</span>
                  <span>23:59</span>
                </div>
              </div>

              {/* Transport & Speed Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePrevNextEvent(-1)}
                    className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:border-zinc-700 text-xs text-slate-700 dark:text-zinc-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                    Prev Event
                  </button>
                  <button
                    onClick={() => setIsPlaying((p) => !p)}
                    className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button
                    onClick={() => handlePrevNextEvent(1)}
                    className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:border-zinc-700 text-xs text-slate-700 dark:text-zinc-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    Next Event
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Speed Selector */}
                <div className="flex items-center gap-1 bg-slate-50 dark:bg-[#09090B] p-1 rounded-xl border border-slate-200 dark:border-zinc-800">
                  <span className="text-[10px] font-mono text-slate-500 px-2">SPEED</span>
                  {([1, 2, 4] as const).map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setSpeed(spd)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                        speed === spd
                          ? 'bg-blue-600 text-white font-semibold'
                          : 'text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:text-zinc-200'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recorded Clips Sidebar */}
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Film className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Recorded Segments
            </h2>
            <span className="text-[11px] font-mono text-slate-500">
              {activeClips.length} clips
            </span>
          </div>

          <div className="space-y-2.5 flex-1">
            {activeClips.map((clip) => {
              const selected = clip.id === selectedClipId;
              return (
                <button
                  key={clip.id}
                  onClick={() => {
                    setSelectedClipId(clip.id);
                    const [hh, mm] = clip.startTime.split(':').map(Number);
                    setTimelineMinute(hh * 60 + mm);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    selected
                      ? 'border-sky-500/60 bg-blue-50 dark:bg-blue-500/10'
                      : 'border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#09090B] hover:border-slate-300 dark:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300">
                      {clip.type.replace('_', ' ')}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-zinc-400">{clip.sizeMb} MB</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100 mt-2">
                    {clip.eventTitle || 'Continuous Archive Segment'}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-zinc-400 mt-1">
                    {clip.startTime} – {clip.endTime} ({clip.durationLabel})
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Export Modal */}
      <Modal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title="Export Recorded Footage (Demo)"
        subtitle={`${activeCam.id} · ${activeCam.name}`}
      >
        <div className="space-y-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-zinc-400">Date</span>
              <span className="font-mono text-slate-800 dark:text-zinc-200">{selectedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-zinc-400">Selected Clip</span>
              <span className="font-mono text-slate-800 dark:text-zinc-200">{selectedClipId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-zinc-400">Watermark</span>
              <span className="text-emerald-400">SHA-256 Tamper Seal (Simulated)</span>
            </div>
          </div>

          <div>
            <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1.5">Container Format</label>
            <select
              value={exportFormat}
              onChange={(e) =>
                setExportFormat(e.target.value as 'MP4 (H.264)' | 'MKV (Lossless)')
              }
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-zinc-200"
            >
              <option value="MP4 (H.264)">MP4 (H.264)</option>
              <option value="MKV (Lossless)">MKV (Lossless)</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => setExportOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleExportConfirm}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download Demo File
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
