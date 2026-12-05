import React, { useState } from 'react';
import {
  Users,
  Car,
  Activity,
  ShieldAlert,
  BrainCircuit,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { AI_DETECTION_TRENDS } from '../data/mockData';
import { useVms } from '../context/VmsContext';
import { CameraFeedCanvas } from '../components/CameraFeedCanvas';
import type { SecurityEvent } from '../types/vms';

const PIE_DATA = [
  { name: 'Motion Events', value: 4500, color: '#38BDF8' },
  { name: 'Person Detections', value: 2607, color: '#818CF8' },
  { name: 'Vehicle Detections', value: 1245, color: '#34D399' },
  { name: 'Restricted Zone', value: 59, color: '#F43F5E' },
];

export const AnalyticsPage: React.FC = () => {
  const { events } = useVms();
  const [selectedEvent, setSelectedEvent] = useState<SecurityEvent>(events[1] || events[0]);

  const statCards = [
    { label: 'Person Detections (7d)', value: '2,607', delta: '+8.4%', icon: Users, color: 'text-indigo-400' },
    { label: 'Vehicle Detections (7d)', value: '1,245', delta: '+4.1%', icon: Car, color: 'text-emerald-400' },
    { label: 'Motion Triggers (7d)', value: '4,500', delta: '-2.3%', icon: Activity, color: 'text-blue-600 dark:text-blue-400' },
    { label: 'Restricted Area Activity', value: '59', delta: '+12%', icon: ShieldAlert, color: 'text-rose-400' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            AI Video Analytics
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Simulated computer vision telemetry, detection trends, and zone activity breakdown
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/25 text-xs text-blue-700 dark:text-blue-300">
          <BrainCircuit className="w-3.5 h-3.5" />
          Demo AI Telemetry (Mock Data)
        </span>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="text-xs text-slate-500 dark:text-zinc-400">{card.label}</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1.5 tabular-nums">{card.value}</p>
                <p className="text-[11px] font-mono text-slate-500 dark:text-zinc-400 mt-1">{card.delta} vs prior 7d</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800">
                <Icon className={`w-5 h-5 ${card.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm p-5">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">7-Day Detection Activity Trends</h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mb-4">
            Person, vehicle, and motion detections across all sites
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={AI_DETECTION_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="person" name="Person" fill="#818CF8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="vehicle" name="Vehicle" fill="#34D399" radius={[4, 4, 0, 0]} />
                <Bar dataKey="motion" name="Motion" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm p-5 flex flex-col">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">Event Distribution</h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mb-2">Share of simulated AI classifications</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PIE_DATA}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={74}
                  paddingAngle={3}
                >
                  {PIE_DATA.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {PIE_DATA.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-700 dark:text-zinc-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  {d.name}
                </span>
                <span className="font-mono text-slate-500 dark:text-zinc-400">{d.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detection History + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm p-5">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Recent Detection History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-zinc-800 text-[10px] font-mono uppercase text-slate-500">
                  <th className="pb-2.5">Event</th>
                  <th className="pb-2.5">Camera</th>
                  <th className="pb-2.5">Type</th>
                  <th className="pb-2.5">Confidence</th>
                  <th className="pb-2.5">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-zinc-800">
                {events.map((ev) => (
                  <tr
                    key={ev.id}
                    onClick={() => setSelectedEvent(ev)}
                    className={`cursor-pointer transition-colors ${
                      selectedEvent?.id === ev.id ? 'bg-blue-50 dark:bg-blue-500/10' : 'hover:bg-slate-100 dark:hover:bg-zinc-800/40'
                    }`}
                  >
                    <td className="py-3 pr-3 font-medium text-slate-800 dark:text-zinc-200">{ev.title}</td>
                    <td className="py-3 pr-3 text-slate-500 dark:text-zinc-400">{ev.cameraName}</td>
                    <td className="py-3 pr-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 font-mono text-[10px] uppercase text-slate-700 dark:text-zinc-300">
                        {ev.type}
                      </span>
                    </td>
                    <td className="py-3 pr-3 font-mono text-blue-600 dark:text-blue-400">
                      {ev.confidence ? `${ev.confidence}%` : '—'}
                    </td>
                    <td className="py-3 font-mono text-slate-500">{ev.relativeTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Event Detail Panel */}
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Event Detail Panel</h2>
          {selectedEvent && (
            <>
              <div className="aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800">
                <CameraFeedCanvas
                  cameraId={selectedEvent.cameraId}
                  cameraName={selectedEvent.cameraName}
                  sceneType={selectedEvent.sceneType}
                  playbackTimeOverride={selectedEvent.timestamp}
                  isPlaying={false}
                  highlightBox={
                    selectedEvent.badgeLabel
                      ? { x: 38, y: 28, w: 22, h: 46, label: selectedEvent.badgeLabel }
                      : undefined
                  }
                />
              </div>
              <div className="space-y-2 text-xs">
                <p className="font-semibold text-slate-900 dark:text-zinc-100">{selectedEvent.title}</p>
                <p className="text-slate-500 dark:text-zinc-400 leading-relaxed">{selectedEvent.description}</p>
                <div className="pt-2 border-t border-slate-200 dark:border-zinc-800 space-y-1 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                  <div>Camera: {selectedEvent.cameraId}</div>
                  <div>Location: {selectedEvent.location}</div>
                  <div>Timestamp: {selectedEvent.timestamp}</div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
