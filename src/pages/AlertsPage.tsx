import React, { useState } from 'react';
import {
  Bell,
  CheckCheck,
  Eye,
  Filter,
  ShieldCheck,
} from 'lucide-react';
import { useVms } from '../context/VmsContext';
import { Modal } from '../components/Modal';
import { CameraFeedCanvas } from '../components/CameraFeedCanvas';
import type { AlertSeverity, AlertType, SecurityEvent } from '../types/vms';

export const AlertsPage: React.FC = () => {
  const { events, markEventRead, markAllEventsRead, acknowledgeEvent } = useVms();
  const [typeFilter, setTypeFilter] = useState<'all' | AlertType>('all');
  const [severityFilter, setSeverityFilter] = useState<'all' | AlertSeverity>('all');
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [detailEvent, setDetailEvent] = useState<SecurityEvent | null>(null);

  const filtered = events.filter((ev) => {
    const matchType = typeFilter === 'all' || ev.type === typeFilter;
    const matchSev = severityFilter === 'all' || ev.severity === severityFilter;
    const matchUnread = !unreadOnly || !ev.read;
    return matchType && matchSev && matchUnread;
  });

  const severityStyle = (sev: AlertSeverity) => {
    switch (sev) {
      case 'critical':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
      case 'high':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'medium':
        return 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30';
      default:
        return 'bg-slate-700/40 text-slate-700 dark:text-zinc-300 border-slate-600/40';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Alerts &amp; Security Events
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Simulated real-time SOC alert stream with severity triage and acknowledgement
          </p>
        </div>

        <button
          onClick={markAllEventsRead}
          className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-[#121215] shadow-sm hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs font-medium text-slate-800 dark:text-zinc-200 flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <CheckCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          Mark All Read
        </button>
      </div>

      {/* Filters */}
      <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Filter className="w-4 h-4 text-slate-500" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'all' | AlertType)}
            className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 cursor-pointer"
          >
            <option value="all">All Event Types</option>
            <option value="motion">Motion Detection</option>
            <option value="person">Person Detection</option>
            <option value="vehicle">Vehicle Activity</option>
            <option value="offline">Camera Offline</option>
            <option value="restricted">Restricted Zone</option>
            <option value="access_control">Access Control</option>
          </select>

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value as 'all' | AlertSeverity)}
            className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 cursor-pointer"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-zinc-300 ml-2 cursor-pointer">
            <input
              type="checkbox"
              checked={unreadOnly}
              onChange={(e) => setUnreadOnly(e.target.checked)}
              className="rounded accent-sky-500"
            />
            Unread only
          </label>
        </div>

        <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
          {filtered.length} event{filtered.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Alert Feed List */}
      <div className="space-y-3">
        {filtered.map((ev) => (
          <div
            key={ev.id}
            className={`p-4 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
              !ev.read
                ? 'border-sky-500/40 bg-white dark:bg-[#121215] shadow-sm shadow-lg shadow-sky-500/5'
                : 'border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-[#121215]/80'
            }`}
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 shrink-0 mt-0.5">
                <Bell className={`w-4 h-4 ${!ev.read ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'}`} />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-md border text-[10px] font-mono uppercase ${severityStyle(ev.severity)}`}>
                    {ev.severity}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">{ev.id}</span>
                  {!ev.read && (
                    <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-blue-700 dark:text-blue-300 text-[10px] font-semibold">
                      NEW
                    </span>
                  )}
                  {ev.acknowledged && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
                      <ShieldCheck className="w-3 h-3" />
                      Acknowledged
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100 mt-1.5">{ev.title}</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">{ev.description}</p>
                <p className="text-[11px] font-mono text-slate-500 mt-1.5">
                  {ev.cameraId} · {ev.cameraName} · {ev.timestamp}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {!ev.acknowledged && (
                <button
                  onClick={() => acknowledgeEvent(ev.id)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-medium cursor-pointer"
                >
                  Acknowledge
                </button>
              )}
              <button
                onClick={() => {
                  markEventRead(ev.id);
                  setDetailEvent(ev);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:border-zinc-700 text-xs text-slate-800 dark:text-zinc-200 flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                Inspect
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Alert Detail Modal */}
      <Modal
        open={Boolean(detailEvent)}
        onClose={() => setDetailEvent(null)}
        title={detailEvent ? `${detailEvent.id} — ${detailEvent.title}` : ''}
        subtitle={
          detailEvent
            ? `${detailEvent.cameraName} · ${detailEvent.location} · ${detailEvent.timestamp}`
            : ''
        }
        maxWidthClass="max-w-2xl"
      >
        {detailEvent && (
          <div className="space-y-4">
            <div className="aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800">
              <CameraFeedCanvas
                cameraId={detailEvent.cameraId}
                cameraName={detailEvent.cameraName}
                sceneType={detailEvent.sceneType}
                status={detailEvent.type === 'offline' ? 'offline' : 'online'}
                playbackTimeOverride={detailEvent.timestamp}
                isPlaying={false}
              />
            </div>
            <p className="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed">{detailEvent.description}</p>
            <div className="flex justify-end gap-2">
              {!detailEvent.acknowledged && (
                <button
                  onClick={() => {
                    acknowledgeEvent(detailEvent.id);
                    setDetailEvent({ ...detailEvent, acknowledged: true, read: true });
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#070B14] text-xs font-semibold cursor-pointer"
                >
                  Acknowledge Alert
                </button>
              )}
              <button
                onClick={() => setDetailEvent(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 text-xs text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
