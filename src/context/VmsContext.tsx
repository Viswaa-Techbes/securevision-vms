import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  INITIAL_BACKUP_JOBS,
  INITIAL_CAMERAS,
  INITIAL_EVENTS,
  INITIAL_RULES,
  INITIAL_STORAGE_POOLS,
  INITIAL_USERS,
  ORGANIZATIONS,
} from '../data/mockData';
import type {
  AutomationRule,
  BackupJob,
  Camera,
  Organization,
  PortalRole,
  SecurityEvent,
  StorageArchitecture,
  StoragePool,
  StreamQuality,
  SubscriptionTier,
  ThemeMode,
  ToastMessage,
  UserRecord,
  UserRole,
} from '../types/vms';

interface SettingsState {
  orgDisplayName: string;
  timezone: string;
  emailAlerts: boolean;
  pushAlerts: boolean;
  criticalSms: boolean;
  defaultLayout: '1' | '4' | '9' | '16';
  showBoundingBoxes: boolean;
  hardwareAcceleration: boolean;
  defaultRetentionDays: number;
  autoArchiveCloud: boolean;
  ssoEnforced: boolean;
  sessionTimeoutMin: number;
  auditLogRetentionDays: number;
}

interface VmsContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;

  isAuthenticated: boolean;
  portalRole: PortalRole;
  switchPortalRole: (role: PortalRole, targetOrgId?: string) => void;
  demoUserEmail: string;
  demoUserName: string;
  loginDemo: (email: string, password: string) => { ok: boolean; error?: string };
  loginAsPortal: (role: PortalRole) => void;
  logoutDemo: () => void;

  organizations: Organization[];
  activeOrg: Organization;
  setActiveOrgId: (id: string) => void;
  addOrganization: (org: {
    name: string;
    industry: string;
    region: string;
    sites: number;
    plan: SubscriptionTier;
    allocatedStorageTB: number;
    contactName: string;
    contactEmail: string;
  }) => void;
  updateOrganizationStorage: (orgId: string, allocatedStorageTB: number, plan?: SubscriptionTier) => void;

  allCameras: Camera[];
  cameras: Camera[];
  addCamera: (
    cam: Omit<Camera, 'id' | 'orgId' | 'uptimePercent' | 'lastMotion'>,
    targetOrgId?: string
  ) => void;
  updateCameraQuality: (id: string, quality: StreamQuality) => void;
  toggleCameraRecording: (id: string) => void;

  events: SecurityEvent[];
  unreadCount: number;
  markEventRead: (id: string) => void;
  markAllEventsRead: () => void;
  acknowledgeEvent: (id: string) => void;

  rules: AutomationRule[];
  addRule: (rule: Omit<AutomationRule, 'id' | 'orgId' | 'triggerCount' | 'lastTriggered'>) => void;
  updateRule: (id: string, patch: Partial<AutomationRule>) => void;
  deleteRule: (id: string) => void;

  storagePools: StoragePool[];
  backupJobs: BackupJob[];
  updateStoragePool: (id: string, patch: Partial<StoragePool>) => void;
  triggerBackup: (poolId: string, architecture?: StorageArchitecture) => void;

  users: UserRecord[];
  addUser: (user: Omit<UserRecord, 'id' | 'lastActive' | 'activityHistory'>) => void;
  updateUser: (id: string, patch: Partial<UserRecord>) => void;
  updateUserRole: (id: string, role: UserRole) => void;

  settings: SettingsState;
  updateSettings: (patch: Partial<SettingsState>) => void;

  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;

  globalSearch: string;
  setGlobalSearch: (q: string) => void;
}

const VmsContext = createContext<VmsContextValue | null>(null);

export const VmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('sv_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('sv_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  };

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('sv_demo_auth') === 'true';
  });
  const [portalRole, setPortalRole] = useState<PortalRole>(() => {
    const saved = localStorage.getItem('sv_portal_role');
    return saved === 'customer' ? 'customer' : 'installer_admin';
  });
  const [demoUserEmail, setDemoUserEmail] = useState<string>(() => {
    return localStorage.getItem('sv_demo_email') || 'admin@securevision.demo';
  });

  const [organizations, setOrganizations] = useState<Organization[]>(ORGANIZATIONS);
  const [activeOrgId, setActiveOrgId] = useState<string>(ORGANIZATIONS[0].id);

  const [allCameras, setAllCameras] = useState<Camera[]>(INITIAL_CAMERAS);
  const [events, setEvents] = useState<SecurityEvent[]>(INITIAL_EVENTS);
  const [rules, setRules] = useState<AutomationRule[]>(INITIAL_RULES);
  const [storagePools, setStoragePools] = useState<StoragePool[]>(INITIAL_STORAGE_POOLS);
  const [backupJobs, setBackupJobs] = useState<BackupJob[]>(INITIAL_BACKUP_JOBS);
  const [users, setUsers] = useState<UserRecord[]>(INITIAL_USERS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [globalSearch, setGlobalSearch] = useState<string>('');

  const [settings, setSettings] = useState<SettingsState>({
    orgDisplayName: 'Apex Global Logistics HQ',
    timezone: 'America/New_York (EST)',
    emailAlerts: true,
    pushAlerts: true,
    criticalSms: true,
    defaultLayout: '4',
    showBoundingBoxes: true,
    hardwareAcceleration: true,
    defaultRetentionDays: 90,
    autoArchiveCloud: true,
    ssoEnforced: true,
    sessionTimeoutMin: 30,
    auditLogRetentionDays: 365,
  });

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const loginAsPortal = (role: PortalRole) => {
    const email =
      role === 'installer_admin' ? 'admin@securevision.demo' : 'client@apexlogistics.demo';
    setIsAuthenticated(true);
    setPortalRole(role);
    setDemoUserEmail(email);
    if (role === 'customer') {
      setActiveOrgId('org-apex');
    }
    localStorage.setItem('sv_demo_auth', 'true');
    localStorage.setItem('sv_portal_role', role);
    localStorage.setItem('sv_demo_email', email);
    pushToast({
      title:
        role === 'installer_admin'
          ? 'Installer / Super Admin Portal'
          : 'Customer / End-User Portal',
      description:
        role === 'installer_admin'
          ? 'Signed in as Elena Rostova (Managed Security Provider).'
          : 'Signed in as Marcus Vance (Apex Global Logistics HQ).',
      variant: 'success',
    });
  };

  const loginDemo = (email: string, password: string) => {
    const clean = email.trim().toLowerCase();
    if (password !== 'Demo@123') {
      return {
        ok: false,
        error: 'Invalid demo password. Use Demo@123 for both demo portals.',
      };
    }
    if (clean === 'admin@securevision.demo') {
      loginAsPortal('installer_admin');
      return { ok: true };
    }
    if (clean === 'client@apexlogistics.demo') {
      loginAsPortal('customer');
      return { ok: true };
    }
    return {
      ok: false,
      error:
        'Use admin@securevision.demo (Installer Admin) or client@apexlogistics.demo (Customer).',
    };
  };

  const switchPortalRole = (role: PortalRole, targetOrgId?: string) => {
    setPortalRole(role);
    const email =
      role === 'installer_admin' ? 'admin@securevision.demo' : 'client@apexlogistics.demo';
    setDemoUserEmail(email);
    localStorage.setItem('sv_portal_role', role);
    localStorage.setItem('sv_demo_email', email);
    if (targetOrgId) {
      setActiveOrgId(targetOrgId);
    }
    const targetOrg =
      organizations.find((o) => o.id === (targetOrgId || activeOrgId)) || organizations[0];
    pushToast({
      title:
        role === 'installer_admin'
          ? 'Switched to Installer Admin View'
          : `Previewing Client Portal: ${targetOrg.name}`,
      description:
        role === 'installer_admin'
          ? 'Full multi-tenant provisioning & infrastructure controls restored.'
          : 'Navigation locked to customer daily security operations.',
      variant: 'info',
    });
  };

  const logoutDemo = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('sv_demo_auth');
  };

  const activeOrg = organizations.find((o) => o.id === activeOrgId) || organizations[0];
  const cameras = allCameras.filter((c) => c.orgId === activeOrg.id);

  const demoUserName =
    portalRole === 'installer_admin' ? 'Elena Rostova' : activeOrg.contactName || 'Marcus Vance';

  const addOrganization = (org: {
    name: string;
    industry: string;
    region: string;
    sites: number;
    plan: SubscriptionTier;
    allocatedStorageTB: number;
    contactName: string;
    contactEmail: string;
  }) => {
    const newOrg: Organization = {
      id: `org-${Date.now().toString().slice(-4)}`,
      ...org,
      usedStorageTB: 0.4,
      licenseExpiry: '2028-12-05',
      status: 'Active',
    };
    setOrganizations((prev) => [newOrg, ...prev]);
    pushToast({
      title: 'Client Organization Provisioned',
      description: `${newOrg.name} (${newOrg.plan}) added to managed portfolio.`,
      variant: 'success',
    });
  };

  const updateOrganizationStorage = (
    orgId: string,
    allocatedStorageTB: number,
    plan?: SubscriptionTier
  ) => {
    setOrganizations((prev) =>
      prev.map((o) =>
        o.id === orgId
          ? { ...o, allocatedStorageTB, ...(plan ? { plan } : {}) }
          : o
      )
    );
    pushToast({
      title: 'Client Quota Updated',
      description: `Allocated storage set to ${allocatedStorageTB} TB.`,
      variant: 'success',
    });
  };

  const addCamera = (
    cam: Omit<Camera, 'id' | 'orgId' | 'uptimePercent' | 'lastMotion'>,
    targetOrgId?: string
  ) => {
    const nextNum = 101 + allCameras.length;
    const newCam: Camera = {
      ...cam,
      id: `CAM-0${nextNum}`,
      orgId: targetOrgId || activeOrg.id,
      uptimePercent: 100.0,
      lastMotion: 'Just registered',
    };
    setAllCameras((prev) => [newCam, ...prev]);
    pushToast({
      title: `Camera ${newCam.id} Provisioned (Demo)`,
      description: `${newCam.name} assigned to ${
        organizations.find((o) => o.id === newCam.orgId)?.name || activeOrg.name
      }.`,
      variant: 'success',
    });
  };

  const updateCameraQuality = (id: string, quality: StreamQuality) => {
    setAllCameras((prev) =>
      prev.map((c) => (c.id === id ? { ...c, streamQuality: quality } : c))
    );
    pushToast({
      title: 'Stream Profile Updated',
      description: `${id} switched to ${quality} (simulated).`,
      variant: 'info',
    });
  };

  const toggleCameraRecording = (id: string) => {
    setAllCameras((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextRec = c.recordingStatus === 'recording' ? 'idle' : 'recording';
        return { ...c, recordingStatus: nextRec };
      })
    );
  };

  const unreadCount = events.filter((e) => !e.read).length;

  const markEventRead = (id: string) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, read: true } : e)));
  };

  const markAllEventsRead = () => {
    setEvents((prev) => prev.map((e) => ({ ...e, read: true })));
    pushToast({
      title: 'All Alerts Marked Read',
      variant: 'info',
    });
  };

  const acknowledgeEvent = (id: string) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, acknowledged: true, read: true } : e))
    );
    pushToast({
      title: `Event ${id} Acknowledged`,
      description: 'Logged to SOC audit trail (demo).',
      variant: 'success',
    });
  };

  const addRule = (
    rule: Omit<AutomationRule, 'id' | 'orgId' | 'triggerCount' | 'lastTriggered'>
  ) => {
    const newRule: AutomationRule = {
      ...rule,
      id: `RULE-0${rules.length + 1}`,
      orgId: activeOrg.id,
      triggerCount: 0,
      lastTriggered: 'Never',
    };
    setRules((prev) => [newRule, ...prev]);
    pushToast({
      title: 'Automation Rule Created',
      description: `${newRule.name} is now active in demo state.`,
      variant: 'success',
    });
  };

  const updateRule = (id: string, patch: Partial<AutomationRule>) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const deleteRule = (id: string) => {
    setRules((prev) => prev.filter((r) => r.id !== id));
    pushToast({
      title: 'Rule Deleted',
      description: `${id} removed from automation policies.`,
      variant: 'warning',
    });
  };

  const updateStoragePool = (id: string, patch: Partial<StoragePool>) => {
    setStoragePools((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    pushToast({
      title: 'Storage Policy Updated',
      description: 'Simulated retention & storage configuration saved.',
      variant: 'success',
    });
  };

  const triggerBackup = (poolId: string) => {
    const pool = storagePools.find((p) => p.id === poolId);
    if (!pool) return;
    const job: BackupJob = {
      id: `BK-${8822 + backupJobs.length}`,
      poolName: pool.name,
      timestamp: '2026-12-05 19:57:19',
      sizeGB: Number((Math.random() * 140 + 80).toFixed(1)),
      duration: '04m 12s',
      status: 'Completed',
    };
    setBackupJobs((prev) => [job, ...prev]);
    pushToast({
      title: `Simulated Backup Completed`,
      description: `${job.id} (${job.sizeGB} GB) archived for ${pool.name}.`,
      variant: 'success',
    });
  };

  const addUser = (user: Omit<UserRecord, 'id' | 'lastActive' | 'activityHistory'>) => {
    const newUser: UserRecord = {
      ...user,
      id: `USR-0${users.length + 1}`,
      lastActive: 'Invited (Demo)',
      activityHistory: [
        { action: 'Account provisioned (Demo)', timestamp: 'Just now', ip: '10.24.4.12' },
      ],
    };
    setUsers((prev) => [newUser, ...prev]);
    pushToast({
      title: 'User Added',
      description: `${newUser.name} assigned role ${newUser.role}.`,
      variant: 'success',
    });
  };

  const updateUser = (id: string, patch: Partial<UserRecord>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...patch } : u)));
  };

  const updateUserRole = (id: string, role: UserRole) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
    pushToast({
      title: 'Role Updated',
      description: `User permissions updated to ${role}.`,
      variant: 'info',
    });
  };

  const updateSettings = (patch: Partial<SettingsState>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  return (
    <VmsContext.Provider
      value={{
        theme,
        toggleTheme,
        isAuthenticated,
        portalRole,
        switchPortalRole,
        demoUserEmail,
        demoUserName,
        loginDemo,
        loginAsPortal,
        logoutDemo,
        organizations,
        activeOrg,
        setActiveOrgId,
        addOrganization,
        updateOrganizationStorage,
        allCameras,
        cameras,
        addCamera,
        updateCameraQuality,
        toggleCameraRecording,
        events,
        unreadCount,
        markEventRead,
        markAllEventsRead,
        acknowledgeEvent,
        rules,
        addRule,
        updateRule,
        deleteRule,
        storagePools,
        backupJobs,
        updateStoragePool,
        triggerBackup,
        users,
        addUser,
        updateUser,
        updateUserRole,
        settings,
        updateSettings,
        toasts,
        pushToast,
        dismissToast,
        globalSearch,
        setGlobalSearch,
      }}
    >
      {children}
    </VmsContext.Provider>
  );
};

export function useVms() {
  const ctx = useContext(VmsContext);
  if (!ctx) throw new Error('useVms must be used within VmsProvider');
  return ctx;
}
