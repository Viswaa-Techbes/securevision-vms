import React, { useState } from 'react';
import { Plus, Pencil, Shield, History } from 'lucide-react';
import { useVms } from '../context/VmsContext';
import { Modal } from '../components/Modal';
import type { UserRecord, UserRole } from '../types/vms';

const ROLES: UserRole[] = [
  'Super Admin',
  'Organization Admin',
  'Security Manager',
  'Security Operator',
  'Viewer',
  'Technician',
];

export const UsersPage: React.FC = () => {
  const { users, addUser, updateUser, updateUserRole, pushToast, portalRole, activeOrg } = useVms();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserRecord | null>(null);
  const [historyUser, setHistoryUser] = useState<UserRecord | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('Security Operator');
  const [department, setDepartment] = useState('SOC Monitoring Desk');
  const [cameraAccess, setCameraAccess] = useState<UserRecord['cameraAccess']>('Zone Restricted');
  const [mfaEnabled, setMfaEnabled] = useState(true);

  const openAdd = () => {
    setEditingUser(null);
    setName('');
    setEmail('');
    setRole('Security Operator');
    setDepartment('SOC Monitoring Desk');
    setCameraAccess('Zone Restricted');
    setMfaEnabled(true);
    setModalOpen(true);
  };

  const openEdit = (u: UserRecord) => {
    setEditingUser(u);
    setName(u.name);
    setEmail(u.email);
    setRole(u.role);
    setDepartment(u.department);
    setCameraAccess(u.cameraAccess);
    setMfaEnabled(u.mfaEnabled);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      updateUser(editingUser.id, {
        name,
        email,
        role,
        department,
        cameraAccess,
        mfaEnabled,
      });
      pushToast({
        title: 'User Updated',
        description: `${name} (${role}) saved in demo directory.`,
        variant: 'success',
      });
    } else {
      addUser({
        name,
        email,
        role,
        status: 'active',
        department,
        cameraAccess,
        mfaEnabled,
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {portalRole === 'customer' ? 'My Staff & Access' : 'Global User Roles & RBAC'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            {portalRole === 'customer'
              ? `Manage managers, security guards, and family camera permissions for ${activeOrg.name}`
              : 'Role-based access control, camera permissions, and simulated operator audit logs'}
          </p>
        </div>
        <button
          onClick={openAdd}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          {portalRole === 'customer' ? 'Add Staff / Member' : 'Add User'}
        </button>
      </div>

      {/* Users Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/60 text-[10px] font-mono uppercase text-slate-500 dark:text-zinc-400">
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Camera Access</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Last Active</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-zinc-800">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-100 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-slate-900 dark:text-zinc-100">{u.name}</div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-zinc-400">{u.email}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <select
                      value={u.role}
                      onChange={(e) => updateUserRole(u.id, e.target.value as UserRole)}
                      aria-label={`Role for ${u.name}`}
                      className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-blue-700 dark:text-blue-300 cursor-pointer"
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 text-slate-700 dark:text-zinc-300">
                      <Shield className="w-3 h-3 text-slate-500" />
                      {u.cameraAccess}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      onClick={() =>
                        updateUser(u.id, {
                          status: u.status === 'active' ? 'inactive' : 'active',
                        })
                      }
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase border cursor-pointer ${
                        u.status === 'active'
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : 'bg-slate-700/40 text-slate-500 dark:text-zinc-400 border-slate-600/40'
                      }`}
                    >
                      {u.status}
                    </button>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-slate-500 dark:text-zinc-400">{u.lastActive}</td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => setHistoryUser(u)}
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 cursor-pointer"
                        title="Activity History"
                      >
                        <History className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => openEdit(u)}
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 cursor-pointer"
                        title="Edit User"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit User Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingUser ? `Edit ${editingUser.name}` : 'Add Demo User'}
        subtitle="Simulated directory & RBAC provisioning"
      >
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Camera Access</label>
              <select
                value={cameraAccess}
                onChange={(e) =>
                  setCameraAccess(e.target.value as UserRecord['cameraAccess'])
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
              >
                <option value="All Cameras">All Cameras</option>
                <option value="Zone Restricted">Zone Restricted</option>
                <option value="Read-Only Public">Read-Only Public</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-700 dark:text-zinc-300 font-medium mb-1">Department</label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-100"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-slate-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={mfaEnabled}
              onChange={(e) => setMfaEnabled(e.target.checked)}
              className="accent-sky-500"
            />
            Enforce Hardware / App MFA
          </label>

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
              {editingUser ? 'Save Changes' : 'Add User'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Activity History Modal */}
      <Modal
        open={Boolean(historyUser)}
        onClose={() => setHistoryUser(null)}
        title={`Activity Audit — ${historyUser?.name || ''}`}
        subtitle={`${historyUser?.role || ''} · ${historyUser?.email || ''}`}
      >
        {historyUser && (
          <div className="space-y-2.5 text-xs">
            {historyUser.activityHistory.map((item, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 flex items-center justify-between"
              >
                <div>
                  <p className="font-medium text-slate-800 dark:text-zinc-200">{item.action}</p>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">IP: {item.ip}</p>
                </div>
                <span className="font-mono text-slate-500 dark:text-zinc-400">{item.timestamp}</span>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
};
