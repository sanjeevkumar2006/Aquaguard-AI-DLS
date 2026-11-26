import React, { useState } from 'react';
import {
  Activity,
  Search,
  Filter,
  Wifi,
  Battery,
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  TrendingUp,
  X,
  Gauge,
  Droplet,
  Thermometer,
  Layers
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import { useWaterSystem } from '../context/WaterSystemContext';
import { SensorData } from '../types/water';

export const SensorsPage: React.FC = () => {
  const { sensors, formatPressure, formatFlow } = useWaterSystem();

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [activeModalSensor, setActiveModalSensor] = useState<SensorData | null>(null);

  const filteredSensors = sensors.filter((sensor) => {
    const matchesSearch =
      sensor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sensor.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sensor.zone.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || sensor.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || sensor.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (status: SensorData['status']) => {
    switch (status) {
      case 'critical':
        return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
      case 'warning':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
      case 'offline':
        return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
      case 'normal':
      default:
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
    }
  };

  const getSensorIcon = (type: SensorData['type']) => {
    switch (type) {
      case 'pressure':
        return Gauge;
      case 'flow':
        return Droplet;
      case 'temperature':
        return Thermometer;
      default:
        return Activity;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header and Filter Toolbar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search sensor ID, name, location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-hidden"
          >
            <option value="all">All Telemetry Types</option>
            <option value="pressure">Pressure (PSI)</option>
            <option value="flow">Flow Rate (L/min)</option>
            <option value="level">Level (%)</option>
            <option value="ph">pH Balance</option>
            <option value="turbidity">Turbidity (NTU)</option>
            <option value="tds">TDS (ppm)</option>
            <option value="temperature">Temperature (°C)</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-hidden"
          >
            <option value="all">All Statuses</option>
            <option value="normal">Normal</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>

      {/* Sensor Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredSensors.map((sensor) => {
          const Icon = getSensorIcon(sensor.type);
          const safePct =
            Math.max(
              0,
              Math.min(
                100,
                ((sensor.reading - sensor.minSafe) / (sensor.maxSafe - sensor.minSafe)) * 100
              )
            );

          return (
            <div
              key={sensor.id}
              onClick={() => setActiveModalSensor(sensor)}
              className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md cursor-pointer transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {sensor.id}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[150px]">
                        {sensor.name}
                      </h4>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-full border uppercase ${getStatusBadge(
                      sensor.status
                    )}`}
                  >
                    {sensor.status}
                  </span>
                </div>

                {/* Main Reading */}
                <div className="my-3">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                      {sensor.reading}
                    </span>
                    <span className="text-xs font-bold text-slate-400 font-mono">
                      {sensor.unit}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5 truncate">
                    Safe Range: {sensor.minSafe} - {sensor.maxSafe} {sensor.unit}
                  </div>
                </div>

                {/* Safe Range Bar Indicator */}
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-3">
                  <div
                    className={`h-full transition-all duration-500 ${
                      sensor.status === 'critical'
                        ? 'bg-rose-500'
                        : sensor.status === 'warning'
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${safePct}%` }}
                  />
                </div>

                {/* Mini Sparkline Chart */}
                <div className="h-14 w-full -mx-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={sensor.history} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke={sensor.status === 'critical' ? '#f43f5e' : '#0ea5e9'}
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Bottom Metadata */}
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
                <span className="truncate max-w-[120px]">{sensor.location}</span>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-0.5">
                    <Battery className="w-3 h-3 text-emerald-500" />
                    {sensor.batteryPct}%
                  </span>
                  <span className="flex items-center gap-0.5">
                    <Wifi className="w-3 h-3 text-sky-500" />
                    {sensor.signalStrength}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sensor Detail Inspection Modal */}
      {activeModalSensor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-2xl p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setActiveModalSensor(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-start gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400">
                  {activeModalSensor.id} • {activeModalSensor.zone}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {activeModalSensor.name}
                </h3>
                <p className="text-xs text-slate-400">{activeModalSensor.location}</p>
              </div>
            </div>

            {/* Live Reading Callout */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 mb-5">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Live Value</div>
                <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                  {activeModalSensor.reading} {activeModalSensor.unit}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Safe Thresholds</div>
                <div className="text-sm font-bold text-slate-700 dark:text-slate-300 mt-1">
                  {activeModalSensor.minSafe} – {activeModalSensor.maxSafe} {activeModalSensor.unit}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Hardware Status</div>
                <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  Battery {activeModalSensor.batteryPct}% • RSSI {activeModalSensor.signalStrength}%
                </div>
              </div>
            </div>

            {/* 24-Hour Telemetry Curve */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                24-Hour Telemetry Trend Line
              </h4>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activeModalSensor.history} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                    <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                    <YAxis
                      stroke="#94a3b8"
                      fontSize={11}
                      domain={['auto', 'auto']}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        borderColor: '#334155',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '12px'
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      name={`${activeModalSensor.unit}`}
                      stroke="#0284c7"
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#0284c7' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Telemetry Protocol: MQTT over TLS 1.3 (Simulated)</span>
              <button
                onClick={() => setActiveModalSensor(null)}
                className="px-4 py-2 text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 rounded-xl"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
