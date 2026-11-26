import React from 'react';
import {
  Settings as SettingsIcon,
  User,
  Moon,
  Sun,
  ShieldAlert,
  RotateCcw,
  CloudRain,
  Flame,
  Zap
} from 'lucide-react';
import { useWaterSystem } from '../context/WaterSystemContext';

export const SettingsPage: React.FC = () => {
  const {
    settings,
    updateSettings,
    injectLeakScenario,
    triggerRainstormScenario,
    triggerDroughtScenario,
    resetAllToDefault
  } = useWaterSystem();

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      {/* Operator Profile Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Operator Profile & Station Credentials
            </h3>
            <p className="text-xs text-slate-400">
              Active control center operator metadata and authorization role
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Operator Name
            </label>
            <input
              type="text"
              value={settings.operatorName}
              onChange={(e) => updateSettings({ operatorName: e.target.value })}
              className="mt-1 w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-sky-500 font-medium"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Assigned Role
            </label>
            <input
              type="text"
              value={settings.role}
              onChange={(e) => updateSettings({ role: e.target.value })}
              className="mt-1 w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-sky-500 font-medium"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Agency / Department
            </label>
            <input
              type="text"
              value={settings.department}
              onChange={(e) => updateSettings({ department: e.target.value })}
              className="mt-1 w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-sky-500 font-medium"
            />
          </div>
        </div>
      </div>

      {/* Interface & Theme Selection */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div className="p-3 rounded-2xl bg-cyan-50 dark:bg-cyan-950/50 text-cyan-600 dark:text-cyan-400">
            <SettingsIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Interface & Regional Unit Preferences
            </h3>
            <p className="text-xs text-slate-400">
              Toggle theme, units of measurement, and telemetry update speeds
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Theme */}
          <div>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2 block">
              Color Theme Mode
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => updateSettings({ theme: 'light' })}
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                  settings.theme === 'light'
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/30 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Light Clean</span>
              </button>

              <button
                onClick={() => updateSettings({ theme: 'dark' })}
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                  settings.theme === 'dark'
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/30 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Moon className="w-4 h-4 text-sky-400" />
                <span>Dark Deep</span>
              </button>
            </div>
          </div>

          {/* Unit System */}
          <div>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2 block">
              Unit System (Metric / Imperial)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => updateSettings({ units: 'metric' })}
                className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                  settings.units === 'metric'
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/30 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                Metric (Liters, bar, °C)
              </button>

              <button
                onClick={() => updateSettings({ units: 'imperial' })}
                className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                  settings.units === 'imperial'
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/30 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                Imperial (Gallons, PSI, °F)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Disaster Simulator & Scenario Testing */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Simulation Scenario & Stress Testing Suite
            </h3>
            <p className="text-xs text-slate-400">
              Inject edge cases, environmental disruptions, or reset twin state
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={injectLeakScenario}
            className="p-4 rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 hover:bg-rose-50 text-left transition-colors flex items-start gap-3"
          >
            <ShieldAlert className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-rose-900 dark:text-rose-200">
                Inject Pipeline Rupture Leak
              </div>
              <div className="text-[11px] text-rose-700 dark:text-rose-400 mt-0.5">
                Simulates severe pressure drop and water loss in District North
              </div>
            </div>
          </button>

          <button
            onClick={triggerRainstormScenario}
            className="p-4 rounded-2xl border border-sky-200 dark:border-sky-900/50 bg-sky-50/50 dark:bg-sky-950/20 hover:bg-sky-50 text-left transition-colors flex items-start gap-3"
          >
            <CloudRain className="w-5 h-5 text-sky-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-sky-900 dark:text-sky-200">
                Simulate Heavy Precipitation
              </div>
              <div className="text-[11px] text-sky-700 dark:text-sky-400 mt-0.5">
                Surges reservoir inflow and triggers stormwater clarifiers
              </div>
            </div>
          </button>

          <button
            onClick={triggerDroughtScenario}
            className="p-4 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20 hover:bg-amber-50 text-left transition-colors flex items-start gap-3"
          >
            <Flame className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                Simulate Summer Drought Demand
              </div>
              <div className="text-[11px] text-amber-700 dark:text-amber-400 mt-0.5">
                Induces 35% higher residential demand and reservoir drawdown
              </div>
            </div>
          </button>

          <button
            onClick={resetAllToDefault}
            className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-750 hover:bg-slate-100 dark:hover:bg-slate-700 text-left transition-colors flex items-start gap-3"
          >
            <RotateCcw className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Reset Baseline System State
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Restores all tanks, pumps, valves and sensors to default
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
