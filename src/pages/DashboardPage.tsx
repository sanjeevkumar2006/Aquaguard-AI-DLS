import React, { useState } from 'react';
import {
  Droplet,
  Database,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Waves,
  Zap,
  Activity,
  CheckCircle2,
  Clock,
  Layers,
  ChevronRight
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { useWaterSystem } from '../context/WaterSystemContext';
import { LiquidTankGauge } from '../components/common/LiquidTankGauge';
import { consumption24hData, weeklyAnalytics } from '../data/initialData';
import { NavigationTab } from '../components/layout/Sidebar';

interface DashboardPageProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const {
    tanks,
    totalDailyConsumptionLiters,
    availableCapacityLiters,
    totalCapacityLiters,
    capacityPercentage,
    waterQuality,
    activeLeakCount,
    waterSavedTodayLiters,
    healthScorePct,
    systemHealth,
    aiInsights,
    applyAIInsight,
    leakAlerts,
    acknowledgeLeak,
    formatVolume,
    zones,
    pumps
  } = useWaterSystem();

  const [timeframe, setTimeframe] = useState<'hourly' | 'weekly'>('hourly');

  const topInsight = aiInsights.find((i) => !i.applied) || aiInsights[0];
  const activePumps = pumps.filter((p) => p.status === 'on').length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* AI Intelligence Spotlight Banner */}
      {topInsight && !topInsight.applied && (
        <div className="relative overflow-hidden p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-sky-600 via-cyan-600 to-indigo-700 text-white shadow-lg shadow-sky-600/20">
          <div className="absolute right-0 top-0 -mt-8 -mr-8 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-white/20 backdrop-blur-md text-white flex-shrink-0 mt-0.5">
                <Sparkles className="w-5 h-5 animate-pulse text-cyan-200" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/25 text-white">
                    AI Recommendation • {topInsight.confidence}% Confidence
                  </span>
                  <span className="text-xs text-cyan-200">
                    Est. Savings: +{formatVolume(topInsight.potentialSavingsLiters)}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold mt-1">
                  {topInsight.title}
                </h3>
                <p className="text-xs text-sky-100 max-w-2xl mt-0.5 leading-relaxed">
                  {topInsight.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <button
                onClick={() => applyAIInsight(topInsight.id)}
                className="flex-1 md:flex-none px-4 py-2 text-xs font-bold bg-white text-sky-800 hover:bg-cyan-50 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-sky-600 fill-sky-600" />
                {topInsight.actionLabel}
              </button>
              <button
                onClick={() => onNavigate('ai-intelligence')}
                className="px-3 py-2 text-xs font-semibold bg-white/15 hover:bg-white/25 text-white rounded-xl transition-colors"
              >
                Inspect AI
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4 Key Performance Indicators (KPIs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* KPI 1: Daily Consumption */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Total Consumption Today
            </span>
            <div className="p-2 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400">
              <Droplet className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {formatVolume(totalDailyConsumptionLiters)}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <ArrowDownRight className="w-4 h-4" />
            <span>3.4% below forecast quota</span>
          </div>
        </div>

        {/* KPI 2: Available Capacity */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Storage Reserve Capacity
            </span>
            <div className="p-2 rounded-xl bg-cyan-50 dark:bg-cyan-950/50 text-cyan-600 dark:text-cyan-400">
              <Database className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {capacityPercentage}%
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              ({formatVolume(availableCapacityLiters)})
            </span>
          </div>
          {/* Capacity Progress Bar */}
          <div className="w-full h-2 mt-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 rounded-full transition-all duration-500"
              style={{ width: `${capacityPercentage}%` }}
            />
          </div>
        </div>

        {/* KPI 3: Water Quality Status */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Water Quality Index
            </span>
            <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {waterQuality.wqiScore}
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              {waterQuality.wqiStatus.toUpperCase()} (WHO)
            </span>
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs text-slate-500 dark:text-slate-400">
            <span>pH: 7.34</span>
            <span>•</span>
            <span>Turbidity: 0.38 NTU</span>
            <span>•</span>
            <span>TDS: 142</span>
          </div>
        </div>

        {/* KPI 4: Water Saved by AI */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">
              AI Water Conservation
            </span>
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-purple-600 dark:text-purple-400">
            {formatVolume(waterSavedTodayLiters)}
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Saved today</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              +$644 USD saved
            </span>
          </div>
        </div>
      </div>

      {/* Main Charts & Digital Twin Gateway */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Consumption & Demand Analytics */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>Water Consumption & Predictive Demand</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400">
                  AI Model: ARIMA-LSTM
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Real-time municipal intake vs AI predicted baseline demand
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-700 rounded-xl text-xs font-medium">
              <button
                onClick={() => setTimeframe('hourly')}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  timeframe === 'hourly'
                    ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                24h Hourly
              </button>
              <button
                onClick={() => setTimeframe('weekly')}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  timeframe === 'weekly'
                    ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                7-Day Weekly
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {timeframe === 'hourly' ? (
                <AreaChart data={consumption24hData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickFormatter={(v) => `${(v / 1000).toFixed(0)}k L`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }}
                    formatter={(val: any) => [`${Number(val).toLocaleString()} L`, '']}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="actual"
                    name="Actual Consumption"
                    stroke="#0ea5e9"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#actualGradient)"
                  />
                  <Area
                    type="monotone"
                    dataKey="predicted"
                    name="AI Forecast Demand"
                    stroke="#a855f7"
                    strokeDasharray="4 4"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#predictedGradient)"
                  />
                </AreaChart>
              ) : (
                <BarChart data={weeklyAnalytics} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v}k L`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="consumption" name="Consumed (kL)" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="saved" name="AI Saved (kL)" fill="#10b981" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="nonRevenueLoss" name="NRW Leakage (kL)" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 1 Col: Quick Digital Twin & System Health Hub */}
        <div className="flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-500" />
                <span>Control Center Health</span>
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                {systemHealth.toUpperCase()}
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-100 dark:border-slate-700">
                <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  <span>IoT Sensor Mesh</span>
                  <span className="text-emerald-600 dark:text-emerald-400">12 / 12 Active (100%)</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-full" />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-100 dark:border-slate-700">
                <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  <span>Pumps & Actuators</span>
                  <span className="text-sky-600 dark:text-sky-400">{activePumps} / {pumps.length} Energized</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-500"
                    style={{ width: `${(activePumps / pumps.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-100 dark:border-slate-700">
                <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">
                  <span>Pipeline Acoustic Health</span>
                  <span className={activeLeakCount > 0 ? 'text-rose-500 font-bold' : 'text-emerald-500'}>
                    {activeLeakCount > 0 ? `${activeLeakCount} Leak Alert` : 'Optimal'}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${activeLeakCount > 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                    style={{ width: `${healthScorePct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Digital Twin Launch Card */}
          <div
            onClick={() => onNavigate('digital-twin')}
            className="p-4 rounded-xl bg-gradient-to-tr from-slate-900 to-sky-950 text-white cursor-pointer hover:border-cyan-500/50 border border-slate-700 transition-all group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                    Digital Twin View
                  </h4>
                  <p className="text-[10px] text-slate-300">
                    Live 3D & 2D Infrastructure Mesh
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Water Tanks Capacity Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Municipal Water Storage Tanks
            </h3>
            <p className="text-xs text-slate-400">
              Live telemetry level gauges with ultrasonic sensing and capacity headroom
            </p>
          </div>
          <button
            onClick={() => onNavigate('smart-controls')}
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
          >
            <span>Manage Valves & Pumps</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tanks.map((tank) => (
            <LiquidTankGauge key={tank.id} tank={tank} />
          ))}
        </div>
      </div>

      {/* Bottom Grid: Zone Distribution & Recent Incidents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Zone Distribution Breakdown */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Zone Water Allocation & Usage
              </h3>
              <p className="text-xs text-slate-400">
                Daily actual vs assigned municipal quota
              </p>
            </div>
            <button
              onClick={() => onNavigate('analytics')}
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              Full Analytics
            </button>
          </div>

          <div className="space-y-3">
            {zones.map((zone) => {
              const pct = Math.round((zone.dailyConsumptionLiters / zone.targetQuotaLiters) * 100);
              const isOver = pct > 100;
              return (
                <div
                  key={zone.zoneId}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-100 dark:border-slate-700/60"
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {zone.zoneName}
                    </span>
                    <span className="font-mono text-slate-600 dark:text-slate-300">
                      {formatVolume(zone.dailyConsumptionLiters)} / {formatVolume(zone.targetQuotaLiters)}
                    </span>
                  </div>

                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOver
                          ? 'bg-rose-500'
                          : pct > 85
                          ? 'bg-amber-500'
                          : 'bg-gradient-to-r from-sky-500 to-cyan-500'
                      }`}
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                    <span>Type: {zone.type.toUpperCase()}</span>
                    <span className={isOver ? 'text-rose-500 font-bold' : 'text-emerald-500 font-semibold'}>
                      {isOver ? `+${(pct - 100).toFixed(1)}% Exceeded` : `${(100 - pct).toFixed(1)}% Under Quota`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live System Alerts Feed */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>Incident & Telemetry Alerts</span>
                  {activeLeakCount > 0 && (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-rose-500 text-white animate-pulse">
                      {activeLeakCount} Active
                    </span>
                  )}
                </h3>
                <p className="text-xs text-slate-400">
                  Critical acoustic detections, pressure dips and sensor flags
                </p>
              </div>
              <button
                onClick={() => onNavigate('alerts')}
                className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                View Center
              </button>
            </div>

            <div className="space-y-3">
              {leakAlerts.slice(0, 3).map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    alert.status === 'active'
                      ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-900/60'
                      : alert.status === 'acknowledged'
                      ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-900/60'
                      : 'bg-slate-50 dark:bg-slate-750 border-slate-200 dark:border-slate-700 opacity-75'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0 ${
                          alert.severity === 'critical'
                            ? 'bg-rose-500 animate-ping'
                            : alert.severity === 'medium'
                            ? 'bg-amber-500'
                            : 'bg-sky-500'
                        }`}
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {alert.title}
                        </h4>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                          {alert.location} • Loss Rate: {alert.waterLossRateLph} L/h
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          Detected: {alert.detectedAt} • Acoustic Confidence: {alert.acousticConfidence}%
                        </p>
                      </div>
                    </div>

                    {alert.status === 'active' ? (
                      <button
                        onClick={() => acknowledgeLeak(alert.id)}
                        className="px-2.5 py-1 text-[11px] font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-lg shadow-xs flex-shrink-0"
                      >
                        Acknowledge
                      </button>
                    ) : (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 uppercase">
                        {alert.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>24/7 Automated Acoustic Correlation Engine</span>
            <span className="font-semibold text-sky-600 dark:text-sky-400">Online</span>
          </div>
        </div>
      </div>
    </div>
  );
};
