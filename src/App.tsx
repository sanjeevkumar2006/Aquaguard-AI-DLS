import React, { useState } from 'react';
import { WaterSystemProvider } from './context/WaterSystemContext';
import { Sidebar, NavigationTab } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ToastContainer } from './components/layout/ToastContainer';

// Pages
import { DashboardPage } from './pages/DashboardPage';
import { DigitalTwinPage } from './pages/DigitalTwinPage';
import { AIIntelligencePage } from './pages/AIIntelligencePage';
import { SensorsPage } from './pages/SensorsPage';
import { LeakageDetectionPage } from './pages/LeakageDetectionPage';
import { WaterQualityPage } from './pages/WaterQualityPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SmartControlPage } from './pages/SmartControlPage';
import { AlertsPage } from './pages/AlertsPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

function AppContent() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderActivePage = () => {
    switch (currentTab) {
      case 'dashboard':
        return <DashboardPage onNavigate={setCurrentTab} />;
      case 'digital-twin':
        return <DigitalTwinPage />;
      case 'ai-intelligence':
        return <AIIntelligencePage />;
      case 'sensors':
        return <SensorsPage />;
      case 'leakage':
        return <LeakageDetectionPage />;
      case 'water-quality':
        return <WaterQualityPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'smart-controls':
        return <SmartControlPage />;
      case 'alerts':
        return <AlertsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage onNavigate={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#0b1120] text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        {/* Top Header */}
        <Header
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          onOpenMobile={() => setMobileMenuOpen(true)}
        />

        {/* Dynamic Page Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1700px] w-full mx-auto">
          {renderActivePage()}
        </main>

        {/* Subtle Footer */}
        <footer className="py-4 px-6 border-t border-slate-200/80 dark:border-slate-800/80 text-[11px] text-slate-400 dark:text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sky-600 dark:text-sky-400">AquaGuard AI</span>
            <span>– Intelligent Water. Sustainable Future.</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Digital Twin Version 2.4.0</span>
            <span>•</span>
            <span>ISO/IEC 27001 & SCADA Level 3 Simulated</span>
          </div>
        </footer>
      </div>

      {/* Real-time Toast Notifications */}
      <ToastContainer />
    </div>
  );
}

export function App() {
  return (
    <WaterSystemProvider>
      <AppContent />
    </WaterSystemProvider>
  );
}

export default App;
