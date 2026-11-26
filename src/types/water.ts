export type SystemHealthStatus = 'optimal' | 'warning' | 'degraded' | 'critical';
export type ComponentStatus = 'normal' | 'warning' | 'critical' | 'offline';
export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low' | 'info';
export type AlertCategory = 'leakage' | 'tank_level' | 'abnormal_pressure' | 'water_quality' | 'sensor_offline' | 'system_health';
export type ControlMode = 'auto' | 'manual' | 'scheduled';
export type PumpStatus = 'on' | 'off' | 'standby' | 'fault';
export type ValveStatus = 'open' | 'closed' | 'throttled';
export type UnitSystem = 'metric' | 'imperial';

export interface TankData {
  id: string;
  name: string;
  type: 'reservoir' | 'elevated' | 'underground' | 'buffer';
  capacityLiters: number;
  currentLevelLiters: number;
  levelPercentage: number;
  status: ComponentStatus;
  zone: string;
  pressurePsi: number;
  temperatureC: number;
  inflowRateLpm: number;
  outflowRateLpm: number;
  maxSafeLevelPct: number;
  minSafeLevelPct: number;
  lastRefill: string;
}

export interface SensorData {
  id: string;
  name: string;
  type: 'level' | 'flow' | 'pressure' | 'ph' | 'turbidity' | 'temperature' | 'tds' | 'dissolved_oxygen';
  reading: number;
  unit: string;
  minSafe: number;
  maxSafe: number;
  status: ComponentStatus;
  zone: string;
  location: string;
  batteryPct: number;
  signalStrength: number; // 0-100%
  lastUpdated: string;
  history: Array<{ time: string; value: number }>;
}

export interface LeakAlert {
  id: string;
  title: string;
  pipelineId: string;
  pipelineName: string;
  location: string;
  zone: string;
  severity: AlertSeverity;
  category: AlertCategory;
  waterLossRateLph: number;
  estimatedTotalLossLiters: number;
  detectedAt: string;
  status: 'active' | 'acknowledged' | 'resolved';
  acousticConfidence: number; // percentage
  isolationValveId: string;
  recommendedAction: string;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
}

export interface PumpData {
  id: string;
  name: string;
  location: string;
  station: string;
  status: PumpStatus;
  flowRateLpm: number;
  targetFlowRateLpm: number;
  powerKw: number;
  rpm: number;
  vibrationMmS: number;
  temperatureC: number;
  mode: ControlMode;
  healthScore: number; // 0-100%
  hoursActive: number;
}

export interface ValveData {
  id: string;
  name: string;
  pipelineId: string;
  zone: string;
  status: ValveStatus;
  openPercentage: number;
  mode: ControlMode;
  pressureUpstreamPsi: number;
  pressureDownstreamPsi: number;
  lastChanged: string;
}

export interface QualityParameter {
  id: string;
  name: string;
  key: 'ph' | 'tds' | 'turbidity' | 'temperature' | 'dissolved_oxygen' | 'chlorine';
  currentValue: number;
  unit: string;
  safeMin: number;
  safeMax: number;
  criticalMin?: number;
  criticalMax?: number;
  status: 'safe' | 'warning' | 'critical';
  description: string;
  trend: 'rising' | 'falling' | 'stable';
  history: Array<{ time: string; value: number }>;
}

export interface WaterQualityOverview {
  wqiScore: number; // 0-100
  wqiStatus: 'safe' | 'warning' | 'critical';
  complianceStandard: 'WHO' | 'EPA' | 'MUNICIPAL';
  lastLabTesting: string;
  parameters: QualityParameter[];
}

export interface AIInsight {
  id: string;
  title: string;
  category: 'anomaly' | 'leakage' | 'demand' | 'conservation' | 'efficiency';
  impact: 'high' | 'medium' | 'low';
  confidence: number;
  description: string;
  recommendation: string;
  potentialSavingsLiters: number;
  potentialSavingsCost: number; // USD
  actionLabel: string;
  actionType: 'pressure_optimization' | 'reroute_flow' | 'scheduled_shift' | 'pump_duty_cycle' | 'valve_throttle';
  targetComponentId?: string;
  timestamp: string;
  applied: boolean;
}

export interface DigitalTwinNode {
  id: string;
  label: string;
  type: 'reservoir' | 'treatment' | 'tank' | 'pump' | 'valve' | 'sensor' | 'zone_residential' | 'zone_commercial' | 'zone_industrial';
  x: number; // percentage coordinate 0-100
  y: number; // percentage coordinate 0-100
  status: ComponentStatus;
  metric: string;
  value: string;
  zone: string;
}

export interface DigitalTwinPipe {
  id: string;
  sourceId: string;
  targetId: string;
  diameterMm: number;
  flowRateLpm: number;
  pressurePsi: number;
  status: ComponentStatus;
  hasLeak: boolean;
  leakSeverity?: AlertSeverity;
}

export interface ZoneConsumption {
  zoneId: string;
  zoneName: string;
  type: 'residential' | 'commercial' | 'industrial' | 'agricultural' | 'public';
  dailyConsumptionLiters: number;
  targetQuotaLiters: number;
  variancePercentage: number;
  activeSensors: number;
  leakRisk: 'low' | 'medium' | 'high';
}

export interface UserSettings {
  operatorName: string;
  role: string;
  department: string;
  theme: 'light' | 'dark' | 'ocean';
  units: UnitSystem;
  soundAlerts: boolean;
  simulationActive: boolean;
  simulationSpeedMultiplier: number; // 1, 2, 5
  samplingIntervalSec: number;
  complianceStandard: 'WHO' | 'EPA' | 'MUNICIPAL';
}
