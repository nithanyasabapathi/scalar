import React from 'react';
import { 
  GitFork, 
  AlertTriangle, 
  ShieldCheck, 
  Crosshair, 
  Droplet, 
  Activity, 
  MapPin,
  Sparkles
} from 'lucide-react';

export default function LeakageIntelligenceView({ leakageData, onOpenXaiModal }) {
  if (!leakageData) return null;

  const {
    leakageDetected,
    overallLeakRisk,
    estimatedWaterLossKLDay,
    anomalousSegment,
    segments = [],
    hydraulicGradientAnalysis,
    investigationSteps = []
  } = leakageData;

  return (
    <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl backdrop-blur-md">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`w-2.5 h-2.5 rounded-full ${leakageDetected ? 'bg-rose-500 animate-ping' : 'bg-emerald-400'}`}></span>
            <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider bg-cyan-950/80 px-2.5 py-0.5 rounded-full border border-cyan-800">
              Hydraulic Mass Balance Analysis
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            Distribution Pipe Leakage Surveillance
          </h3>
          <p className="text-xs text-slate-400">
            Real-time differential pressure telemetry and mass deficit detection
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${
            leakageDetected ? 'bg-rose-500/20 text-rose-300 border-rose-500/50' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
          }`}>
            {overallLeakRisk} LEAK RISK
          </div>
          <div className="bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-mono text-cyan-400">
            Loss: <span className="font-bold text-white">~{estimatedWaterLossKLDay} kL/day</span>
          </div>
        </div>
      </div>

      {/* Segments Table */}
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase text-[11px] tracking-wider">
              <th className="pb-3">Trunk Pipe Segment</th>
              <th className="pb-3">Diameter & Spec</th>
              <th className="pb-3 text-right">Pressure</th>
              <th className="pb-3 text-right">Length</th>
              <th className="pb-3 text-center">Leak Prob.</th>
              <th className="pb-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-medium">
            {segments.map((seg) => {
              const isBreached = seg.leakProbability > 50;

              return (
                <tr key={seg.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-4">
                    <span className="font-bold text-white block">{seg.name}</span>
                    <span className="text-[11px] text-slate-500 font-mono">{seg.id}</span>
                  </td>
                  <td className="py-4 text-slate-400">{seg.pipeDiameter}</td>
                  <td className={`py-4 text-right font-mono font-bold ${isBreached ? 'text-rose-400' : 'text-cyan-300'}`}>
                    {seg.pressureBar} bar
                  </td>
                  <td className="py-4 text-right text-slate-400">{seg.lengthKm} km</td>
                  <td className="py-4 text-center font-mono">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                      isBreached ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-slate-400'
                    }`}>
                      {seg.leakProbability}%
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${
                      isBreached 
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' 
                        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    }`}>
                      {seg.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Hydraulic Gradient & Inspection Plan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
          <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            Hydraulic Gradient Assessment
          </span>
          <p className="text-slate-300 leading-relaxed">
            {hydraulicGradientAnalysis}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
          <span className="text-[11px] font-bold text-teal-400 uppercase tracking-wider block mb-1">
            Engineering Action Plan
          </span>
          <ul className="space-y-1.5 text-slate-300">
            {investigationSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-cyan-400 font-bold">•</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  );
}
