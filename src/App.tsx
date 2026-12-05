import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { VmsProvider, useVms } from './context/VmsContext';
import { ToastContainer } from './components/ToastContainer';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { OverviewPage } from './pages/OverviewPage';
import { LiveMonitoringPage } from './pages/LiveMonitoringPage';
import { SmartSearchPage } from './pages/SmartSearchPage';
import { PlaybackPage } from './pages/PlaybackPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AlertsPage } from './pages/AlertsPage';
import { RulesPage } from './pages/RulesPage';
import { CamerasPage } from './pages/CamerasPage';
import { StoragePage } from './pages/StoragePage';
import { BusinessIntelligencePage } from './pages/BusinessIntelligencePage';
import { UsersPage } from './pages/UsersPage';
import { LocalAudioPage } from './pages/LocalAudioPage';
import { SettingsPage } from './pages/SettingsPage';
import { ClientOrganizationsPage } from './pages/ClientOrganizationsPage';

const AppRoutes: React.FC = () => {
  const { isAuthenticated } = useVms();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/clients" element={<ClientOrganizationsPage />} />
        <Route path="/live" element={<LiveMonitoringPage />} />
        <Route path="/smart-search" element={<SmartSearchPage />} />
        <Route path="/playback" element={<PlaybackPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="/rules" element={<RulesPage />} />
        <Route path="/cameras" element={<CamerasPage />} />
        <Route path="/storage" element={<StoragePage />} />
        <Route path="/bi" element={<BusinessIntelligencePage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/local-audio" element={<LocalAudioPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export function App() {
  return (
    <VmsProvider>
      <BrowserRouter>
        <AppRoutes />
        <ToastContainer />
      </BrowserRouter>
    </VmsProvider>
  );
}

export default App;
