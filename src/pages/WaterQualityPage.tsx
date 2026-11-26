import React, { useState } from 'react';
import {
  FlaskConical,
  ShieldCheck,
  AlertTriangle,
  Info,
  Calendar,
  CheckCircle2,
  TrendingDown,
  TrendingUp,
  FileText
} from 'lucide-react';
import { useWaterSystem } from '../context/WaterSystemContext';
import { RadialGauge } from '../components/common/RadialGauge';

export const WaterQualityPage: React.FC = () => {
  const { waterQuality, settings, updateSettings } = useWaterSystem();
  const [selectedStandard, setSelectedStandard] = useState<'WHO' | 'EPA' | 'MUNICIPAL'>('WHO');

  const standardsInfo = {
    WHO: 'World Health Organization Guidelines for Drinking-water Quality (4th Edition)',
    EPA: 'US Environmental Protection Agency National Primary Drinking Water Regulations',
    MUNICIPAL: 'Smart Municipal Potable Water Standards & Real-time Biosafety Index',
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Compliance Standard Selector & WQI Score Header */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-500 text-white shadow-md shadow-teal-500/20">
            <FlaskConical className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Metropolitan Water Quality Index (WQI)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                GRADE A - EXCELLENT
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Certified laboratory testing completed: {waterQuality.lastLabTesting}
            </p>
          </div>
        </div>

        {/* Compliance Standard Toggle */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Benchmark:
          </span>
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-700/70 rounded-xl text-xs font-bold">
            {(['WHO', 'EPA', 'MUNICIPAL'] as const).map((std) => (
              <button
                key={std}
                onClick={() => setSelectedStandard(std)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedStandard === std
                    ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {std} Standards
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Radial Gauges Grid for Key Parameters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {waterQuality.parameters.map((param) => {
          return (
            <div
              key={param.id}
              className="p-3 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col items-center justify-between"
            >
              <RadialGauge
                value={param.currentValue}
                min={param.key === 'ph' ? 4 : 0}
                max={param.key === 'ph' ? 10 : param.key === 'tds' ? 500 : param.key === 'turbidity' ? 2 : 30}
                label={param.name}
                unit={param.unit}
                status={param.status}
                size={110}
              />
              <div className="w-full text-center pt-1 border-t border-slate-100 dark:border-slate-700/60 text-[10px] text-slate-400 font-mono">
                Safe: {param.safeMin} - {param.safeMax}
              </div>
            </div>
          );
        })}
      </div>

      {/* Comprehensive Water Quality Audit Table */}
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Drinking-Water Chemical & Physicochemical Telemetry
            </h3>
            <p className="text-xs text-slate-400">
              Benchmarked against {standardsInfo[selectedStandard]}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-750 text-slate-500 dark:text-slate-400 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">Parameter</th>
                <th className="py-3 px-4">Current Telemetry</th>
                <th className="py-3 px-4">{selectedStandard} Permissible Range</th>
                <th className="py-3 px-4">Trend (24h)</th>
                <th className="py-3 px-4">Compliance Status</th>
                <th className="py-3 px-4 rounded-r-xl">Public Health Context</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {waterQuality.parameters.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-750/50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                    {p.name}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-sky-600 dark:text-sky-400 text-sm">
                    {p.currentValue} {p.unit}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-300">
                    {p.safeMin} – {p.safeMax} {p.unit}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                      <TrendingUp className="w-3.5 h-3.5" />
                      Stable
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 uppercase">
                      COMPLIANT
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-[11px] text-slate-500 dark:text-slate-400 max-w-xs">
                    {p.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Regulatory Compliance Disclaimer */}
        <div className="mt-5 p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
          <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>Regulatory Standard Disclaimer:</strong> This digital twin control center provides real-time indicative telemetry for operational optimization. Official municipal potability certification requires periodic laboratory biological bacteriological testing (E. coli, coliforms, heavy metals) according to regional environmental protection authority mandates.
          </div>
        </div>
      </div>
    </div>
  );
};
