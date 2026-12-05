import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Plus,
  Cctv,
  HardDrive,
  ExternalLink,
  Sliders,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useVms } from '../context/VmsContext';
import { Modal } from '../components/Modal';
import type { Organization, SceneType, SubscriptionTier } from '../types/vms';

export const ClientOrganizationsPage: React.FC = () => {
  const {
    organizations,
    allCameras,
    addOrganization,
    updateOrganizationStorage,
    addCamera,
    switchPortalRole,
  } = useVms();
  const navigate = useNavigate();

  // Add Client Site modal
  const [addSiteOpen, setAddSiteOpen] = useState(false);
  const [siteName, setSiteName] = useState('');
  const [industry, setIndustry] = useState('Commercial Retail');
  const [region, setRegion] = useState('US-East (Virginia)');
  const [sitesCount, setSitesCount] = useState(1);
  const [plan, setPlan] = useState<SubscriptionTier>('Business Pro');
  const [storageTB, setStorageTB] = useState(32);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  // Adjust Storage modal
  const [quotaOrg, setQuotaOrg] = useState<Organization | null>(null);
  const [quotaTB, setQuotaTB] = useState(48);
  const [quotaPlan, setQuotaPlan] = useState<SubscriptionTier>('Business Pro');

  // Assign Camera modal
  const [assignOrg, setAssignOrg] = useState<Organization | null>(null);
  const [camName, setCamName] = useState('');
  const [camLocation, setCamLocation] = useState('Main Entrance');
  const [camModel, setCamModel] = useState('P3265-LVE');

  const handleAddSite = (e: React.FormEvent) => {
    e.preventDefault();
    addOrganization({
      name: siteName,
      industry,
      region,
      sites: sitesCount,
      plan,
      allocatedStorageTB: storageTB,
      contactName,
      contactEmail,
    });
    setSiteName('');
    setContactName('');
    setContactEmail('');
    setAddSiteOpen(false);
  };

  const handleSaveQuota = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quotaOrg) return;
    updateOrganizationStorage(quotaOrg.id, quotaTB, quotaPlan);
    setQuotaOrg(null);
  };

  const handleAssignCamera = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignOrg) return;
    addCamera(
      {
        name: camName,
        location: camLocation,
        zone: 'Public Access',
        brand: 'Axis Communications',
        model: camModel,
        ipAddress: `10.50.${Math.floor(Math.random() * 90 + 10)}.${Math.floor(Math.random() * 200 + 10)}`,
        status: 'online',
        recordingStatus: 'recording',
        resolution: '2560x1440',
        fps: 30,
        bitrateMbps: 4.8,
        streamQuality: '1080p HD',
        storageMode: 'Cloud',
        bridgeName: 'SV-Camera-Direct',
        twoWayAudio: true,
        sceneType: 'gate' as SceneType,
      },
      assignOrg.id
    );
    setCamName('');
    setAssignOrg(null);
  };

  const tierBadge = (tier: SubscriptionTier) => {
    switch (tier) {
      case 'Enterprise Cloud':
        return 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30';
      case 'Business Pro':
        return 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30';
      default:
        return 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-zinc-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Client Organizations &amp; Sites
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
            Multi-tenant installer portfolio, camera provisioning, storage quotas, and client portal preview
          </p>
        </div>
        <button
          onClick={() => setAddSiteOpen(true)}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Client Site
        </button>
      </div>

      {/* Portfolio KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <p className="text-xs text-slate-500 dark:text-zinc-400">Managed Client Accounts</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1.5">
            {organizations.length}
          </p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1">
            {organizations.reduce((a, o) => a + o.sites, 0)} total installed sites
          </p>
        </div>
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <p className="text-xs text-slate-500 dark:text-zinc-400">Total Provisioned Cameras</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1.5">
            {allCameras.length}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1">
            {allCameras.filter((c) => c.status === 'online').length} online across all clients
          </p>
        </div>
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <p className="text-xs text-slate-500 dark:text-zinc-400">Allocated Cloud Storage</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1.5">
            {organizations.reduce((a, o) => a + o.allocatedStorageTB, 0)} TB
          </p>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1">
            {organizations.reduce((a, o) => a + o.usedStorageTB, 0).toFixed(1)} TB consumed
          </p>
        </div>
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm">
          <p className="text-xs text-slate-500 dark:text-zinc-400">License Renewals</p>
          <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1.5">
            {organizations.filter((o) => o.status === 'Expiring Soon').length}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1">
            Due within 45 days
          </p>
        </div>
      </div>

      {/* Client Cards Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {organizations.map((org) => {
          const orgCams = allCameras.filter((c) => c.orgId === org.id);
          const onlineCount = orgCams.filter((c) => c.status === 'online').length;
          const offlineCount = orgCams.filter((c) => c.status !== 'online').length;
          const storagePct = Math.min(
            100,
            Math.round((org.usedStorageTB / Math.max(org.allocatedStorageTB, 1)) * 100)
          );

          return (
            <div
              key={org.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-blue-600 dark:text-blue-400 shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {org.name}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${tierBadge(
                          org.plan
                        )}`}
                      >
                        {org.plan}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                      {org.industry} · {org.region} · {org.sites} Site{org.sites > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                    org.status === 'Active'
                      ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  {org.status === 'Active' ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <AlertTriangle className="w-3 h-3" />
                  )}
                  {org.status}
                </span>
              </div>

              {/* Telemetry Row */}
              <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs">
                <div>
                  <p className="text-slate-500 dark:text-zinc-400 text-[11px]">Camera Health</p>
                  <p className="font-semibold text-slate-900 dark:text-white mt-0.5">
                    {onlineCount}/{orgCams.length} Online
                  </p>
                  {offlineCount > 0 && (
                    <p className="text-[10px] text-rose-600 dark:text-rose-400">
                      {offlineCount} offline
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-slate-500 dark:text-zinc-400 text-[11px]">Cloud Storage</p>
                  <p className="font-semibold text-slate-900 dark:text-white mt-0.5 font-mono">
                    {org.usedStorageTB} / {org.allocatedStorageTB} TB
                  </p>
                  <div className="h-1.5 rounded-full bg-slate-200 dark:bg-zinc-800 mt-1.5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{ width: `${storagePct}%` }}
                    />
                  </div>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-zinc-400 text-[11px]">License Expiry</p>
                  <p className="font-semibold font-mono text-slate-900 dark:text-white mt-0.5">
                    {org.licenseExpiry}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-zinc-400 truncate">
                    {org.contactName}
                  </p>
                </div>
              </div>

              {/* Provisioning Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setAssignOrg(org)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs font-medium text-slate-700 dark:text-zinc-200 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Cctv className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    Assign Camera
                  </button>
                  <button
                    onClick={() => {
                      setQuotaOrg(org);
                      setQuotaTB(org.allocatedStorageTB);
                      setQuotaPlan(org.plan);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs font-medium text-slate-700 dark:text-zinc-200 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    Adjust Storage
                  </button>
                </div>

                <button
                  onClick={() => {
                    switchPortalRole('customer', org.id);
                    navigate('/');
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  Jump into Client Portal
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Client Site Modal */}
      <Modal
        open={addSiteOpen}
        onClose={() => setAddSiteOpen(false)}
        title="Provision New Client Organization"
        subtitle="Create a managed customer tenant in demo state"
      >
        <form onSubmit={handleAddSite} className="space-y-4 text-xs">
          <div>
            <label className="block font-medium mb-1">Organization / Business Name</label>
            <input
              type="text"
              required
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              placeholder="e.g., Pacific Coast Cold Storage"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium mb-1">Industry</label>
              <input
                type="text"
                required
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Cloud Region</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
              >
                <option>US-East (Virginia)</option>
                <option>US-West (Oregon)</option>
                <option>EU-Central (Frankfurt)</option>
                <option>AP-South (Mumbai)</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-medium mb-1">Subscription Tier</label>
              <select
                value={plan}
                onChange={(e) => setPlan(e.target.value as SubscriptionTier)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
              >
                <option value="Starter">Starter</option>
                <option value="Business Pro">Business Pro</option>
                <option value="Enterprise Cloud">Enterprise Cloud</option>
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Sites</label>
              <input
                type="number"
                min={1}
                max={50}
                value={sitesCount}
                onChange={(e) => setSitesCount(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 font-mono"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Storage Quota (TB)</label>
              <input
                type="number"
                min={4}
                max={500}
                value={storageTB}
                onChange={(e) => setStorageTB(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 font-mono"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium mb-1">Primary Contact Name</label>
              <input
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Contact Email</label>
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="admin@client.demo"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setAddSiteOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
            >
              Provision Client
            </button>
          </div>
        </form>
      </Modal>

      {/* Adjust Storage Quota Modal */}
      <Modal
        open={Boolean(quotaOrg)}
        onClose={() => setQuotaOrg(null)}
        title={`Adjust Storage & Tier — ${quotaOrg?.name || ''}`}
        subtitle="Update client cloud storage allocation (simulated)"
      >
        <form onSubmit={handleSaveQuota} className="space-y-4 text-xs">
          <div>
            <label className="block font-medium mb-1">Subscription Tier</label>
            <select
              value={quotaPlan}
              onChange={(e) => setQuotaPlan(e.target.value as SubscriptionTier)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
            >
              <option value="Starter">Starter</option>
              <option value="Business Pro">Business Pro</option>
              <option value="Enterprise Cloud">Enterprise Cloud</option>
            </select>
          </div>
          <div>
            <label className="block font-medium mb-1">Allocated Cloud Storage (TB)</label>
            <div className="relative">
              <HardDrive className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="number"
                min={8}
                max={1000}
                value={quotaTB}
                onChange={(e) => setQuotaTB(Number(e.target.value))}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 font-mono"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setQuotaOrg(null)}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold cursor-pointer"
            >
              Update Quota
            </button>
          </div>
        </form>
      </Modal>

      {/* Assign Camera Modal */}
      <Modal
        open={Boolean(assignOrg)}
        onClose={() => setAssignOrg(null)}
        title={`Assign Camera to ${assignOrg?.name || ''}`}
        subtitle="Simulated remote camera onboarding"
      >
        <form onSubmit={handleAssignCamera} className="space-y-4 text-xs">
          <div>
            <label className="block font-medium mb-1">Camera Name</label>
            <input
              type="text"
              required
              value={camName}
              onChange={(e) => setCamName(e.target.value)}
              placeholder="e.g., Main Gate — LPR Camera"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium mb-1">Location</label>
              <input
                type="text"
                required
                value={camLocation}
                onChange={(e) => setCamLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Camera Model</label>
              <input
                type="text"
                required
                value={camModel}
                onChange={(e) => setCamModel(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAssignOrg(null)}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
            >
              Provision Camera
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
