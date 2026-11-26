import React from 'react';
import {
  LayoutDashboard,
  Cpu,
  Sparkles,
  Activity,
  Droplet,
  FlaskConical,
  BarChart3,
  SlidersHorizontal,
  Bell,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  AlertTriangle,
  Waves
} from 'lucide-react';
import { useWaterSystem } from '../../context/WaterSystemContext';

export type NavigationTab =
  | 'dashboard'
  | 'digital-twin'
  | 'ai-intelligence'
  | 'sensors'
  | 'leakage'
  | 'water-quality'
  | 'analytics'
  | 'smart-controls'
  | 'alerts'
  | 'reports'
  | 'settings';

interface SidebarProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  const { activeLeakCount, aiInsights, healthScorePct } = useWaterSystem();

  const unappliedInsightsCount = aiInsights.filter((i) => !i.applied).length;

  const navItems = [
    {
      id: 'dashboard' as NavigationTab,
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
      color: 'text-sky-500'
    },
    {
      id: 'digital-twin' as NavigationTab,
      label: 'Digital Twin',
      icon: Cpu,
      badge: '3D/2D',
      badgeColor: 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/20',
      color: 'text-cyan-500'
    },
    {
      id: 'ai-intelligence' as NavigationTab,
      label: 'AI Intelligence',
      icon: Sparkles,
      badge: unappliedInsightsCount > 0 ? `${unappliedInsightsCount} New` : null,
      badgeColor: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20',
      color: 'text-purple-500'
    },
    {
      id: 'sensors' as NavigationTab,
      label: 'Live Sensors',
      icon: Activity,
      badge: 'Live',
      badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      color: 'text-emerald-500'
    },
    {
      id: 'leakage' as NavigationTab,
      label: 'Leakage Detection',
      icon: Droplet,
      badge: activeLeakCount > 0 ? `${activeLeakCount} Alert` : null,
      badgeColor: 'bg-rose-500 text-white animate-pulse',
      color: 'text-rose-500'
    },
    {
      id: 'water-quality' as NavigationTab,
      label: 'Water Quality',
      icon: FlaskConical,
      badge: '95 WQI',
      badgeColor: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
      color: 'text-teal-500'
    },
    {
      id: 'analytics' as NavigationTab,
      label: 'Analytics',
      icon: BarChart3,
      badge: null,
      color: 'text-blue-500'
    },
    {
      id: 'smart-controls' as NavigationTab,
      label: 'Smart Controls',
      icon: SlidersHorizontal,
      badge: 'Sim',
      badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20',
      color: 'text-amber-500'
    },
    {
      id: 'alerts' as NavigationTab,
      label: 'Alerts & Events',
      icon: Bell,
      badge: activeLeakCount > 0 ? `${activeLeakCount}` : null,
      badgeColor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
      color: 'text-rose-500'
    },
    {
      id: 'reports' as NavigationTab,
      label: 'Reports & Export',
      icon: FileText,
      badge: null,
      color: 'text-slate-500'
    },
    {
      id: 'settings' as NavigationTab,
      label: 'Settings',
      icon: Settings,
      badge: null,
      color: 'text-slate-500'
    },
  ];

  const handleNavClick = (tab: NavigationTab) => {
    onSelectTab(tab);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-white dark:bg-[#0f172a] border-r border-slate-200/80 dark:border-slate-800 transition-all duration-300 ease-in-out ${
          collapsed ? 'w-20' : 'w-64'
        } ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200/80 dark:border-slate-800/80">
          <div
            className={`flex items-center gap-3 overflow-hidden cursor-pointer ${
              collapsed ? 'justify-center w-full' : ''
            }`}
            onClick={() => handleNavClick('dashboard')}
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 via-cyan-500 to-teal-400 text-white shadow-md shadow-sky-500/25 flex-shrink-0">
              <Waves className="w-5 h-5 animate-pulse" />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" />
            </div>

            {!collapsed && (
              <div className="flex flex-col min-w-0">
                <span className="text-base font-bold tracking-tight bg-gradient-to-r from-sky-600 via-cyan-600 to-teal-600 dark:from-sky-400 dark:via-cyan-300 dark:to-teal-300 bg-clip-text text-transparent truncate">
                  AquaGuard AI
                </span>
                <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider truncate">
                  Control Center
                </span>
              </div>
            )}
          </div>

          {!collapsed && (
            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Collapse sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`group relative flex items-center w-full px-3 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-500/10 via-cyan-500/10 to-transparent text-sky-600 dark:text-sky-400 font-semibold shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                } ${collapsed ? 'justify-center' : 'justify-between'}`}
                title={collapsed ? item.label : undefined}
              >
                {/* Active Indicator Bar */}
                {isActive && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-gradient-to-b from-sky-500 to-cyan-500" />
                )}

                <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
                  <Icon
                    className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-sky-600 dark:text-sky-400' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                    }`}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </div>

                {!collapsed && item.badge && (
                  <span
                    className={`px-2 py-0.5 text-[10px] font-semibold rounded-full flex-shrink-0 ${item.badgeColor}`}
                  >
                    {item.badge}
                  </span>
                )}

                {/* Collapsed Tooltip */}
                {collapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1 bg-slate-900 text-white text-xs rounded-md shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50 whitespace-nowrap">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom System Health Box */}
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50">
          {!collapsed ? (
            <div className="p-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    System Health
                  </span>
                </div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {healthScorePct}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500"
                  style={{ width: `${healthScorePct}%` }}
                />
              </div>
              <p className="mt-2 text-[10px] text-slate-400 dark:text-slate-500 flex items-center justify-between">
                <span>Twin Synced (MQTT Sim)</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              </p>
            </div>
          ) : (
            <div className="flex justify-center">
              <button
                onClick={onToggleCollapse}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Expand sidebar"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
