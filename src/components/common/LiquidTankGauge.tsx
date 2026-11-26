import React from 'react';
import { Droplet, ArrowDown, ArrowUp, AlertCircle } from 'lucide-react';
import { TankData } from '../../types/water';
import { useWaterSystem } from '../../context/WaterSystemContext';

interface LiquidTankGaugeProps {
  tank: TankData;
  compact?: boolean;
}

export const LiquidTankGauge: React.FC<LiquidTankGaugeProps> = ({ tank, compact = false }) => {
  const { formatVolume, formatPressure } = useWaterSystem();

  const isLow = tank.levelPercentage <= tank.minSafeLevelPct;
  const isHigh = tank.levelPercentage >= tank.maxSafeLevelPct;

  const statusColor = isLow
    ? 'from-amber-500 to-rose-500'
    : isHigh
    ? 'from-sky-400 to-indigo-600'
    : 'from-sky-400 via-cyan-400 to-teal-500';

  const badgeColor =
    tank.status === 'critical' || isLow
      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
      : tank.status === 'warning'
      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
      : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';

  return (
    <div className="flex flex-col p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-all duration-200">
      {/* Top Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
              {tank.name}
            </h4>
          </div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">
            {tank.zone}
          </span>
        </div>

        <span
          className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${badgeColor}`}
        >
          {tank.status === 'warning' || isLow ? 'ATTENTION' : 'OPTIMAL'}
        </span>
      </div>

      {/* Tank Graphic & Level */}
      <div className="flex items-center gap-4 my-2">
        {/* Animated Water Column Tank Cylinder */}
        <div className="relative w-16 h-28 rounded-xl bg-slate-100 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 overflow-hidden flex-shrink-0 shadow-inner">
          {/* Safe Range Grid Markings */}
          <div className="absolute inset-x-0 top-[10%] border-b border-dashed border-slate-300 dark:border-slate-700 z-10" />
          <div className="absolute inset-x-0 top-[50%] border-b border-slate-200 dark:border-slate-800 z-10" />
          <div className="absolute inset-x-0 bottom-[20%] border-b border-dashed border-slate-300 dark:border-slate-700 z-10" />

          {/* Liquid Fill */}
          <div
            className={`absolute bottom-0 inset-x-0 bg-gradient-to-t ${statusColor} transition-all duration-700 ease-out`}
            style={{ height: `${tank.levelPercentage}%` }}
          >
            {/* Animated Surface Wave */}
            <div className="absolute -top-2 left-0 right-0 h-4 bg-white/30 rounded-[100%] animate-wave opacity-75" />
            <div className="absolute -top-1 left-0 right-0 h-2 bg-cyan-200/40 rounded-[100%] animate-pulse" />
          </div>

          {/* Level percentage overlay on cylinder */}
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <span className="text-xs font-black drop-shadow text-white">
              {tank.levelPercentage}%
            </span>
          </div>
        </div>

        {/* Level Stats & In/Out Flow */}
        <div className="flex-1 space-y-2">
          <div>
            <div className="text-[11px] text-slate-400 dark:text-slate-500">Current Volume</div>
            <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              {formatVolume(tank.currentLevelLiters)}
            </div>
            <div className="text-[10px] text-slate-400">
              Capacity: {formatVolume(tank.capacityLiters)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100 dark:border-slate-700/60 text-[11px]">
            <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <ArrowDown className="w-3 h-3" />
              <span>+{tank.inflowRateLpm} L/m</span>
            </div>
            <div className="flex items-center gap-1 text-sky-600 dark:text-sky-400">
              <ArrowUp className="w-3 h-3" />
              <span>-{tank.outflowRateLpm} L/m</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 font-mono">
        <span>Head: {formatPressure(tank.pressurePsi)}</span>
        <span>Temp: {tank.temperatureC}°C</span>
      </div>
    </div>
  );
};
