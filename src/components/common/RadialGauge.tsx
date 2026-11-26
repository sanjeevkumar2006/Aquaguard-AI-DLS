import React from 'react';

interface RadialGaugeProps {
  value: number; // e.g. 0-100
  min?: number;
  max?: number;
  label: string;
  unit?: string;
  status?: 'safe' | 'warning' | 'critical';
  size?: number;
}

export const RadialGauge: React.FC<RadialGaugeProps> = ({
  value,
  min = 0,
  max = 100,
  label,
  unit = '',
  status = 'safe',
  size = 130,
}) => {
  const percentage = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  
  // Circumference calculation for strokeDasharray (240 degree arc)
  const radius = 42;
  const arcLength = 2 * Math.PI * radius * (240 / 360);
  const strokeDashoffset = arcLength - (percentage / 100) * arcLength;

  const colorMap = {
    safe: '#10b981', // emerald
    warning: '#f59e0b', // amber
    critical: '#ef4444', // rose
  };

  const strokeColor = colorMap[status];

  return (
    <div className="flex flex-col items-center justify-center p-3">
      <div className="relative" style={{ width: size, height: size * 0.85 }}>
        <svg
          viewBox="0 0 100 85"
          className="w-full h-full transform -rotate-120"
        >
          {/* Background Track Arc */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={arcLength}
            strokeDashoffset="0"
            strokeLinecap="round"
            className="text-slate-200 dark:text-slate-800"
          />

          {/* Active Progress Arc */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="8"
            strokeDasharray={arcLength}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Center Value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
          <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            {value}
          </span>
          {unit && (
            <span className="text-[10px] font-semibold text-slate-400 -mt-1">
              {unit}
            </span>
          )}
        </div>
      </div>

      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-1 text-center">
        {label}
      </span>
      <span
        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mt-1 ${
          status === 'safe'
            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
            : status === 'warning'
            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
            : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
        }`}
      >
        {status}
      </span>
    </div>
  );
};
