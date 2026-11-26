import React, { useState } from 'react';
import {
  Layers,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ShieldAlert,
  Droplet,
  Gauge,
  Activity,
  Zap,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Info,
  Maximize2,
  Minimize2,
  Eye,
  SlidersHorizontal,
  Flame,
  X
} from 'lucide-react';
import { useWaterSystem } from '../context/WaterSystemContext';
import { DigitalTwinNode, DigitalTwinPipe } from '../types/water';

export const DigitalTwinPage: React.FC = () => {
  const {
    twinNodes,
    twinPipes,
    sensors,
    valves,
    pumps,
    setValvePercentage,
    togglePump,
    formatPressure,
    formatFlow,
    formatVolume,
    isSimulating
  } = useWaterSystem();

  const [selectedNode, setSelectedNode] = useState<DigitalTwinNode | null>(twinNodes[0]);
  const [selectedPipe, setSelectedPipe] = useState<DigitalTwinPipe | null>(null);
  const [viewMode, setViewMode] = useState<'flow' | 'pressure' | 'sensors' | 'isometric'>('flow');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showSensorOverlays, setShowSensorOverlays] = useState<boolean>(true);

  // Zoom handlers
  const handleZoomIn = () => setZoomLevel((z) => Math.min(1.6, z + 0.15));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(0.7, z - 0.15));
  const handleZoomReset = () => setZoomLevel(1);

  // Status color mappings
  const getStatusColor = (status: 'normal' | 'warning' | 'critical' | 'offline') => {
    switch (status) {
      case 'critical':
        return '#f43f5e'; // rose-500
      case 'warning':
        return '#f59e0b'; // amber-500
      case 'offline':
        return '#94a3b8'; // slate-400
      case 'normal':
      default:
        return '#06b6d4'; // cyan-500
    }
  };

  const getPipeStrokeColor = (pipe: DigitalTwinPipe) => {
    if (pipe.hasLeak) return '#f43f5e';
    if (viewMode === 'pressure') {
      if (pipe.pressurePsi > 80) return '#a855f7'; // high pressure purple
      if (pipe.pressurePsi > 60) return '#0ea5e9'; // normal pressure sky
      return '#f59e0b'; // low pressure amber
    }
    return pipe.status === 'warning' ? '#f59e0b' : '#38bdf8';
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
        {/* Layer View Mode Toggles */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-700/70 rounded-xl text-xs font-semibold">
          <button
            onClick={() => setViewMode('flow')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              viewMode === 'flow'
                ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Droplet className="w-3.5 h-3.5" />
            <span>Water Flow Velocity</span>
          </button>

          <button
            onClick={() => setViewMode('pressure')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              viewMode === 'pressure'
                ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>Pressure Gradient</span>
          </button>

          <button
            onClick={() => setViewMode('isometric')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              viewMode === 'isometric'
                ? 'bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>3D Isometric Angle</span>
          </button>
        </div>

        {/* Zoom & Sensor Overlay Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSensorOverlays(!showSensorOverlays)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
              showSensorOverlays
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-500 border-transparent'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>IoT Sensors: {showSensorOverlays ? 'Visible' : 'Hidden'}</span>
          </button>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/70 p-1 rounded-xl">
            <button
              onClick={handleZoomIn}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"
              title="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono px-1 font-semibold text-slate-500">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={handleZoomOut}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"
              title="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={handleZoomReset}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"
              title="Reset view"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Digital Twin Canvas & Inspection Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Visualizer Canvas (3 cols) */}
        <div className="lg:col-span-3 relative h-[620px] rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl flex flex-col justify-between">
          {/* Subtle Grid Background */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, #0284c7 1px, transparent 0)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Canvas Header Tag */}
          <div className="relative z-10 flex items-center justify-between p-4 bg-slate-900/60 backdrop-blur-md border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500" />
              </span>
              <div>
                <h3 className="text-xs font-bold text-white tracking-wide uppercase">
                  Municipal Digital Twin Simulator
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">
                  Active Pipelines: 11 | Nodes: 12 | Telemetry: 100Hz
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                <span className="text-slate-300 text-[11px]">Normal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="text-slate-300 text-[11px]">Warning</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                <span className="text-slate-300 text-[11px]">Leak Alert</span>
              </div>
            </div>
          </div>

          {/* Interactive SVG Diagram Area */}
          <div className="relative flex-1 w-full h-full overflow-hidden flex items-center justify-center p-4">
            <div
              className={`w-full h-full max-w-5xl transition-transform duration-300 ease-out origin-center ${
                viewMode === 'isometric' ? 'transform rotate-x-12 -rotate-z-2 scale-95' : ''
              }`}
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <svg
                viewBox="0 0 1000 600"
                className="w-full h-full select-none"
              >
                {/* SVG Definitions for Glows & Pipe Gradients */}
                <defs>
                  <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <filter id="leakGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <linearGradient id="pipeNormalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0284c7" />
                    <stop offset="50%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                  <linearGradient id="pipeLeakGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f43f5e" />
                    <stop offset="50%" stopColor="#fb7185" />
                    <stop offset="100%" stopColor="#f43f5e" />
                  </linearGradient>
                </defs>

                {/* 1. Render Pipelines (Edges) */}
                {twinPipes.map((pipe) => {
                  const source = twinNodes.find((n) => n.id === pipe.sourceId);
                  const target = twinNodes.find((n) => n.id === pipe.targetId);
                  if (!source || !target) return null;

                  const x1 = (source.x / 100) * 1000;
                  const y1 = (source.y / 100) * 600;
                  const x2 = (target.x / 100) * 1000;
                  const y2 = (target.y / 100) * 600;

                  const isSelected = selectedPipe?.id === pipe.id;
                  const strokeColor = getPipeStrokeColor(pipe);

                  // Calculate midpoint for telemetry tag
                  const midX = (x1 + x2) / 2;
                  const midY = (y1 + y2) / 2;

                  return (
                    <g
                      key={pipe.id}
                      className="cursor-pointer group"
                      onClick={() => {
                        setSelectedPipe(pipe);
                        setSelectedNode(null);
                      }}
                    >
                      {/* Pipe Outer Wall Tube */}
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#1e293b"
                        strokeWidth={pipe.diameterMm > 700 ? 16 : 12}
                        strokeLinecap="round"
                      />

                      {/* Pipe Flow Core */}
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={strokeColor}
                        strokeWidth={pipe.diameterMm > 700 ? 10 : 7}
                        strokeOpacity={isSelected ? 1 : 0.85}
                        strokeLinecap="round"
                        filter={pipe.hasLeak ? 'url(#leakGlow)' : 'url(#cyanGlow)'}
                      />

                      {/* Flowing Water Particles (Animated dashed overlay) */}
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#ffffff"
                        strokeWidth={pipe.diameterMm > 700 ? 4 : 2.5}
                        strokeOpacity={0.7}
                        strokeLinecap="round"
                        className={pipe.hasLeak ? 'animate-pipe-flow-fast' : 'animate-pipe-flow'}
                      />

                      {/* Leak Marker if Active */}
                      {pipe.hasLeak && (
                        <g transform={`translate(${midX}, ${midY})`}>
                          <circle r="18" fill="rgba(244, 63, 94, 0.25)" className="animate-ping" />
                          <circle r="10" fill="#f43f5e" />
                          <text
                            y="4"
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="10"
                            fontWeight="bold"
                          >
                            !
                          </text>
                        </g>
                      )}

                      {/* Small Flow / Pressure pill along pipe */}
                      <g
                        transform={`translate(${midX}, ${midY - 12})`}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <rect
                          x="-35"
                          y="-10"
                          width="70"
                          height="20"
                          rx="6"
                          fill="#0f172a"
                          stroke="#38bdf8"
                          strokeWidth="1"
                        />
                        <text
                          y="4"
                          textAnchor="middle"
                          fill="#38bdf8"
                          fontSize="9"
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          {pipe.flowRateLpm} L/m
                        </text>
                      </g>
                    </g>
                  );
                })}

                {/* 2. Render Infrastructure Nodes */}
                {twinNodes.map((node) => {
                  const cx = (node.x / 100) * 1000;
                  const cy = (node.y / 100) * 600;
                  const isSelected = selectedNode?.id === node.id;
                  const statusColor = getStatusColor(node.status);

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${cx}, ${cy})`}
                      className="cursor-pointer group"
                      onClick={() => {
                        setSelectedNode(node);
                        setSelectedPipe(null);
                      }}
                    >
                      {/* Selection Aura */}
                      {isSelected && (
                        <circle
                          r="34"
                          fill="none"
                          stroke="#38bdf8"
                          strokeWidth="2"
                          strokeDasharray="4 4"
                          className="animate-spin"
                          style={{ animationDuration: '8s' }}
                        />
                      )}

                      {/* Outer Pulse for Warning or Critical */}
                      {node.status === 'critical' && (
                        <circle
                          r="30"
                          fill="none"
                          stroke="#f43f5e"
                          strokeWidth="2"
                          className="animate-ping"
                        />
                      )}

                      {/* Node Base Circle */}
                      <circle
                        r="24"
                        fill="#0f172a"
                        stroke={statusColor}
                        strokeWidth="3.5"
                        filter="url(#cyanGlow)"
                      />

                      {/* Node Type Icon / Glyph */}
                      {node.type === 'reservoir' && (
                        <path
                          d="M-8 -6 C -4 -12, 4 -12, 8 -6 C 12 0, 0 10, 0 10 C 0 10, -12 0, -8 -6 Z"
                          fill="#38bdf8"
                        />
                      )}

                      {node.type === 'treatment' && (
                        <g fill="#2dd4bf">
                          <rect x="-8" y="-8" width="16" height="16" rx="3" />
                          <circle cx="0" cy="0" r="3" fill="#0f172a" />
                        </g>
                      )}

                      {node.type === 'tank' && (
                        <g fill="#38bdf8">
                          <rect x="-8" y="-10" width="16" height="20" rx="4" />
                          <line x1="-8" y1="2" x2="8" y2="2" stroke="#0f172a" strokeWidth="2" />
                        </g>
                      )}

                      {node.type === 'pump' && (
                        <circle cx="0" cy="0" r="8" fill="#a855f7" />
                      )}

                      {node.type === 'valve' && (
                        <polygon
                          points="-8,-8 8,8 8,-8 -8,8"
                          fill={node.status === 'critical' ? '#f43f5e' : '#f59e0b'}
                        />
                      )}

                      {node.type.startsWith('zone') && (
                        <g fill={node.type.includes('ind') ? '#f59e0b' : '#10b981'}>
                          <circle cx="0" cy="0" r="10" />
                          <circle cx="0" cy="0" r="4" fill="#0f172a" />
                        </g>
                      )}

                      {/* Node Label Below */}
                      <rect
                        x="-70"
                        y="32"
                        width="140"
                        height="20"
                        rx="6"
                        fill="#020617"
                        stroke="#1e293b"
                        strokeWidth="1"
                        className="group-hover:stroke-cyan-500/80 transition-colors"
                      />
                      <text
                        x="0"
                        y="46"
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="10"
                        fontWeight="600"
                      >
                        {node.label}
                      </text>

                      {/* Live Metric Tag Under Label */}
                      <text
                        x="0"
                        y="64"
                        textAnchor="middle"
                        fill={statusColor}
                        fontSize="9"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {node.value}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Bottom Telemetry Legend Ticker */}
          <div className="relative z-10 px-4 py-2.5 bg-slate-900/80 backdrop-blur-md border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-4">
              <span>Main Intake: <strong className="text-white">Crystal Lake</strong></span>
              <span>Treatment Effluent: <strong className="text-emerald-400">94.8 WQI</strong></span>
              <span>Active Leaks: <strong className="text-rose-400">1 (Sector 4)</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Simulated Twin Synced</span>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Live Inspector Panel */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between space-y-4">
          {selectedNode ? (
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    Component Telemetry
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {selectedNode.label}
                  </h3>
                  <p className="text-xs text-slate-400">{selectedNode.zone}</p>
                </div>

                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                    selectedNode.status === 'critical'
                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 animate-pulse'
                      : selectedNode.status === 'warning'
                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                      : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                  }`}
                >
                  {selectedNode.status.toUpperCase()}
                </span>
              </div>

              {/* Status & Live Metrics */}
              <div className="space-y-2.5">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-100 dark:border-slate-700">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    Primary Operational Metric
                  </div>
                  <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                    {selectedNode.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Parameter: {selectedNode.metric}
                  </div>
                </div>

                {/* Specific controls if this is a valve or pump */}
                {selectedNode.id === 'node-valve-ind' && (
                  <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-300">
                      <ShieldAlert className="w-4 h-4 text-rose-500" />
                      <span>Industrial Isolation Valve ISO-V06</span>
                    </div>
                    <p className="text-[11px] text-rose-600 dark:text-rose-400">
                      Critical leak detected downstream. Closing this valve stops the 3,200 L/h water loss.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => setValvePercentage('valve-iso-06', 0)}
                        className="w-full py-2 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs transition-colors"
                      >
                        Isolate Valve (0% Closed)
                      </button>
                    </div>
                  </div>
                )}

                {selectedNode.id === 'node-pump-raw' && (
                  <div className="p-3.5 rounded-xl bg-sky-50 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900/50 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-sky-900 dark:text-sky-200">
                      <span>Raw Water Intake Pump 01</span>
                      <span className="text-emerald-500">Energized</span>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => togglePump('pump-p1')}
                        className="w-full py-2 text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-xs transition-colors"
                      >
                        Toggle Pump Power
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Connected Sensors in this Zone */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                  Zone Telemetry Sensors
                </h4>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {sensors
                    .filter((s) => s.zone === selectedNode.zone || selectedNode.zone.includes(s.zone.split(' ')[0]))
                    .slice(0, 3)
                    .map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-750 text-xs"
                      >
                        <span className="text-slate-600 dark:text-slate-300 font-medium truncate max-w-[140px]">
                          {s.name}
                        </span>
                        <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
                          {s.reading} {s.unit}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ) : selectedPipe ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    Conduit Telemetry
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    Pipeline Segment {selectedPipe.id}
                  </h3>
                  <p className="text-xs text-slate-400">Diameter: {selectedPipe.diameterMm} mm</p>
                </div>

                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                    selectedPipe.hasLeak
                      ? 'bg-rose-500 text-white animate-pulse'
                      : 'bg-emerald-500/10 text-emerald-500'
                  }`}
                >
                  {selectedPipe.hasLeak ? 'RUPTURE' : 'OPTIMAL'}
                </span>
              </div>

              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-750">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Flow Rate</div>
                  <div className="text-xl font-black text-slate-900 dark:text-white">
                    {formatFlow(selectedPipe.flowRateLpm)}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-750">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Hydrostatic Pressure</div>
                  <div className="text-xl font-black text-slate-900 dark:text-white">
                    {formatPressure(selectedPipe.pressurePsi)}
                  </div>
                </div>
              </div>

              {selectedPipe.hasLeak && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-300 dark:border-rose-900/60 text-xs text-rose-700 dark:text-rose-300">
                  <p className="font-bold">Acoustic Leak Detection Confirmed</p>
                  <p className="text-[11px] mt-1 text-rose-600 dark:text-rose-400">
                    Significant flow differential and localized ground acoustic signature detected.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="py-12 text-center text-xs text-slate-400">
              Click any infrastructure node or pipeline to inspect live telemetry.
            </div>
          )}

          <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40 text-[11px] text-sky-800 dark:text-sky-300">
            <strong>Interactive Tip:</strong> Click any pump or valve in the schematic to trigger actuators or test emergency isolation.
          </div>
        </div>
      </div>
    </div>
  );
};
