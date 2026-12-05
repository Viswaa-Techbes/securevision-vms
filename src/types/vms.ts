export type PortalRole = 'installer_admin' | 'customer';
export type ThemeMode = 'light' | 'dark';
export type SubscriptionTier = 'Starter' | 'Business Pro' | 'Enterprise Cloud';

export type CameraStatus = 'online' | 'offline' | 'degraded';
export type RecordingStatus = 'recording' | 'idle' | 'scheduled' | 'error';
export type StreamQuality = '4K UHD' | '1080p HD' | '720p' | '480p';
export type SceneType =
  | 'lobby'
  | 'parking'
  | 'warehouse'
  | 'server_room'
  | 'perimeter'
  | 'loading_dock'
  | 'corridor'
  | 'gate';

export interface Organization {
  id: string;
  name: string;
  industry: string;
  region: string;
  sites: number;
  plan: SubscriptionTier;
  allocatedStorageTB: number;
  usedStorageTB: number;
  licenseExpiry: string;
  contactName: string;
  contactEmail: string;
  status: 'Active' | 'Expiring Soon';
}

export interface Camera {
  id: string;
  orgId: string;
  name: string;
  location: string;
  zone: string;
  brand: string;
  model: string;
  ipAddress: string;
  status: CameraStatus;
  recordingStatus: RecordingStatus;
  resolution: string;
  fps: number;
  bitrateMbps: number;
  streamQuality: StreamQuality;
  storageMode: 'Cloud' | 'Local' | 'Hybrid';
  bridgeName: string;
  uptimePercent: number;
  twoWayAudio: boolean;
  sceneType: SceneType;
  lastMotion: string;
}

export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low';
export type AlertType =
  | 'motion'
  | 'person'
  | 'vehicle'
  | 'offline'
  | 'restricted'
  | 'access_control';

export interface SecurityEvent {
  id: string;
  orgId: string;
  cameraId: string;
  cameraName: string;
  location: string;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  description: string;
  timestamp: string;
  relativeTime: string;
  read: boolean;
  acknowledged: boolean;
  confidence?: number;
  badgeLabel?: string;
  sceneType: SceneType;
}

export type SearchObjectCategory = 'all' | 'person' | 'vehicle' | 'object';

export interface SmartSearchResult {
  id: string;
  cameraId: string;
  cameraName: string;
  location: string;
  timestamp: string;
  date: string;
  durationSec: number;
  category: Exclude<SearchObjectCategory, 'all'>;
  summary: string;
  tags: string[];
  confidence: number;
  sceneType: SceneType;
  highlightBox: { x: number; y: number; w: number; h: number; label: string };
}

export interface RecordingClip {
  id: string;
  cameraId: string;
  date: string;
  startTime: string;
  endTime: string;
  durationLabel: string;
  type: 'continuous' | 'motion' | 'ai_event';
  eventTitle?: string;
  sizeMb: number;
}

export interface AutomationRule {
  id: string;
  orgId: string;
  name: string;
  cameraId: string;
  cameraName: string;
  eventType: AlertType;
  schedule: string;
  severity: AlertSeverity;
  enabled: boolean;
  notifyEmail: boolean;
  notifyPush: boolean;
  triggerCount: number;
  lastTriggered: string;
}

export type StorageArchitecture = 'Local' | 'Cloud' | 'Hybrid';

export interface StoragePool {
  id: string;
  name: string;
  architecture: StorageArchitecture;
  totalTB: number;
  usedTB: number;
  retentionDays: number;
  backupStatus: 'Healthy' | 'Syncing' | 'Warning';
  encryption: string;
  location: string;
}

export interface BackupJob {
  id: string;
  poolName: string;
  timestamp: string;
  sizeGB: number;
  duration: string;
  status: 'Completed' | 'In Progress' | 'Verified';
}

export type UserRole =
  | 'Super Admin'
  | 'Organization Admin'
  | 'Security Manager'
  | 'Security Operator'
  | 'Viewer'
  | 'Technician';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'inactive';
  department: string;
  cameraAccess: 'All Cameras' | 'Zone Restricted' | 'Read-Only Public';
  lastActive: string;
  mfaEnabled: boolean;
  activityHistory: { action: string; timestamp: string; ip: string }[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
}
