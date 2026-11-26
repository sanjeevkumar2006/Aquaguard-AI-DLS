import React, { useState } from 'react';
import {
  BarChart3,
  TrendingDown,
  TrendingUp,
  Download,
  Calendar,
  Layers,
  PieChart as PieIcon,
  Filter,
  DollarSign,
  Droplet
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { useWaterSystem } from '../context/WaterSystemContext';
import { consumption24hData, weeklyAnalytics } from '../data/initialData';

export const AnalyticsPage: React.FC = () => {
  const { zones, formatVolume, waterSavedTodayLiters } = useWaterSystem();
  const [timeRange, setTimeRange] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  const zonePieColors = ['#0284c7', '#06b6d4', '#8b5cf6', '#10b981', '#f59e0b'];

  const zoneDataForPie = zones.map((z) => ({
    name: z.zoneName.split(' ')[0] + ' ' + (z.zoneName.split(' ')[1] || ''),
    value: z.dailyConsumptionLiters,
  }));

  const monthlyTrendData = [
    { month: 'Jan', residential: 42000, industrial: 18000, commercial: 12000, nrwWastage: 7200 },
    { month: 'Feb', residential: 40500, industrial: 17500, commercial: 11800, nrwWastage: 6900 },
    { month: 'Mar', residential: 43200, industrial: 19100, commercial: 12400, nrwWastage: 7100 },
    { month: 'Apr', residential: 44000, industrial: 18900, commercial: 12800, nrwWastage: 6500 },
    { month: 'May', residential: 46800, industrial: 20200, commercial: 13500, nrwWastage: 6200 },
    { month: 'Jun', residential: 49500, industrial: 21500, commercial: 14200, nrwWastage: 5800 },
  ];

  // Download CSV report helper
  const handleExportCSV = () => {
    const headers = 'Time,ActualConsumption(L),Baseline(L),Predicted(L),Industrial(L),Residential(L)\n';
    const rows = consumption24hData
      .map(
        (d) =>
          `${d.time},${d.actual},${d.baseline},${d.predicted},${d.industrial},${d.residential}`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aquaguard_water_analytics_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Toolbar & Filter */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Period:</span>
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-700/70 rounded-xl text-xs font-bold">
            {(['daily', 'weekly', 'monthly'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                  timeRange === r
                    ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-xs transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Export Analytics CSV</span>
        </button>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">
            Residential Water Usage
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            58.2%
          </div>
          <p className="text-[11px] text-slate-400 mt-1">1,460,000 Liters / day</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">
            Industrial / Commercial
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            41.8%
          </div>
          <p className="text-[11px] text-slate-400 mt-1">1,040,000 Liters / day</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">
            Non-Revenue Water (NRW)
          </div>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
            4.8%
          </div>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1">
            Down from 11.2% historical benchmark
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="text-xs text-slate-400 font-semibold uppercase">
            Net Monthly Efficiency
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            +18.4%
          </div>
          <p className="text-[11px] text-slate-400 mt-1">AI Conservation verified</p>
        </div>
      </div>

      {/* Main Multi-Series Area / Bar Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Sector Consumption Trends */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Historical Sector Disaggregation
              </h3>
              <p className="text-xs text-slate-400">
                Residential vs Commercial vs Industrial vs Non-Revenue Water Loss
              </p>
            </div>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {timeRange === 'monthly' ? (
                <BarChart data={monthlyTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k L`} />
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
                  <Bar dataKey="residential" name="Residential" fill="#0284c7" stackId="a" />
                  <Bar dataKey="industrial" name="Industrial" fill="#f59e0b" stackId="a" />
                  <Bar dataKey="commercial" name="Commercial" fill="#8b5cf6" stackId="a" />
                  <Bar dataKey="nrwWastage" name="NRW Leakage" fill="#f43f5e" stackId="a" />
                </BarChart>
              ) : (
                <AreaChart data={consumption24hData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k L`} />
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
                  <Area type="monotone" dataKey="residential" name="Residential" stroke="#0284c7" fill="#0284c7" fillOpacity={0.6} stackId="1" />
                  <Area type="monotone" dataKey="industrial" name="Industrial" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} stackId="1" />
                  <Area type="monotone" dataKey="commercial" name="Commercial" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} stackId="1" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 1 Col: Donut Distribution Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
              Zone Distribution Share
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Municipal supply volume breakdown
            </p>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={zoneDataForPie}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {zoneDataForPie.map((_, idx) => (
                      <Cell key={idx} fill={zonePieColors[idx % zonePieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }}
                    formatter={(val: any) => [`${formatVolume(Number(val))}`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-1.5 mt-2">
              {zones.map((z, idx) => (
                <div key={z.zoneId} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: zonePieColors[idx % zonePieColors.length] }}
                    />
                    <span className="text-slate-600 dark:text-slate-300 truncate max-w-[130px]">
                      {z.zoneName}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
                    {formatVolume(z.dailyConsumptionLiters)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
