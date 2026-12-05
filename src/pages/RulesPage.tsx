import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Workflow } from 'lucide-react';
import { useVms } from '../context/VmsContext';
import { Modal } from '../components/Modal';
import type { AlertSeverity, AlertType, AutomationRule } from '../types/vms';

export const RulesPage: React.FC = () => {
  const { rules, cameras, addRule, updateRule, deleteRule, pushToast } = useVms();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<AutomationRule | null>(null);

  const [name, setName] = useState('');
  const [cameraId, setCameraId] = useState(cameras[0]?.id || 'CAM-0101');
  const [eventType, setEventType] = useState<AlertType>('person');
  const [schedule, setSchedule] = useState('24/7 Continuous');
  const [severity, setSeverity] = useState<AlertSeverity>('high');
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyPush, setNotifyPush] = useState(true);

  const openCreate = () => {
    setEditingRule(null);
    setName('');
    setCameraId(cameras[0]?.id || 'CAM-0101');
    setEventType('person');
    setSchedule('24/7 Continuous');
    setSeverity('high');
    setNotifyEmail(true);
    setNotifyPush(true);
    setModalOpen(true);
  };

  const openEdit = (rule: AutomationRule) => {
    setEditingRule(rule);
    setName(rule.name);
    setCameraId(rule.cameraId);
    setEventType(rule.eventType);
    setSchedule(rule.schedule);
    setSeverity(rule.severity);
    setNotifyEmail(rule.notifyEmail);
    setNotifyPush(rule.notifyPush);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cam = cameras.find((c) => c.id === cameraId);
    const camName = cam?.name || cameraId;

    if (editingRule) {
      updateRule(editingRule.id, {
        name,
        cameraId,
        cameraName: camName,
        eventType,
        schedule,
        severity,
        notifyEmail,
        notifyPush,
      });
      pushToast({
        title: `Rule ${editingRule.id} Updated`,
        description: `${name} saved to local demo state.`,
        variant: 'success',
      });
    } else {
      addRule({
        name,
        cameraId,
        cameraName: camName,
        eventType,
        schedule,
        severity,
        enabled: true,
        notifyEmail,
        notifyPush,
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Rules &amp; Automations
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Configure event-driven triggers, schedules, and SOC alert routing (frontend state)
          </p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Create Rule
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-blue-600 dark:text-blue-400 shrink-0">
                  <Workflow className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-500">{rule.id}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-[10px] font-mono uppercase text-slate-700 dark:text-zinc-300">
                      {rule.severity}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mt-1">{rule.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">{rule.cameraName}</p>
                </div>
              </div>

              {/* Enable/Disable Toggle */}
              <button
                type="button"
                onClick={() => updateRule(rule.id, { enabled: !rule.enabled })}
                className={`w-10 h-5.5 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                  rule.enabled ? 'bg-sky-500' : 'bg-slate-700'
                }`}
                aria-label={`Toggle ${rule.name}`}
              >
                <div
                  className={`w-4.5 h-4.5 rounded-full bg-white transition-transform ${
                    rule.enabled ? 'translate-x-4.5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-[11px]">
              <div>
                <p className="text-slate-500">Event Type</p>
                <p className="font-mono text-slate-800 dark:text-zinc-200 capitalize mt-0.5">{rule.eventType}</p>
              </div>
              <div>
                <p className="text-slate-500">Schedule</p>
                <p className="text-slate-800 dark:text-zinc-200 mt-0.5 truncate">{rule.schedule}</p>
              </div>
              <div>
                <p className="text-slate-500">Triggered</p>
                <p className="font-mono text-slate-800 dark:text-zinc-200 mt-0.5">
                  {rule.triggerCount}x ({rule.lastTriggered})
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-zinc-400">
                {rule.notifyEmail && (
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800/80">Email</span>
                )}
                {rule.notifyPush && (
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800/80">SOC Push</span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openEdit(rule)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs text-slate-700 dark:text-zinc-300 flex items-center gap-1 cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  Edit
                </button>
                <button
                  onClick={() => deleteRule(rule.id)}
                  className="px-2.5 py-1.5 rounded-lg border border-rose-500/30 hover:bg-rose-500/15 text-xs text-rose-300 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Rule Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingRule ? `Edit Rule ${editingRule.id}` : 'Create Automation Rule'}
        subtitle="Changes apply immediately to frontend demo state"
      >
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Rule Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Perimeter Intrusion After Hours"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Target Camera</label>
              <select
                value={cameraId}
                onChange={(e) => setCameraId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              >
                {cameras.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.id} · {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Event Type</label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value as AlertType)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              >
                <option value="person">Person Detection</option>
                <option value="vehicle">Vehicle Detection</option>
                <option value="motion">Motion Trigger</option>
                <option value="restricted">Restricted Area Entry</option>
                <option value="offline">Camera Offline</option>
                <option value="access_control">Access Control Mismatch</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Schedule</label>
              <select
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              >
                <option value="24/7 Continuous">24/7 Continuous</option>
                <option value="Daily · 19:00 – 06:00">Daily · 19:00 – 06:00</option>
                <option value="Weekdays · 22:00 – 05:00">Weekdays · 22:00 – 05:00</option>
                <option value="Weekends Only">Weekends Only</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Alert Severity</label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value as AlertSeverity)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              >
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-slate-700 dark:text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.checked)}
                className="accent-sky-500"
              />
              Email Alert
            </label>
            <label className="inline-flex items-center gap-2 text-slate-700 dark:text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyPush}
                onChange={(e) => setNotifyPush(e.target.checked)}
                className="accent-sky-500"
              />
              SOC Console Push
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
            >
              {editingRule ? 'Save Changes' : 'Create Rule'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
