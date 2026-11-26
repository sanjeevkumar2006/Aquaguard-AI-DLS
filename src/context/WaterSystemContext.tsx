import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import {
  TankData,
  SensorData,
  LeakAlert,
  PumpData,
  ValveData,
  WaterQualityOverview,
  AIInsight,
  DigitalTwinNode,
  DigitalTwinPipe,
  ZoneConsumption,
  UserSettings,
  SystemHealthStatus,
  UnitSystem
} from '../types/water';
import {
  initialTanks,
  initialSensors,
  initialLeakAlerts,
  initialPumps,
  initialValves,
  initialWaterQuality,
  initialAIInsights,
  initialTwinNodes,
  initialTwinPipes,
  initialZones,
  defaultSettings
} from '../data/initialData';

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
}

interface WaterSystemContextType {
  tanks: TankData[];
  sensors: SensorData[];
  leakAlerts: LeakAlert[];
  pumps: PumpData[];
  valves: ValveData[];
  waterQuality: WaterQualityOverview;
  aiInsights: AIInsight[];
  twinNodes: DigitalTwinNode[];
  twinPipes: DigitalTwinPipe[];
  zones: ZoneConsumption[];
  settings: UserSettings;
  toasts: ToastMessage[];
  systemHealth: SystemHealthStatus;
  healthScorePct: number;
  totalDailyConsumptionLiters: number;
  availableCapacityLiters: number;
  totalCapacityLiters: number;
  capacityPercentage: number;
  waterSavedTodayLiters: number;
  costSavedMonthUSD: number;
  activeLeakCount: number;
  isSimulating: boolean;

  // Actions
  togglePump: (id: string) => void;
  setPumpMode: (id: string, mode: 'auto' | 'manual' | 'scheduled') => void;
  setValvePercentage: (id: string, percentage: number) => void;
  setValveMode: (id: string, mode: 'auto' | 'manual' | 'scheduled') => void;
  acknowledgeLeak: (id: string) => void;
  resolveLeak: (id: string) => void;
  isolateValveForLeak: (leakId: string) => void;
  applyAIInsight: (id: string) => void;
  dismissAIInsight: (id: string) => void;
  injectLeakScenario: () => void;
  triggerRainstormScenario: () => void;
  triggerDroughtScenario: () => void;
  resetAllToDefault: () => void;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  toggleTheme: () => void;
  toggleSimulation: () => void;
  setSimulationSpeed: (multiplier: number) => void;
  dismissToast: (id: string) => void;
  addToast: (toast: Omit<ToastMessage, 'id' | 'timestamp'>) => void;
  formatVolume: (liters: number) => string;
  formatPressure: (psi: number) => string;
  formatFlow: (lpm: number) => string;
}

const WaterSystemContext = createContext<WaterSystemContextType | undefined>(undefined);

export const WaterSystemProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load settings from localStorage if available
  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem('aquaguard_settings');
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [tanks, setTanks] = useState<TankData[]>(initialTanks);
  const [sensors, setSensors] = useState<SensorData[]>(initialSensors);
  const [leakAlerts, setLeakAlerts] = useState<LeakAlert[]>(initialLeakAlerts);
  const [pumps, setPumps] = useState<PumpData[]>(initialPumps);
  const [valves, setValves] = useState<ValveData[]>(initialValves);
  const [waterQuality, setWaterQuality] = useState<WaterQualityOverview>(initialWaterQuality);
  const [aiInsights, setAiInsights] = useState<AIInsight[]>(initialAIInsights);
  const [twinNodes, setTwinNodes] = useState<DigitalTwinNode[]>(initialTwinNodes);
  const [twinPipes, setTwinPipes] = useState<DigitalTwinPipe[]>(initialTwinPipes);
  const [zones] = useState<ZoneConsumption[]>(initialZones);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [waterSavedTodayLiters, setWaterSavedTodayLiters] = useState<number>(184200);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);

  // Sync theme with HTML root class
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('aquaguard_settings', JSON.stringify(settings));
    } catch (e) {
      console.warn('Storage save error:', e);
    }
  }, [settings]);

  const addToast = (toast: Omit<ToastMessage, 'id' | 'timestamp'>) => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    const newToast: ToastMessage = {
      ...toast,
      id,
      timestamp: new Date().toLocaleTimeString()
    };
    setToasts((prev) => [newToast, ...prev].slice(0, 5));
    // Auto remove after 5s
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Unit conversion helpers
  const formatVolume = (liters: number): string => {
    if (settings.units === 'imperial') {
      const gallons = liters * 0.264172;
      if (gallons >= 1000000) return `${(gallons / 1000000).toFixed(2)}M gal`;
      if (gallons >= 1000) return `${(gallons / 1000).toFixed(1)}k gal`;
      return `${Math.round(gallons).toLocaleString()} gal`;
    } else {
      if (liters >= 1000000) return `${(liters / 1000000).toFixed(2)}M L`;
      if (liters >= 1000) return `${(liters / 1000).toFixed(1)}k L`;
      return `${Math.round(liters).toLocaleString()} L`;
    }
  };

  const formatPressure = (psi: number): string => {
    if (settings.units === 'metric') {
      const bar = psi * 0.0689476;
      return `${bar.toFixed(2)} bar`;
    }
    return `${psi.toFixed(1)} PSI`;
  };

  const formatFlow = (lpm: number): string => {
    if (settings.units === 'imperial') {
      const gpm = lpm * 0.264172;
      return `${Math.round(gpm).toLocaleString()} GPM`;
    }
    return `${Math.round(lpm).toLocaleString()} L/min`;
  };

  // Aggregated System Calculations
  const availableCapacityLiters = useMemo(() => {
    return tanks.reduce((acc, t) => acc + t.currentLevelLiters, 0);
  }, [tanks]);

  const totalCapacityLiters = useMemo(() => {
    return tanks.reduce((acc, t) => acc + t.capacityLiters, 0);
  }, [tanks]);

  const capacityPercentage = useMemo(() => {
    if (totalCapacityLiters === 0) return 0;
    return Math.round((availableCapacityLiters / totalCapacityLiters) * 1000) / 10;
  }, [availableCapacityLiters, totalCapacityLiters]);

  const totalDailyConsumptionLiters = useMemo(() => {
    return zones.reduce((acc, z) => acc + z.dailyConsumptionLiters, 0);
  }, [zones]);

  const activeLeakCount = useMemo(() => {
    return leakAlerts.filter((l) => l.status === 'active').length;
  }, [leakAlerts]);

  const healthScorePct = useMemo(() => {
    let score = 100;
    // Deduct for active critical leaks
    score -= leakAlerts.filter((l) => l.status === 'active' && l.severity === 'critical').length * 15;
    score -= leakAlerts.filter((l) => l.status === 'active' && l.severity !== 'critical').length * 5;
    // Deduct for faulty pumps
    score -= pumps.filter((p) => p.status === 'fault').length * 8;
    // Deduct for warning tanks
    score -= tanks.filter((t) => t.status === 'warning').length * 4;
    score -= tanks.filter((t) => t.status === 'critical').length * 12;
    return Math.max(20, Math.min(100, score));
  }, [leakAlerts, pumps, tanks]);

  const systemHealth: SystemHealthStatus = useMemo(() => {
    if (healthScorePct >= 90) return 'optimal';
    if (healthScorePct >= 75) return 'warning';
    if (healthScorePct >= 50) return 'degraded';
    return 'critical';
  }, [healthScorePct]);

  const costSavedMonthUSD = useMemo(() => {
    // ~$3.50 per 1,000 Liters treated and saved
    return Math.round((waterSavedTodayLiters * 30 * 0.0035));
  }, [waterSavedTodayLiters]);

  // Simulation Clock Tick Loop
  useEffect(() => {
    if (!isSimulating) return;

    const intervalMs = Math.max(500, Math.floor(2000 / (settings.simulationSpeedMultiplier || 1)));

    const timer = setInterval(() => {
      // 1. Oscillate sensors slightly for natural telemetry heartbeat
      setSensors((prev) =>
        prev.map((s) => {
          const delta = (Math.random() - 0.5) * (s.maxSafe - s.minSafe) * 0.012;
          let newReading = s.reading + delta;
          if (s.type === 'ph') newReading = Math.max(6.0, Math.min(8.9, newReading));
          if (s.type === 'turbidity') newReading = Math.max(0.08, Math.min(1.8, newReading));
          if (s.type === 'pressure' && s.id === 'sns-prs-04') {
            // Keep leak sensor depressed unless valve is closed
            const isoValve = valves.find((v) => v.id === 'valve-iso-06');
            if (isoValve && isoValve.status === 'closed') {
              newReading = 64.0 + (Math.random() - 0.5) * 1.5;
            } else {
              newReading = 38.5 + (Math.random() - 0.5) * 1.2;
            }
          }
          const rounded = Number(newReading.toFixed(s.type === 'ph' || s.type === 'turbidity' ? 2 : 1));
          
          return {
            ...s,
            reading: rounded,
            lastUpdated: 'Just now'
          };
        })
      );

      // 2. Adjust tank levels slightly based on flow balances
      setTanks((prev) =>
        prev.map((t) => {
          const jitter = (Math.random() - 0.48) * 1200;
          const newCurrent = Math.max(
            t.capacityLiters * 0.1,
            Math.min(t.capacityLiters * 0.98, t.currentLevelLiters + jitter)
          );
          const newPct = Math.round((newCurrent / t.capacityLiters) * 1000) / 10;
          return {
            ...t,
            currentLevelLiters: Math.round(newCurrent),
            levelPercentage: newPct
          };
        })
      );

      // 3. Increment water saved counter slightly
      setWaterSavedTodayLiters((prev) => prev + Math.floor(Math.random() * 8) + 2);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isSimulating, settings.simulationSpeedMultiplier, valves]);

  // Actions
  const togglePump = (id: string) => {
    setPumps((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const newStatus = p.status === 'on' ? 'off' : 'on';
        const newFlow = newStatus === 'on' ? p.targetFlowRateLpm : 0;
        const newPower = newStatus === 'on' ? (p.targetFlowRateLpm / 60) * 1.2 : 0;
        return {
          ...p,
          status: newStatus,
          flowRateLpm: Math.round(newFlow),
          powerKw: Math.round(newPower),
          rpm: newStatus === 'on' ? 1750 : 0
        };
      })
    );

    const targetPump = pumps.find((p) => p.id === id);
    if (targetPump) {
      const willTurnOn = targetPump.status !== 'on';
      addToast({
        type: willTurnOn ? 'success' : 'info',
        title: `Pump Simulation: ${targetPump.name}`,
        message: willTurnOn
          ? `Pump energized to ${targetPump.targetFlowRateLpm} L/min.`
          : `Pump powered down to Standby / Safe state.`
      });
    }
  };

  const setPumpMode = (id: string, mode: 'auto' | 'manual' | 'scheduled') => {
    setPumps((prev) =>
      prev.map((p) => (p.id === id ? { ...p, mode } : p))
    );
    addToast({
      type: 'info',
      title: 'Pump Control Mode Updated',
      message: `Operating mode switched to ${mode.toUpperCase()}.`
    });
  };

  const setValvePercentage = (id: string, percentage: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
    const newStatus = clamped === 0 ? 'closed' : clamped === 100 ? 'open' : 'throttled';

    setValves((prev) =>
      prev.map((v) => {
        if (v.id !== id) return v;
        return {
          ...v,
          openPercentage: clamped,
          status: newStatus,
          lastChanged: 'Just now'
        };
      })
    );

    // If this valve was the industrial isolation valve ISO-V06
    if (id === 'valve-iso-06') {
      if (clamped < 20) {
        // Stop the critical leak!
        setLeakAlerts((prev) =>
          prev.map((l) =>
            l.pipelineId === 'pipe-ind-04' || l.isolationValveId === 'valve-iso-06'
              ? {
                  ...l,
                  status: 'resolved',
                  waterLossRateLph: 0,
                  resolvedAt: 'Just now',
                  recommendedAction: 'Valve isolated successfully. Pipe segment depressurized safely.'
                }
              : l
          )
        );
        // Recover twin pipe status
        setTwinPipes((prev) =>
          prev.map((pipe) =>
            pipe.id === 'pipe-ind-02'
              ? { ...pipe, hasLeak: false, status: 'normal', pressurePsi: 65.0 }
              : pipe
          )
        );
        // Recover twin node
        setTwinNodes((prev) =>
          prev.map((node) =>
            node.id === 'node-valve-ind'
              ? { ...node, status: 'normal', value: 'Isolated (Leak Sealed)' }
              : node
          )
        );
        addToast({
          type: 'success',
          title: 'Leak Successfully Contained!',
          message: 'Valve ISO-V06 closed. Industrial conduit isolated; loss rate reduced to 0 L/h.'
        });
      }
    }
  };

  const setValveMode = (id: string, mode: 'auto' | 'manual' | 'scheduled') => {
    setValves((prev) =>
      prev.map((v) => (v.id === id ? { ...v, mode } : v))
    );
  };

  const acknowledgeLeak = (id: string) => {
    setLeakAlerts((prev) =>
      prev.map((l) =>
        l.id === id
          ? {
              ...l,
              status: 'acknowledged',
              acknowledgedBy: settings.operatorName,
              acknowledgedAt: 'Just now'
            }
          : l
      )
    );
    addToast({
      type: 'info',
      title: 'Alert Acknowledged',
      message: `Incident registered by ${settings.operatorName}. Field crews notified.`
    });
  };

  const resolveLeak = (id: string) => {
    setLeakAlerts((prev) =>
      prev.map((l) =>
        l.id === id
          ? {
              ...l,
              status: 'resolved',
              waterLossRateLph: 0,
              resolvedAt: 'Just now'
            }
          : l
      )
    );
    // If it was the industrial leak, restore pipes
    setTwinPipes((prev) =>
      prev.map((p) => (p.hasLeak ? { ...p, hasLeak: false, status: 'normal' } : p))
    );
    addToast({
      type: 'success',
      title: 'Leak Incident Resolved',
      message: 'Repair verified. Pipeline acoustic integrity restored to normal.'
    });
  };

  const isolateValveForLeak = (leakId: string) => {
    const leak = leakAlerts.find((l) => l.id === leakId);
    if (!leak) return;
    setValvePercentage(leak.isolationValveId, 0);
    acknowledgeLeak(leakId);
  };

  const applyAIInsight = (id: string) => {
    const insight = aiInsights.find((i) => i.id === id);
    if (!insight) return;

    if (insight.targetComponentId?.startsWith('valve')) {
      setValvePercentage(insight.targetComponentId, 65);
    } else if (insight.targetComponentId?.startsWith('pump')) {
      setPumpMode(insight.targetComponentId, 'scheduled');
    }

    setAiInsights((prev) =>
      prev.map((i) => (i.id === id ? { ...i, applied: true } : i))
    );

    setWaterSavedTodayLiters((prev) => prev + insight.potentialSavingsLiters);

    addToast({
      type: 'success',
      title: 'AI Recommendation Applied',
      message: `Executed: ${insight.actionLabel}. Estimated savings: +${insight.potentialSavingsLiters.toLocaleString()} L.`
    });
  };

  const dismissAIInsight = (id: string) => {
    setAiInsights((prev) => prev.filter((i) => i.id !== id));
  };

  // Scenario Injections for live testing & demos
  const injectLeakScenario = () => {
    const newLeak: LeakAlert = {
      id: `leak-alt-${Date.now()}`,
      title: 'Acoustic Transient Leak Detected in North Pipeline B',
      pipelineId: 'pipe-north-02',
      pipelineName: 'Highlands Feeder Line B-2',
      location: 'Mile 4.1 Valve Pit 7',
      zone: 'District North',
      severity: 'high',
      category: 'leakage',
      waterLossRateLph: 1850,
      estimatedTotalLossLiters: 920,
      detectedAt: 'Just now',
      status: 'active',
      acousticConfidence: 91.4,
      isolationValveId: 'valve-prv-04',
      recommendedAction: 'Throttle PRV-04 or isolate sector to prevent asphalt erosion.'
    };
    setLeakAlerts((prev) => [newLeak, ...prev]);

    // Update pipe state in digital twin
    setTwinPipes((prev) =>
      prev.map((pipe) =>
        pipe.id === 'pipe-north-02'
          ? { ...pipe, hasLeak: true, status: 'warning', leakSeverity: 'high' }
          : pipe
      )
    );

    addToast({
      type: 'warning',
      title: 'Simulation: Leak Injected!',
      message: 'High-pressure rupture simulated in District North pipeline.'
    });
  };

  const triggerRainstormScenario = () => {
    // Increase reservoir levels and slightly increase turbidity
    setTanks((prev) =>
      prev.map((t) =>
        t.type === 'reservoir'
          ? {
              ...t,
              currentLevelLiters: Math.min(t.capacityLiters, t.currentLevelLiters + 650000),
              levelPercentage: Math.min(99, t.levelPercentage + 6.5)
            }
          : t
      )
    );
    setWaterQuality((prev) => ({
      ...prev,
      parameters: prev.parameters.map((p) =>
        p.key === 'turbidity'
          ? { ...p, currentValue: 0.62, trend: 'rising' }
          : p
      )
    }));
    addToast({
      type: 'info',
      title: 'Simulation: Precipitation Event',
      message: 'Heavy rainfall simulated. Reservoir inflow +650,000 L; stormwater filtration engaged.'
    });
  };

  const triggerDroughtScenario = () => {
    setTanks((prev) =>
      prev.map((t) => ({
        ...t,
        currentLevelLiters: Math.max(t.capacityLiters * 0.2, t.currentLevelLiters - 450000),
        levelPercentage: Math.max(20, t.levelPercentage - 4.5)
      }))
    );
    addToast({
      type: 'warning',
      title: 'Simulation: Peak Heatwave Event',
      message: 'Peak consumption surge simulated across residential and commercial zones.'
    });
  };

  const resetAllToDefault = () => {
    setTanks(initialTanks);
    setSensors(initialSensors);
    setLeakAlerts(initialLeakAlerts);
    setPumps(initialPumps);
    setValves(initialValves);
    setWaterQuality(initialWaterQuality);
    setAiInsights(initialAIInsights);
    setTwinNodes(initialTwinNodes);
    setTwinPipes(initialTwinPipes);
    setWaterSavedTodayLiters(184200);
    addToast({
      type: 'info',
      title: 'Simulation State Reset',
      message: 'All parameters restored to baseline operating state.'
    });
  };

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const toggleTheme = () => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark'
    }));
  };

  const toggleSimulation = () => {
    setIsSimulating((prev) => !prev);
    addToast({
      type: 'info',
      title: !isSimulating ? 'Simulation Resumed' : 'Simulation Paused',
      message: !isSimulating ? 'Live IoT telemetry stream running.' : 'Telemetry clock paused.'
    });
  };

  const setSimulationSpeed = (multiplier: number) => {
    setSettings((prev) => ({ ...prev, simulationSpeedMultiplier: multiplier }));
    addToast({
      type: 'info',
      title: 'Simulation Speed',
      message: `Speed set to ${multiplier}x.`
    });
  };

  return (
    <WaterSystemContext.Provider
      value={{
        tanks,
        sensors,
        leakAlerts,
        pumps,
        valves,
        waterQuality,
        aiInsights,
        twinNodes,
        twinPipes,
        zones,
        settings,
        toasts,
        systemHealth,
        healthScorePct,
        totalDailyConsumptionLiters,
        availableCapacityLiters,
        totalCapacityLiters,
        capacityPercentage,
        waterSavedTodayLiters,
        costSavedMonthUSD,
        activeLeakCount,
        isSimulating,

        togglePump,
        setPumpMode,
        setValvePercentage,
        setValveMode,
        acknowledgeLeak,
        resolveLeak,
        isolateValveForLeak,
        applyAIInsight,
        dismissAIInsight,
        injectLeakScenario,
        triggerRainstormScenario,
        triggerDroughtScenario,
        resetAllToDefault,
        updateSettings,
        toggleTheme,
        toggleSimulation,
        setSimulationSpeed,
        dismissToast,
        addToast,
        formatVolume,
        formatPressure,
        formatFlow
      }}
    >
      {children}
    </WaterSystemContext.Provider>
  );
};

export const useWaterSystem = (): WaterSystemContextType => {
  const context = useContext(WaterSystemContext);
  if (!context) {
    throw new Error('useWaterSystem must be used within a WaterSystemProvider');
  }
  return context;
};
