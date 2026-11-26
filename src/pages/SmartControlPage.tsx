import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Power,
  RotateCw,
  Clock,
  ShieldAlert,
  Zap,
  Gauge,
  CheckCircle2,
  AlertTriangle,
  Info
} from 'lucide-react';
import { useWaterSystem } from '../context/WaterSystemContext';
import { ConfirmationModal } from '../components/common/ConfirmationModal';

export const SmartControlPage: React.FC = () => {
  const {
    pumps,
    valves,
    togglePump,
    setPumpMode,
    setValvePercentage,
    setValveMode,
    formatFlow,
    formatPressure
  } = useWaterSystem();

  const [modalOpen, setModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<{
    type: 'pump' | 'valve';
    id: string;
    title: string;
    message: string;
    actionLabel: string;
    actionVariant: 'danger' | 'warning' | 'primary';
    execute: () => void;
  } | null>(null);

  const handlePumpClick = (pumpId: string) => {
    const pump = pumps.find((p) => p.id === pumpId);
    if (!pump) return;

    const willTurnOff = pump.status === 'on';
    setPendingAction({
      type: 'pump',
      id: pumpId,
      title: willTurnOff ? `Confirm Pump Power Down: ${pump.name}` : `Confirm Pump Energization: ${pump.name}`,
      message: willTurnOff
        ? `Powering down this pump will reduce discharge header flow by ${pump.flowRateLpm} L/min and affect downstream elevated tanks. Operating in simulation mode.`
        : `Spinning up this high-capacity pump will draw ${pump.powerKw || 120} kW and ramp flow to ${pump.targetFlowRateLpm} L/min. Operating in simulation mode.`,
      actionLabel: willTurnOff ? 'De-energize Pump' : 'Energize Pump',
      actionVariant: willTurnOff ? 'warning' : 'primary',
      execute: () => togglePump(pumpId),
    });
    setModalOpen(true);
  };

  const handleValveSlider = (valveId: string, percentage: number) => {
    setValvePercentage(valveId, percentage);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Simulation Safety Banner */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
        <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong>Simulation Mode Active:</strong> All pump toggles and valve adjustments in this console execute within the digital twin hydraulic physics engine. Physical PLC/SCADA commands are simulated safely with confirmation prompts.
        </div>
      </div>

      {/* Pumps Control Matrix */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Pump Stations & High-Lift Actuators
            </h3>
            <p className="text-xs text-slate-400">
              Live power, RPM, flow rates, and manual/auto telemetry modes
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pumps.map((pump) => {
            const isOn = pump.status === 'on';
            const isFault = pump.status === 'fault';

            return (
              <div
                key={pump.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {pump.station}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {pump.name}
                      </h4>
                      <p className="text-[11px] text-slate-400">{pump.location}</p>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full uppercase ${
                        isFault
                          ? 'bg-rose-500 text-white animate-pulse'
                          : isOn
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {pump.status}
                    </span>
                  </div>

                  {/* Telemetry Stats */}
                  <div className="grid grid-cols-2 gap-2 my-3 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-750">
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Flow Rate</div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        {formatFlow(pump.flowRateLpm)}
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-750">
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Power Load</div>
                      <div className="text-sm font-bold text-sky-600 dark:text-sky-400 mt-0.5">
                        {pump.powerKw} kW
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-750">
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Speed (RPM)</div>
                      <div className="text-sm font-mono font-bold text-slate-700 dark:text-slate-200 mt-0.5">
                        {pump.rpm}
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-750">
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">Health Score</div>
                      <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                        {pump.healthScore}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Controls */}
                <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-700/60">
                  <select
                    value={pump.mode}
                    onChange={(e) => setPumpMode(pump.id, e.target.value as any)}
                    className="flex-1 py-1.5 px-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold"
                  >
                    <option value="auto">Auto (SCADA)</option>
                    <option value="manual">Manual Override</option>
                    <option value="scheduled">Scheduled</option>
                  </select>

                  <button
                    onClick={() => handlePumpClick(pump.id)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-xs ${
                      isOn
                        ? 'bg-rose-500 hover:bg-rose-600 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                  >
                    <Power className="w-3.5 h-3.5" />
                    <span>{isOn ? 'Stop' : 'Start'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Motorized Valve Matrix */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Motorized Valves & Pressure Regulators
            </h3>
            <p className="text-xs text-slate-400">
              Interactive 0-100% positioners, upstream/downstream pressure drops
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {valves.map((valve) => {
            return (
              <div
                key={valve.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {valve.zone}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[140px]">
                        {valve.name}
                      </h4>
                    </div>

                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase ${
                        valve.status === 'open'
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : valve.status === 'closed'
                          ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                          : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {valve.openPercentage}% {valve.status}
                    </span>
                  </div>

                  {/* Slider Control */}
                  <div className="my-3 space-y-1">
                    <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
                      <span>Throttle Setting</span>
                      <span>{valve.openPercentage}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={valve.openPercentage}
                      onChange={(e) => handleValveSlider(valve.id, Number(e.target.value))}
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                  </div>

                  {/* Pressure Drops */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 dark:text-slate-400 p-2 rounded-xl bg-slate-50 dark:bg-slate-750">
                    <div>Upstream: <strong className="text-slate-800 dark:text-slate-200">{formatPressure(valve.pressureUpstreamPsi)}</strong></div>
                    <div>Downstream: <strong className="text-slate-800 dark:text-slate-200">{formatPressure(valve.pressureDownstreamPsi)}</strong></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                  <span>Last Actuated: {valve.lastChanged}</span>
                  <button
                    onClick={() => handleValveSlider(valve.id, valve.openPercentage === 0 ? 100 : 0)}
                    className="font-bold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    {valve.openPercentage === 0 ? 'Full Open' : 'Full Close'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirmation Modal */}
      {pendingAction && (
        <ConfirmationModal
          isOpen={modalOpen}
          title={pendingAction.title}
          message={pendingAction.message}
          actionLabel={pendingAction.actionLabel}
          actionVariant={pendingAction.actionVariant}
          onConfirm={pendingAction.execute}
          onCancel={() => {
            setModalOpen(false);
            setPendingAction(null);
          }}
        />
      )}
    </div>
  );
};
