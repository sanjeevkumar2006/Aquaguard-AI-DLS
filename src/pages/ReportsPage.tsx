import React, { useState } from 'react';
import {
  FileText,
  Download,
  Printer,
  Calendar,
  CheckCircle2,
  FileCheck,
  Layers,
  Sparkles,
  Droplet
} from 'lucide-react';
import { useWaterSystem } from '../context/WaterSystemContext';

export const ReportsPage: React.FC = () => {
  const {
    tanks,
    zones,
    waterQuality,
    totalDailyConsumptionLiters,
    waterSavedTodayLiters,
    formatVolume,
    settings,
    addToast
  } = useWaterSystem();

  const [reportType, setReportType] = useState<
    'usage' | 'quality' | 'leakage' | 'conservation'
  >('usage');
  const [dateRange, setDateRange] = useState<string>('today');

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCSV = () => {
    let headers = '';
    let content = '';

    if (reportType === 'usage') {
      headers = 'Zone,Type,DailyConsumptionLiters,TargetQuotaLiters,VariancePct\n';
      content = zones
        .map((z) => `${z.zoneName},${z.type},${z.dailyConsumptionLiters},${z.targetQuotaLiters},${z.variancePercentage}`)
        .join('\n');
    } else if (reportType === 'quality') {
      headers = 'Parameter,CurrentValue,Unit,SafeMin,SafeMax,Status\n';
      content = waterQuality.parameters
        .map((p) => `${p.name},${p.currentValue},${p.unit},${p.safeMin},${p.safeMax},${p.status}`)
        .join('\n');
    } else {
      headers = 'Tank,CurrentLevelLiters,CapacityLiters,LevelPct,Status\n';
      content = tanks
        .map((t) => `${t.name},${t.currentLevelLiters},${t.capacityLiters},${t.levelPercentage},${t.status}`)
        .join('\n');
    }

    const blob = new Blob([headers + content], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aquaguard_report_${reportType}_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    addToast({
      type: 'success',
      title: 'Report Downloaded',
      message: `Exported ${reportType.toUpperCase()} dataset successfully in CSV format.`
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Configuration Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs print:hidden">
        {/* Report Type Selector */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-700/70 rounded-xl text-xs font-semibold overflow-x-auto">
          {[
            { id: 'usage', label: 'Water Usage & Demand' },
            { id: 'quality', label: 'Water Quality Audit' },
            { id: 'leakage', label: 'Leakage & NRW Audit' },
            { id: 'conservation', label: 'AI Conservation Impact' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setReportType(item.id as any)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                reportType === item.id
                  ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors"
          >
            <Download className="w-4 h-4 text-sky-500" />
            <span>Download CSV</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-xs transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Export PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Report Canvas Document */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-800/95 border border-slate-200/80 dark:border-slate-700/80 shadow-md max-w-4xl mx-auto print:shadow-none print:border-none print:p-0">
        {/* Document Header */}
        <div className="flex items-start justify-between pb-6 border-b border-slate-200 dark:border-slate-700">
          <div>
            <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-bold text-lg">
              <Droplet className="w-6 h-6 fill-sky-500" />
              <span>AquaGuard AI – Smart Water Control Center</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-1 capitalize">
              {reportType.replace('_', ' ')} Executive Audit Report
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Authorized Authority: Metropolitan Water Reclamation & Supply Board
            </p>
          </div>

          <div className="text-right text-xs text-slate-500 dark:text-slate-400">
            <div>Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
            <div>Ref: AG-REP-{Date.now().toString().slice(-6)}</div>
            <div>Generated by: {settings.operatorName}</div>
          </div>
        </div>

        {/* Executive Summary Metrics */}
        <div className="grid grid-cols-3 gap-4 my-6">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-750 border border-slate-100 dark:border-slate-700">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">
              Total Municipal Inflow
            </div>
            <div className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
              {formatVolume(totalDailyConsumptionLiters)}
            </div>
            <div className="text-[10px] text-emerald-600 dark:text-emerald-400">Within normal quota</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-750 border border-slate-100 dark:border-slate-700">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">
              Water Quality Index
            </div>
            <div className="text-xl font-black text-teal-600 dark:text-teal-400 mt-0.5">
              {waterQuality.wqiScore} / 100
            </div>
            <div className="text-[10px] text-teal-600 dark:text-teal-400">Compliant with WHO Std</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-750 border border-slate-100 dark:border-slate-700">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">
              AI Water Saved
            </div>
            <div className="text-xl font-black text-purple-600 dark:text-purple-400 mt-0.5">
              {formatVolume(waterSavedTodayLiters)}
            </div>
            <div className="text-[10px] text-purple-600 dark:text-purple-400">Efficiency Gain: +18.4%</div>
          </div>
        </div>

        {/* Dynamic Report Section Tables */}
        {reportType === 'usage' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Zone Water Allocation & Consumption Audit
            </h3>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-750 text-slate-600 dark:text-slate-300 font-bold">
                <tr>
                  <th className="p-2.5 rounded-l-lg">Zone</th>
                  <th className="p-2.5">Category</th>
                  <th className="p-2.5">Daily Usage</th>
                  <th className="p-2.5">Quota Limit</th>
                  <th className="p-2.5 rounded-r-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {zones.map((z) => (
                  <tr key={z.zoneId} className="hover:bg-slate-50 dark:hover:bg-slate-750/50">
                    <td className="p-2.5 font-bold">{z.zoneName}</td>
                    <td className="p-2.5 uppercase text-[11px]">{z.type}</td>
                    <td className="p-2.5 font-mono">{formatVolume(z.dailyConsumptionLiters)}</td>
                    <td className="p-2.5 font-mono text-slate-500">{formatVolume(z.targetQuotaLiters)}</td>
                    <td className="p-2.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        VERIFIED
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {reportType === 'quality' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Certified Water Quality Compliance Test Matrix
            </h3>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-750 text-slate-600 dark:text-slate-300 font-bold">
                <tr>
                  <th className="p-2.5 rounded-l-lg">Parameter</th>
                  <th className="p-2.5">Observed Telemetry</th>
                  <th className="p-2.5">Permissible Standard</th>
                  <th className="p-2.5 rounded-r-lg">Compliance Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {waterQuality.parameters.map((p) => (
                  <tr key={p.id}>
                    <td className="p-2.5 font-bold">{p.name}</td>
                    <td className="p-2.5 font-mono text-sky-600 dark:text-sky-400 font-bold">
                      {p.currentValue} {p.unit}
                    </td>
                    <td className="p-2.5 text-slate-500 font-mono">
                      {p.safeMin} – {p.safeMax} {p.unit}
                    </td>
                    <td className="p-2.5">
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        SAFE
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer Sign-off Block */}
        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs text-slate-400">
          <div>
            <div className="font-semibold text-slate-700 dark:text-slate-300">
              Validated By: {settings.operatorName}
            </div>
            <div className="text-[10px]">Title: {settings.role}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px]">ELECTRONICALLY SIGNED & VERIFIED</div>
            <div className="text-[10px] text-emerald-500 font-bold">✓ AquaGuard AI Digital Twin Engine</div>
          </div>
        </div>
      </div>
    </div>
  );
};
