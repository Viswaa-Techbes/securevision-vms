import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Video,
  Search,
  History,
  BrainCircuit,
  Bell,
  Workflow,
  Cctv,
  HardDrive,
  BarChart3,
  Users,
  Settings,
  Radio,
  PanelLeftClose,
  PanelLeftOpen,
  Building2,
  ChevronDown,
  HelpCircle,
  LogOut,
  Shield,
  Menu,
  X,
  CheckCheck,
  Sun,
  Moon,
  Briefcase,
  Lock,
  Wrench,
} from 'lucide-react';
import { useVms } from '../context/VmsContext';
import { Modal } from './Modal';

const ADMIN_NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/clients', label: 'Client Organizations', icon: Briefcase },
  { to: '/live', label: 'Live Monitoring', icon: Video },
  { to: '/smart-search', label: 'Smart Video Search', icon: Search },
  { to: '/playback', label: 'Recordings & Playback', icon: History },
  { to: '/analytics', label: 'AI Analytics', icon: BrainCircuit },
  { to: '/alerts', label: 'Alerts & Events', icon: Bell, badge: true },
  { to: '/rules', label: 'Rules & Automations', icon: Workflow },
  { to: '/cameras', label: 'Camera Provisioning', icon: Cctv },
  { to: '/storage', label: 'Storage Pools', icon: HardDrive },
  { to: '/bi', label: 'Business Intelligence', icon: BarChart3 },
  { to: '/users', label: 'Global User Roles', icon: Users },
  { to: '/local-audio', label: 'Local Viewing & Audio', icon: Radio },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const CUSTOMER_NAV_ITEMS = [
  { to: '/', label: 'My Security Overview', icon: LayoutDashboard, end: true },
  { to: '/live', label: 'Live Camera Matrix', icon: Video },
  { to: '/smart-search', label: 'Smart Video Search', icon: Search },
  { to: '/playback', label: 'Recordings & Playback', icon: History },
  { to: '/alerts', label: 'AI Analytics & Alerts', icon: Bell, badge: true },
  { to: '/local-audio', label: 'Two-Way Audio & Intercom', icon: Radio },
  { to: '/users', label: 'My Staff & Access', icon: Users },
  { to: '/settings', label: 'Account & Preferences', icon: Settings },
];

export const AppLayout: React.FC = () => {
  const {
    theme,
    toggleTheme,
    portalRole,
    switchPortalRole,
    organizations,
    activeOrg,
    setActiveOrgId,
    unreadCount,
    events,
    markEventRead,
    markAllEventsRead,
    cameras,
    globalSearch,
    setGlobalSearch,
    demoUserEmail,
    demoUserName,
    logoutDemo,
  } = useVms();

  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [orgMenuOpen, setOrgMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const navItems = portalRole === 'installer_admin' ? ADMIN_NAV_ITEMS : CUSTOMER_NAV_ITEMS;

  const searchMatches =
    globalSearch.trim().length > 1
      ? cameras
          .filter(
            (c) =>
              c.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
              c.id.toLowerCase().includes(globalSearch.toLowerCase()) ||
              c.location.toLowerCase().includes(globalSearch.toLowerCase())
          )
          .slice(0, 5)
      : [];

  const initials = demoUserName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#09090B] text-slate-900 dark:text-zinc-100 flex transition-colors">
      {/* Mobile Sidebar Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Left Collapsible Navigation Rail (Always Deep Slate / Obsidian for crisp SaaS contrast) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen flex flex-col border-r border-slate-800 dark:border-zinc-800 bg-[#0F172A] dark:bg-[#09090B] text-slate-100 transition-all duration-200 ${
          collapsed ? 'lg:w-[74px]' : 'lg:w-64'
        } ${mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800 dark:border-zinc-800 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center shrink-0 shadow-md shadow-blue-600/25">
              <Shield className="w-4 h-4 text-white" />
            </div>
            {!collapsed && (
              <div className="truncate">
                <p className="text-sm font-bold tracking-tight text-white leading-none">
                  SecureVision
                </p>
                <p className="text-[10px] font-mono text-emerald-400 mt-1">
                  {portalRole === 'installer_admin' ? 'INSTALLER ADMIN' : 'CLIENT PORTAL'}
                </p>
              </div>
            )}
          </div>
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label="Toggle sidebar"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                {!collapsed && item.badge && unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-mono font-semibold">
                    {unreadCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Demo Mode Footer */}
        <div className="p-3 border-t border-slate-800 dark:border-zinc-800 shrink-0">
          {!collapsed ? (
            <div className="p-2.5 rounded-xl bg-slate-900/90 dark:bg-zinc-900 border border-slate-800 dark:border-zinc-800 text-[11px]">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {portalRole === 'installer_admin' ? 'MSP NOC Demo' : 'Client Site Demo'}
              </div>
              <p className="text-slate-400 mt-1 leading-snug">
                Simulated feeds &amp; local state.
              </p>
            </div>
          ) : (
            <div
              className="w-full flex justify-center py-1"
              title="Frontend Demo Mode — Simulated feeds"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 h-16 px-3 sm:px-4 lg:px-6 border-b border-slate-200 dark:border-zinc-800 bg-white/90 dark:bg-[#121215]/90 backdrop-blur-md flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer shrink-0"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Organization Selector (Interactive in Admin, Locked in Customer) */}
            <div className="relative min-w-0">
              {portalRole === 'installer_admin' ? (
                <button
                  onClick={() => {
                    setOrgMenuOpen((o) => !o);
                    setNotifOpen(false);
                    setProfileOpen(false);
                  }}
                  className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-xs font-medium text-slate-800 dark:text-zinc-200 transition-colors cursor-pointer max-w-full"
                >
                  <Building2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span className="truncate max-w-[105px] sm:max-w-[180px]">
                    {activeOrg.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>
              ) : (
                <div
                  className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-xs font-medium text-emerald-800 dark:text-emerald-300 max-w-full"
                  title="Locked to your installed site"
                >
                  <Lock className="w-3 h-3 shrink-0" />
                  <span className="truncate max-w-[105px] sm:max-w-[180px]">
                    {activeOrg.name}
                  </span>
                </div>
              )}

              {orgMenuOpen && portalRole === 'installer_admin' && (
                <div className="absolute left-0 mt-2 w-72 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-2xl p-1.5 z-50">
                  <p className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                    Client Organizations ({organizations.length})
                  </p>
                  {organizations.map((org) => (
                    <button
                      key={org.id}
                      onClick={() => {
                        setActiveOrgId(org.id);
                        setOrgMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                        org.id === activeOrg.id
                          ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300'
                          : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <div className="font-medium">{org.name}</div>
                      <div className="text-[10px] text-slate-500 dark:text-zinc-400 mt-0.5">
                        {org.region} · {org.sites} Sites · {org.plan}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Global Search */}
            <div className="relative hidden xl:block w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search cameras, IDs..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 placeholder-slate-400 focus:outline-none focus:border-blue-600"
              />
              {searchMatches.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-2xl p-1.5 z-50">
                  {searchMatches.map((cam) => (
                    <button
                      key={cam.id}
                      onClick={() => {
                        setGlobalSearch('');
                        navigate('/live');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-900 dark:text-zinc-100 truncate">
                          {cam.name}
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-zinc-400 truncate">
                          {cam.location}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 shrink-0">
                        {cam.id}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Controls: Portal View Switcher, Theme Toggle, Notifications, Help, Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Portal View Switcher Pill */}
            <div
              className="hidden md:flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
              title="Switch between Installer Admin & Customer Portal for live demos"
            >
              <button
                onClick={() => {
                  switchPortalRole('installer_admin');
                  navigate('/');
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                  portalRole === 'installer_admin'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
                }`}
              >
                <Wrench className="w-3 h-3" />
                Admin View
              </button>
              <button
                onClick={() => {
                  switchPortalRole('customer');
                  navigate('/');
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                  portalRole === 'customer'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
                }`}
              >
                <Building2 className="w-3 h-3" />
                Customer View
              </button>
            </div>

            {/* Compact mobile portal switcher */}
            <button
              onClick={() => {
                switchPortalRole(portalRole === 'installer_admin' ? 'customer' : 'installer_admin');
                navigate('/');
              }}
              className={`md:hidden px-2 py-1.5 rounded-xl text-[10px] font-semibold border cursor-pointer ${
                portalRole === 'installer_admin'
                  ? 'bg-blue-50 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300'
                  : 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
              }`}
              title="Switch Portal View"
            >
              {portalRole === 'installer_admin' ? 'Admin' : 'Client'}
            </button>

            {/* Light / Dark Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-slate-600 dark:text-zinc-300 transition-colors cursor-pointer"
              title={theme === 'light' ? 'Switch to Obsidian Dark' : 'Switch to Crisp Light'}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <div className="hidden 2xl:flex flex-col items-end text-right mx-1">
              <span className="text-xs font-mono font-medium text-slate-800 dark:text-zinc-200 tabular-nums">
                {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-zinc-400">
                {now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setOrgMenuOpen(false);
                  setProfileOpen(false);
                }}
                className="relative p-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-slate-600 dark:text-zinc-300 transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-2xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                      Security Notifications ({unreadCount} unread)
                    </span>
                    <button
                      onClick={markAllEventsRead}
                      className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-zinc-800">
                    {events.slice(0, 5).map((ev) => (
                      <button
                        key={ev.id}
                        onClick={() => {
                          markEventRead(ev.id);
                          setNotifOpen(false);
                          navigate('/alerts');
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-zinc-800/60 transition-colors cursor-pointer ${
                          !ev.read ? 'bg-blue-50/60 dark:bg-blue-500/[0.06]' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-900 dark:text-zinc-100 truncate">
                            {ev.title}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 shrink-0">
                            {ev.relativeTime}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 truncate">
                          {ev.cameraName}
                        </p>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      setNotifOpen(false);
                      navigate('/alerts');
                    }}
                    className="w-full py-2.5 text-center text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-slate-50 dark:hover:bg-zinc-800/60 border-t border-slate-200 dark:border-zinc-800 cursor-pointer"
                  >
                    View all alerts &amp; events
                  </button>
                </div>
              )}
            </div>

            {/* Help Button */}
            <button
              onClick={() => setHelpOpen(true)}
              className="p-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-slate-600 dark:text-zinc-300 transition-colors cursor-pointer"
              aria-label="Help and demo guide"
              title="Help & Demo Guide"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            {/* User Profile */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen((o) => !o);
                  setOrgMenuOpen(false);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 transition-colors cursor-pointer"
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-bold text-white ${
                    portalRole === 'installer_admin'
                      ? 'bg-gradient-to-br from-blue-600 to-indigo-600'
                      : 'bg-gradient-to-br from-emerald-500 to-teal-600'
                  }`}
                >
                  {initials}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-medium text-slate-900 dark:text-zinc-100 leading-none">
                    {demoUserName}
                  </p>
                  <p className="text-[10px] text-blue-600 dark:text-blue-400 mt-0.5">
                    {portalRole === 'installer_admin' ? 'Installer Admin' : 'Client Admin'}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-2xl p-2 z-50">
                  <div className="px-3 py-2 border-b border-slate-200 dark:border-zinc-800">
                    <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                      {demoUserName}
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 dark:text-zinc-400 truncate">
                      {demoUserEmail}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('/settings');
                    }}
                    className="w-full text-left px-3 py-2 mt-1 rounded-lg text-xs text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 flex items-center gap-2 cursor-pointer"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    Console Settings
                  </button>
                  <button
                    onClick={logoutDemo}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out (Demo)
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">
          <Outlet />
        </main>
      </div>

      {/* Help Modal */}
      <Modal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="SecureVision VMS — Dual-Portal Demo Guide"
        subtitle="Frontend-only multi-tenant Video Management System demonstration"
      >
        <div className="space-y-4 text-xs leading-relaxed">
          <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/25 text-blue-900 dark:text-blue-200">
            Use the <strong>Admin View / Customer View</strong> switcher in the top header to
            demonstrate both the CCTV Installer NOC and the End-User Customer experience.
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-zinc-300">
            <li>
              <strong>Installer Admin Portal:</strong> Manage all client organizations, assign
              cameras, adjust cloud storage quotas, or click <em>Jump into Client Portal</em>.
            </li>
            <li>
              <strong>Customer Portal:</strong> Locked to the client&apos;s installed site with
              Live Matrix (1/4/9/16), Smart Search, Playback, Two-Way Audio, and Staff Access.
            </li>
          </ul>
        </div>
      </Modal>
    </div>
  );
};
