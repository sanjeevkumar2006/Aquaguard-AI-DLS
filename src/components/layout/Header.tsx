import React, { useState } from 'react';
import {
  Menu,
  Moon,
  Sun,
  Bell,
  Play,
  Pause,
  CloudRain,
  Flame,
  AlertCircle,
  RotateCcw,
  ShieldAlert,
  ChevronDown,
  User,
  Zap,
  Activity
} from 'lucide-react';
import { useWaterSystem } from '../../context/WaterSystemContext';
import { NavigationTab } from './Sidebar';

interface HeaderProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenMobile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  onOpenMobile,
}) => {
  const {
    settings,
    toggleTheme,
    isSimulating,
    toggleSimulation,
    setSimulationSpeed,
    injectLeakScenario,
    triggerRainstormScenario,
    triggerDroughtScenario,
    resetAllToDefault,
    leakAlerts,
    activeLeakCount,
    healthScorePct,
    systemHealth
  } = useWaterSystem();

  const [simMenuOpen, setSimMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const activeAlerts = leakAlerts.filter((l) => l.status === 'active');

  const tabTitles: Record<NavigationTab, { title: string; subtitle: string }> = {
    'dashboard': { title: 'Executive Overview', subtitle: 'Smart water distribution metrics, tank capacities, and AI alerts' },
    'digital-twin': { title: 'Digital Twin Control Center', subtitle: 'Live virtual replica of municipal reservoir, treatment & grid' },
    'ai-intelligence': { title: 'AI Water Intelligence', subtitle: 'Predictive demand forecasting, anomaly detection & optimization' },
    'sensors': { title: 'IoT Sensor Monitoring', subtitle: 'Real-time telemetry feeds for pressure, flow, quality & level' },
    'leakage': { title: 'Pipeline Leakage Detection', subtitle: 'Acoustic monitoring, acoustic confidence & rapid valve isolation' },
    'water-quality': { title: 'Water Quality Compliance', subtitle: 'WQI scoring, pH, TDS, turbidity & chemical balance standards' },
    'analytics': { title: 'Water Consumption Analytics', subtitle: 'Zone-wise distribution, non-revenue water & historical usage' },
    'smart-controls': { title: 'Smart Water Control Matrix', subtitle: 'Simulated pump actuation, valve throttling & automated schedules' },
    'alerts': { title: 'Centralized Alert Center', subtitle: 'Prioritized event feed, telemetry anomalies & resolution workflows' },
    'reports': { title: 'Reporting & Compliance Hub', subtitle: 'Generate automated audit reports, exports in PDF and CSV' },
    'settings': { title: 'System Settings & Config', subtitle: 'Telemetry intervals, unit systems, operator profile & simulation tools' },
  };

  const currentMeta = tabTitles[currentTab] || { title: 'AquaGuard AI', subtitle: 'Smart Water Platform' };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-6 bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
      {/* Left: Mobile hamburger & breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobile}
          className="p-2 -ml-2 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white lg:hidden"
          title="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>{currentMeta.title}</span>
            {isSimulating && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                SIM LIVE {settings.simulationSpeedMultiplier}x
              </span>
            )}
          </h1>
          <p className="hidden md:block text-[11px] text-slate-500 dark:text-slate-400">
            {currentMeta.subtitle}
          </p>
        </div>
      </div>

      {/* Right: Quick actions, simulation controls & user menu */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Active Leak Alert Badge */}
        {activeLeakCount > 0 && (
          <button
            onClick={() => onSelectTab('leakage')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 text-xs font-semibold transition-all animate-pulse"
            title="View active leaks"
          >
            <ShieldAlert className="w-4 h-4 text-rose-500" />
            <span className="hidden sm:inline">{activeLeakCount} Critical Leak</span>
            <span className="sm:hidden">{activeLeakCount}</span>
          </button>
        )}

        {/* Simulation Toolkit Dropdown */}
        <div className="relative">
          <button
            onClick={() => setSimMenuOpen(!simMenuOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">Scenario Sim</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {simMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setSimMenuOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-64 z-50 p-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="px-2 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Simulation Engine Controls
                </div>

                <button
                  onClick={() => {
                    toggleSimulation();
                    setSimMenuOpen(false);
                  }}
                  className="flex items-center justify-between w-full px-2.5 py-2 text-xs font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  <span className="flex items-center gap-2">
                    {isSimulating ? (
                      <Pause className="w-4 h-4 text-amber-500" />
                    ) : (
                      <Play className="w-4 h-4 text-emerald-500" />
                    )}
                    {isSimulating ? 'Pause Telemetry Clock' : 'Resume Telemetry Clock'}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {isSimulating ? 'Active' : 'Paused'}
                  </span>
                </button>

                {/* Speed Multiplier */}
                <div className="flex items-center justify-between px-2.5 py-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <span>Speed:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 5].map((spd) => (
                      <button
                        key={spd}
                        onClick={() => setSimulationSpeed(spd)}
                        className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                          settings.simulationSpeedMultiplier === spd
                            ? 'bg-sky-500 text-white'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="my-1 border-t border-slate-100 dark:border-slate-700" />
                <div className="px-2 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Test Scenarios
                </div>

                <button
                  onClick={() => {
                    injectLeakScenario();
                    setSimMenuOpen(false);
                  }}
                  className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg text-left"
                >
                  <AlertCircle className="w-4 h-4 text-rose-500" />
                  Inject North Pipeline Rupture
                </button>

                <button
                  onClick={() => {
                    triggerRainstormScenario();
                    setSimMenuOpen(false);
                  }}
                  className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/30 rounded-lg text-left"
                >
                  <CloudRain className="w-4 h-4 text-sky-500" />
                  Simulate Heavy Rain Event
                </button>

                <button
                  onClick={() => {
                    triggerDroughtScenario();
                    setSimMenuOpen(false);
                  }}
                  className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30 rounded-lg text-left"
                >
                  <Flame className="w-4 h-4 text-amber-500" />
                  Simulate Summer Heatwave Surge
                </button>

                <button
                  onClick={() => {
                    resetAllToDefault();
                    setSimMenuOpen(false);
                  }}
                  className="flex items-center gap-2 w-full px-2.5 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-left"
                >
                  <RotateCcw className="w-4 h-4 text-slate-400" />
                  Reset to Baseline Safe State
                </button>
              </div>
            </>
          )}
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setNotificationOpen(!notificationOpen)}
            className="relative p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {activeAlerts.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
            )}
          </button>

          {notificationOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setNotificationOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-80 sm:w-96 z-50 p-3 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                    Live Alerts ({activeAlerts.length})
                  </h3>
                  <button
                    onClick={() => {
                      onSelectTab('alerts');
                      setNotificationOpen(false);
                    }}
                    className="text-[11px] text-sky-600 dark:text-sky-400 hover:underline font-semibold"
                  >
                    View All
                  </button>
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700 py-1">
                  {activeAlerts.length === 0 ? (
                    <div className="py-6 text-center text-xs text-slate-400">
                      No critical system alerts currently active.
                    </div>
                  ) : (
                    activeAlerts.map((alt) => (
                      <div
                        key={alt.id}
                        className="py-2.5 px-1 hover:bg-slate-50 dark:hover:bg-slate-750 cursor-pointer"
                        onClick={() => {
                          onSelectTab('leakage');
                          setNotificationOpen(false);
                        }}
                      >
                        <div className="flex items-start gap-2">
                          <span
                            className={`w-2 h-2 mt-1.5 rounded-full flex-shrink-0 ${
                              alt.severity === 'critical'
                                ? 'bg-rose-500 animate-ping'
                                : 'bg-amber-500'
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                              {alt.title}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {alt.location} • {alt.waterLossRateLph} L/h
                            </p>
                            <span className="text-[10px] text-slate-400">
                              {alt.detectedAt}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={`Switch to ${settings.theme === 'dark' ? 'Light' : 'Dark'} mode`}
        >
          {settings.theme === 'dark' ? (
            <Sun className="w-5 h-5 text-amber-400" />
          ) : (
            <Moon className="w-5 h-5 text-slate-600" />
          )}
        </button>

        {/* Operator Profile Pill */}
        <div
          onClick={() => onSelectTab('settings')}
          className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-sky-500/50 transition-colors"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
            SL
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200 leading-tight">
              {settings.operatorName.split(',')[0]}
            </div>
            <div className="text-[9px] text-slate-400 dark:text-slate-500 leading-none">
              Lead Architect
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
