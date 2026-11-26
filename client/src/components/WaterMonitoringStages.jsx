import React, { useState } from 'react';
import { 
  Waves, 
  Filter, 
  GitFork, 
  Home, 
  Gauge, 
  Thermometer, 
  Activity, 
  Droplet, 
  Zap, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  Play,
  RotateCcw,
  Cpu
} from 'lucide-react';
import { translations } from '../services/translations';

export default function WaterMonitoringStages({ 
  stages = [], 
  currentScenario = 'normal',
  onSelectScenario,
  currentLang = 'en',
  onOpenEspModal
}) {
  const t = translations[currentLang] || translations.en;
  const [selectedStageId, setSelectedStageId] = useState('household');

  const getStageIcon = (id) => {
    switch (id) {
      case 'source': return <Waves className="w-5 h-5" />;
      case 'treatment': return <Filter className="w-5 h-5" />;
      case 'pipeline': return <GitFork className="w-5 h-5" />;
      case 'household':
      default:
        return <Home className="w-5 h-5" />;
    }
  };

  const getTurbidityStatus = (ntu) => {
    if (ntu <= 1.0) return { label: 'Optimal', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    if (ntu <= 5.0) return { label: 'Permissible', color: 'text-amber-700 bg-amber-50 border-amber-200' };
    return { label: 'High Turbidity', color: 'text-rose-700 bg-rose-50 border-rose-200' };
  };

  const getPhStatus = (ph) => {
    if (ph >= 6.5 && ph <= 8.5) return { label: 'Balanced (6.5-8.5)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    return { label: 'Abnormal pH', color: 'text-rose-700 bg-rose-50 border-rose-200' };
  };

  const getPressureStatus = (bar) => {
    if (bar >= 1.8 && bar <= 4.5) return { label: 'Normal Head', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    if (bar < 1.4) return { label: 'Low Pressure Alert', color: 'text-rose-700 bg-rose-50 border-rose-200' };
    return { label: 'Elevated Pressure', color: 'text-amber-700 bg-amber-50 border-amber-200' };
  };

  const selectedStage = stages.find(s => s.id === selectedStageId) || stages[0];

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header and Scenario Simulation Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
              Simulated IoT Telemetry Grid (ESP32 Ready)
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.stagesTitle}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            {t.stagesSubtitle}
          </p>
        </div>

        {/* Live Scenario Injector Toolbar (for testing anomaly response) */}
        <div className="bg-slate-100 p-1.5 rounded-2xl border border-slate-200 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-slate-500 px-2 uppercase tracking-wider">
            Test Scenarios:
          </span>
          <button
            onClick={() => onSelectScenario('normal')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              currentScenario === 'normal'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            Normal Baseline
          </button>
          <button
            onClick={() => onSelectScenario('monsoon_runoff')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              currentScenario === 'monsoon_runoff'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            Monsoon Runoff
          </button>
          <button
            onClick={() => onSelectScenario('pipeline_leak')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              currentScenario === 'pipeline_leak'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            Pipeline Leak
          </button>
          <button
            onClick={() => onSelectScenario('treatment_failure')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              currentScenario === 'treatment_failure'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            WTP Failure
          </button>
        </div>
      </div>

      {/* 4 Stages Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stages.map((stage, idx) => {
          const isSelected = stage.id === selectedStageId;
          const isTurbid = stage.sensors.turbidity > 5.0;
          const isPressureLow = stage.sensors.pressure < 1.3 && stage.id !== 'source';
          const hasAnomaly = isTurbid || isPressureLow;

          return (
            <div
              key={stage.id}
              onClick={() => setSelectedStageId(stage.id)}
              className={`cursor-pointer rounded-2xl p-5 border transition-all duration-200 relative overflow-hidden ${
                isSelected
                  ? 'bg-white border-sky-500 shadow-lg shadow-sky-500/10 ring-2 ring-sky-500/20'
                  : 'bg-white/80 border-slate-200 hover:border-sky-300 hover:shadow-md'
              }`}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isSelected ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {getStageIcon(stage.id)}
                </div>
                
                {/* Simulated vs Hardware Indicator */}
                <div className="flex items-center gap-1">
                  {stage.isRealHardware ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800 border border-teal-300">
                      ESP32 Node
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                      Simulated
                    </span>
                  )}
                  {hasAnomaly && (
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                  )}
                </div>
              </div>

              {/* Stage Identity */}
              <p className="text-[11px] font-bold text-sky-600 uppercase tracking-wider">
                Stage {idx + 1}
              </p>
              <h4 className="text-base font-bold text-slate-900 line-clamp-1">
                {stage.name}
              </h4>
              <p className="text-xs text-slate-500 line-clamp-1 mb-3">
                {stage.location}
              </p>

              {/* Key Quick Metrics */}
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Turbidity</span>
                  <span className={`text-sm font-extrabold ${isTurbid ? 'text-rose-600' : 'text-slate-800'}`}>
                    {stage.sensors.turbidity} <span className="text-[10px] font-normal text-slate-500">NTU</span>
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Pressure</span>
                  <span className={`text-sm font-extrabold ${isPressureLow ? 'text-rose-600' : 'text-slate-800'}`}>
                    {stage.sensors.pressure} <span className="text-[10px] font-normal text-slate-500">bar</span>
                  </span>
                </div>
              </div>

              {/* Bottom active accent bar */}
              {isSelected && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-teal-500" />
              )}
            </div>
          );
        })}
      </div>

      {/* Detailed Selected Stage Sensor Telemetry Board */}
      {selectedStage && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 text-xs font-bold border border-sky-200">
                  Detailed Telemetry Readout
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Live update: {new Date(selectedStage.lastUpdated).toLocaleTimeString()}
                </span>
              </div>
              <h4 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {selectedStage.name}
              </h4>
              <p className="text-xs sm:text-sm text-slate-500">
                {selectedStage.location} • <span className="italic">{selectedStage.type}</span>
              </p>
            </div>

            <button
              onClick={onOpenEspModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
            >
              <Cpu className="w-4 h-4 text-teal-600" />
              <span>Connect ESP32 Sensor</span>
            </button>
          </div>

          {/* 6 Sensor Parameter Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Turbidity */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.turbidity}</span>
                <Droplet className="w-5 h-5 text-sky-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">{selectedStage.sensors.turbidity}</span>
                <span className="text-xs font-semibold text-slate-500">NTU</span>
              </div>
              <div className="mt-3">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${getTurbidityStatus(selectedStage.sensors.turbidity).color}`}>
                  {getTurbidityStatus(selectedStage.sensors.turbidity).label}
                </span>
                <p className="text-[11px] text-slate-400 mt-1.5">IS 10500 standard: &le; 1.0 NTU (Desirable)</p>
              </div>
            </div>

            {/* TDS / Conductivity */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.tds}</span>
                <Activity className="w-5 h-5 text-teal-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">{selectedStage.sensors.tds}</span>
                <span className="text-xs font-semibold text-slate-500">ppm / mg/L</span>
              </div>
              <div className="mt-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Desirable (&lt; 300 ppm)
                </span>
                <p className="text-[11px] text-slate-400 mt-1.5">Electrical conductivity: ~{Math.round(selectedStage.sensors.tds * 1.56)} &mu;S/cm</p>
              </div>
            </div>

            {/* pH Balance */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.ph}</span>
                <Zap className="w-5 h-5 text-indigo-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">{selectedStage.sensors.ph}</span>
                <span className="text-xs font-semibold text-slate-500">pH index</span>
              </div>
              <div className="mt-3">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${getPhStatus(selectedStage.sensors.ph).color}`}>
                  {getPhStatus(selectedStage.sensors.ph).label}
                </span>
                <p className="text-[11px] text-slate-400 mt-1.5">Safe drinking neutral band: 6.5 – 8.5</p>
              </div>
            </div>

            {/* Pipeline Pressure */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.pressure}</span>
                <Gauge className="w-5 h-5 text-amber-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">{selectedStage.sensors.pressure}</span>
                <span className="text-xs font-semibold text-slate-500">bar</span>
              </div>
              <div className="mt-3">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${getPressureStatus(selectedStage.sensors.pressure).color}`}>
                  {getPressureStatus(selectedStage.sensors.pressure).label}
                </span>
                <p className="text-[11px] text-slate-400 mt-1.5">Equivalent head: ~{(selectedStage.sensors.pressure * 10.2).toFixed(1)} metres water column</p>
              </div>
            </div>

            {/* Flow Rate */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.flowRate}</span>
                <Waves className="w-5 h-5 text-blue-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">{selectedStage.sensors.flowRate}</span>
                <span className="text-xs font-semibold text-slate-500">
                  {selectedStage.id === 'household' ? 'L/min' : 'kL/h'}
                </span>
              </div>
              <div className="mt-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                  Continuous Hydraulic Metering
                </span>
                <p className="text-[11px] text-slate-400 mt-1.5">DMA-04 automated acoustic flow monitor</p>
              </div>
            </div>

            {/* Water Temperature */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.temperature}</span>
                <Thermometer className="w-5 h-5 text-orange-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">{selectedStage.sensors.temperature}</span>
                <span className="text-xs font-semibold text-slate-500">&deg;C</span>
              </div>
              <div className="mt-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  Ambient Grid Thermal Balance
                </span>
                <p className="text-[11px] text-slate-400 mt-1.5">Within standard tropical distribution range</p>
              </div>
            </div>

          </div>

        </div>
      )}

    </section>
  );
}
