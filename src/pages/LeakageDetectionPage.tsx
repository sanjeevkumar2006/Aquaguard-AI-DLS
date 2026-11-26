import React, { useState } from 'react';
import {
  ShieldAlert,
  Droplet,
  Activity,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Flame,
  Wrench,
  Sliders,
  DollarSign,
  Radio,
  FileCheck
} from 'lucide-react';
import { useWaterSystem } from '../context/WaterSystemContext';
import { LeakAlert } from '../types/water';

export const LeakageDetectionPage: React.FC = () => {
  const {
    leakAlerts,
    acknowledgeLeak,
    resolveLeak,
    isolateValveForLeak,
    injectLeakScenario,
    healthScorePct,
    formatVolume
  } = useWaterSystem();

  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedLeak, setSelectedLeak] = useState<LeakAlert | null>(
    leakAlerts.find((l) => l.status === 'active') || leakAlerts[0]
  );

  const filteredAlerts = leakAlerts.filter((l) => {
    if (filterStatus === 'all') return true;
    return l.status === filterStatus;
  });

  const activeLeaks = leakAlerts.filter((l) => l.status === 'active');
  const totalWaterLossRate = activeLeaks.reduce((acc, l) => acc + l.waterLossRateLph, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Pipeline Health & Loss Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Pipeline Network Integrity
            </span>
            <Activity className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {healthScorePct}% Healthy
          </div>
          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mt-3">
            <div
              className={`h-full ${
                healthScorePct > 80 ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
              style={{ width: `${healthScorePct}%` }}
            />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Active Water Loss Rate
            </span>
            <Droplet className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400">
            {totalWaterLossRate.toLocaleString()} L/hour
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {activeLeaks.length} confirmed ruptured or weeping segment(s)
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Simulation Scenario
            </span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Simulate emergency pipeline fracture to test response workflows
          </p>
          <button
            onClick={injectLeakScenario}
            className="mt-2 w-full py-2 px-3 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <ShieldAlert className="w-4 h-4" />
            Inject Simulated Pipe Rupture
          </button>
        </div>
      </div>

      {/* Main Leakage Incident Management Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Incident Feed */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>Pipeline Acoustic Detections</span>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                {filteredAlerts.length} Total
              </span>
            </h3>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-700/70 rounded-xl text-xs font-semibold">
              {['all', 'active', 'acknowledged', 'resolved'].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-3 py-1 rounded-lg capitalize transition-colors ${
                    filterStatus === st
                      ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredAlerts.map((leak) => {
              const isSelected = selectedLeak?.id === leak.id;
              return (
                <div
                  key={leak.id}
                  onClick={() => setSelectedLeak(leak)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'border-sky-500 ring-2 ring-sky-500/20 bg-sky-50/20 dark:bg-sky-950/20'
                      : 'border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800/90 hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          leak.status === 'active'
                            ? 'bg-rose-500 animate-ping'
                            : leak.status === 'acknowledged'
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                      />
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {leak.id}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase ${
                          leak.severity === 'critical'
                            ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {leak.severity}
                      </span>
                    </div>

                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {leak.detectedAt}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                    {leak.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Location: {leak.location} ({leak.zone})
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
                      <span>Loss Rate: <strong className="text-rose-600 dark:text-rose-400">{leak.waterLossRateLph} L/h</strong></span>
                      <span>Confidence: <strong className="text-sky-600 dark:text-sky-400">{leak.acousticConfidence}%</strong></span>
                    </div>

                    <div className="flex items-center gap-2">
                      {leak.status === 'active' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            acknowledgeLeak(leak.id);
                          }}
                          className="px-3 py-1 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors"
                        >
                          Acknowledge
                        </button>
                      )}
                      {leak.status !== 'resolved' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            isolateValveForLeak(leak.id);
                          }}
                          className="px-3 py-1 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-lg shadow-xs transition-colors"
                        >
                          Isolate Valve Now
                        </button>
                      )}
                      {leak.status === 'resolved' && (
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" />
                          Resolved
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Selected Incident Acoustic Correlation & Rapid Isolation */}
        {selectedLeak && (
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-start justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    Acoustic Correlation Analysis
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {selectedLeak.pipelineName}
                  </h3>
                  <p className="text-xs text-slate-400">{selectedLeak.location}</p>
                </div>

                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase ${
                    selectedLeak.status === 'resolved'
                      ? 'bg-emerald-500/10 text-emerald-500'
                      : 'bg-rose-500 text-white animate-pulse'
                  }`}
                >
                  {selectedLeak.status}
                </span>
              </div>

              {/* Water Loss & Hydraulic Stats */}
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-750">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    Estimated Water Loss
                  </div>
                  <div className="text-xl font-black text-rose-600 dark:text-rose-400">
                    {formatVolume(selectedLeak.estimatedTotalLossLiters)}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Current rate: {selectedLeak.waterLossRateLph} L/hour
                  </div>
                </div>

                {/* Acoustic Spectrogram Waveform representation */}
                <div className="p-3 rounded-xl bg-slate-900 text-white space-y-2">
                  <div className="flex justify-between items-center text-[10px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                      Piezo Acoustic FFT Spectrogram
                    </span>
                    <span className="font-mono text-cyan-400">{selectedLeak.acousticConfidence}% match</span>
                  </div>

                  {/* Frequency bars visualizer */}
                  <div className="flex items-end gap-1 h-12 pt-2">
                    {[40, 65, 80, 95, 70, 50, 85, 90, 60, 45, 75, 88, 55, 30].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-sky-500 to-rose-500 rounded-t-sm"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Recommended Action Box */}
              <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 text-xs">
                <h5 className="font-bold text-amber-900 dark:text-amber-200 mb-1 flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-amber-600" />
                  Prescribed Containment Protocol:
                </h5>
                <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
                  {selectedLeak.recommendedAction}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700/60">
              {selectedLeak.status !== 'resolved' ? (
                <>
                  <button
                    onClick={() => isolateValveForLeak(selectedLeak.id)}
                    className="w-full py-2.5 px-4 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                  >
                    <Sliders className="w-4 h-4" />
                    Automate Valve Isolation ({selectedLeak.isolationValveId})
                  </button>

                  <button
                    onClick={() => resolveLeak(selectedLeak.id)}
                    className="w-full py-2 px-4 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Repaired & Clear Alert
                  </button>
                </>
              ) : (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 text-xs text-center font-bold">
                  Conduit Repaired & Telemetry Restored
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
