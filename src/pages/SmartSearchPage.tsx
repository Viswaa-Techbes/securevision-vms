import React, { useState } from 'react';
import {
  Search,
  Sparkles,
  Download,
  Share2,
  Play,
  Calendar,
  MapPin,
  Filter,
  Info,
} from 'lucide-react';
import { SMART_SEARCH_RESULTS } from '../data/mockData';
import { useVms } from '../context/VmsContext';
import { CameraFeedCanvas } from '../components/CameraFeedCanvas';
import { Modal } from '../components/Modal';
import type { SearchObjectCategory, SmartSearchResult } from '../types/vms';

const EXAMPLE_QUERIES = [
  'Person wearing a blue shirt',
  'White vehicle',
  'Person carrying a backpack',
  'Vehicle entering the parking area',
];

export const SmartSearchPage: React.FC = () => {
  const { cameras, pushToast } = useVms();
  const [query, setQuery] = useState('');
  const [cameraFilter, setCameraFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [category, setCategory] = useState<SearchObjectCategory>('all');
  const [dateFilter, setDateFilter] = useState('2026-12-05');
  const [timeRange, setTimeRange] = useState('00:00 - 23:59');
  const [previewItem, setPreviewItem] = useState<SmartSearchResult | null>(null);

  const locations = ['all', ...Array.from(new Set(SMART_SEARCH_RESULTS.map((r) => r.location)))];

  const results = SMART_SEARCH_RESULTS.filter((item) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.summary.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q)) ||
      item.cameraName.toLowerCase().includes(q);
    const matchesCam = cameraFilter === 'all' || item.cameraId === cameraFilter;
    const matchesLoc = locationFilter === 'all' || item.location === locationFilter;
    const matchesCat = category === 'all' || item.category === category;
    const matchesDate = !dateFilter || item.date === dateFilter;
    return matchesQuery && matchesCam && matchesLoc && matchesCat && matchesDate;
  });

  const handleDownload = (item: SmartSearchResult) => {
    pushToast({
      title: 'Clip Download Simulated',
      description: `Prepared ${item.id}_${item.cameraId}.mp4 (${item.durationSec}s) demo package.`,
      variant: 'success',
    });
  };

  const handleShare = (item: SmartSearchResult) => {
    pushToast({
      title: 'Share Link Copied (Demo)',
      description: `Temporary encrypted link generated for ${item.cameraName} @ ${item.timestamp}.`,
      variant: 'info',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Smart Video Search
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Natural-language forensic search across indexed camera snapshots and events
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Mock search results for demonstration — no real AI video processing is performed.</span>
        </div>
      </div>

      {/* Search Bar & Quick Prompts */}
      <div className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm space-y-4">
        <div className="relative">
          <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe what you're looking for (e.g., 'Person wearing a blue shirt', 'White vehicle')..."
            className="w-full pl-11 pr-28 py-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-sm text-slate-900 dark:text-zinc-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-zinc-800 hover:bg-slate-700 text-xs text-slate-700 dark:text-zinc-300 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-slate-500 uppercase">Try:</span>
          {EXAMPLE_QUERIES.map((ex) => (
            <button
              key={ex}
              onClick={() => setQuery(ex)}
              className={`px-3 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                query.toLowerCase() === ex.toLowerCase()
                  ? 'bg-sky-500/20 border-sky-500/50 text-sky-200'
                  : 'bg-slate-50 dark:bg-[#09090B] border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:border-zinc-700'
              }`}
            >
              {ex}
            </button>
          ))}
        </div>

        {/* Filters Row */}
        <div className="pt-3 border-t border-slate-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">
              Object Type
            </label>
            <div className="flex rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 p-0.5">
              {(['all', 'person', 'vehicle', 'object'] as SearchObjectCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`flex-1 py-1.5 rounded-lg text-[11px] capitalize font-medium transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:text-zinc-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">
              Camera
            </label>
            <select
              value={cameraFilter}
              onChange={(e) => setCameraFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 cursor-pointer"
            >
              <option value="all">All Cameras</option>
              {cameras.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id} · {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">
              Location
            </label>
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 cursor-pointer"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === 'all' ? 'All Locations' : loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">
              Date
            </label>
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">
              Time Window
            </label>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 cursor-pointer"
            >
              <option value="00:00 - 23:59">Last 24 Hours (00:00 – 23:59)</option>
              <option value="17:00 - 20:00">Evening Shift (17:00 – 20:00)</option>
              <option value="08:00 - 17:00">Business Hours (08:00 – 17:00)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
        <span className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          Showing <strong className="text-slate-800 dark:text-zinc-200">{results.length}</strong> simulated matches
        </span>
        <span className="font-mono text-[11px] text-slate-500">Window: {timeRange}</span>
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <div className="p-12 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm text-center space-y-2">
          <Search className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-sm font-medium text-slate-700 dark:text-zinc-300">No simulated matches found</p>
          <p className="text-xs text-slate-500">
            Try clearing filters or selecting one of the example queries above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {results.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm overflow-hidden hover:border-slate-300 dark:border-zinc-700 transition-all flex flex-col"
            >
              <div
                className="aspect-video relative cursor-pointer group"
                onClick={() => setPreviewItem(item)}
              >
                <CameraFeedCanvas
                  cameraId={item.cameraId}
                  cameraName={item.cameraName}
                  sceneType={item.sceneType}
                  highlightBox={item.highlightBox}
                  playbackTimeOverride={`${item.date} ${item.timestamp}`}
                  isPlaying={false}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-sky-500/90 text-[#070B14] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-[10px] font-mono uppercase text-blue-700 dark:text-blue-300">
                      {item.category} · {item.confidence}% match
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-zinc-400">
                      {item.timestamp} ({item.durationSec}s)
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100 mt-2 leading-snug">
                    {item.summary}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    {item.cameraName} · {item.location}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-zinc-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setPreviewItem(item)}
                    className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-500/15 hover:bg-sky-500/25 text-blue-700 dark:text-blue-300 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Preview
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleDownload(item)}
                      className="p-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:text-white cursor-pointer"
                      title="Download demo clip"
                      aria-label="Download clip"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleShare(item)}
                      className="p-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:text-white cursor-pointer"
                      title="Share demo clip"
                      aria-label="Share clip"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Video Preview Modal */}
      <Modal
        open={Boolean(previewItem)}
        onClose={() => setPreviewItem(null)}
        title={previewItem ? previewItem.summary : ''}
        subtitle={
          previewItem
            ? `${previewItem.cameraId} · ${previewItem.cameraName} · ${previewItem.date} ${previewItem.timestamp}`
            : ''
        }
        maxWidthClass="max-w-3xl"
      >
        {previewItem && (
          <div className="space-y-4">
            <div className="aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800">
              <CameraFeedCanvas
                cameraId={previewItem.cameraId}
                cameraName={previewItem.cameraName}
                sceneType={previewItem.sceneType}
                highlightBox={previewItem.highlightBox}
                playbackTimeOverride={`${previewItem.date} ${previewItem.timestamp}`}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {previewItem.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 text-[11px] font-mono text-slate-700 dark:text-zinc-300"
                  >
                    #{t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleShare(previewItem)}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs font-medium text-slate-800 dark:text-zinc-200 flex items-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Share Link (Demo)
                </button>
                <button
                  onClick={() => handleDownload(previewItem)}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Clip (Demo)
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
