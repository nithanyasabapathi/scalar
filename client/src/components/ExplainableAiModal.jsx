import React from 'react';
import { 
  X, 
  HelpCircle, 
  AlertCircle, 
  CheckCircle2, 
  Crosshair, 
  Search, 
  Layers, 
  TrendingUp, 
  ShieldAlert,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function ExplainableAiModal({ isOpen, onClose, xaiData }) {
  if (!isOpen) return null;

  const data = xaiData || {
    alertId: 'ALT-2026-901',
    title: 'DMA-04 Transmission Pressure Deficit and Contamination Ingress Risk',
    category: 'Critical Investigation Required',
    location: 'DMA-04 Valve Chamber 8 to 12 (700mm DI Line)',
    timestamp: new Date().toISOString(),
    status: 'Active',
    assignedTo: 'DMA Rapid Acoustic Squad',
    whatDetected: 'Abrupt 65% drop in transmission line hydraulic pressure coupled with an abnormal 35% flow rate surge.',
    whichReadingsContributed: 'Pipeline pressure collapsed to 1.1 bar (normal > 3.0 bar); acoustic flow surged to 1,820 kL/h; downstream household turbidity elevated to 7.8 NTU.',
    whyImportant: 'Hydraulic negative pressure creates a suction differential that draws contaminated groundwater and runoff into municipal drinking water pipes.',
    estimatedRisk: 'Critical drinking-water pathogen ingress risk and structural road cavity risk along 4th Avenue arterial corridor.',
    investigationAction: 'Isolate section between Valve Pit 8A and 10B. Deploy acoustic correlators to pinpoint pipe crack coordinates and issue localized boil-water notice.',
    confidenceScore: 94
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-cyan-950 via-slate-900 to-slate-900 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-300 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/80 px-2 py-0.5 rounded-full border border-cyan-800">
                  Explainable AI (XAI)
                </span>
                <span className="text-xs font-mono text-slate-400">{data.alertId}</span>
              </div>
              <h3 className="text-lg font-black text-white mt-0.5">
                Transparent Model Attribution
              </h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* XAI 6-Question Breakdown Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          
          {/* Top Banner: Category & Confidence */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Incident Title</span>
              <span className="font-bold text-white text-sm">{data.title}</span>
              <p className="text-xs text-slate-400 mt-0.5">{data.location}</p>
            </div>
            <div className="text-right shrink-0">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">AI Confidence</span>
              <span className="text-xl font-black text-cyan-400 font-mono">{data.confidenceScore}%</span>
            </div>
          </div>

          {/* 1. What was detected? */}
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
            <div className="flex items-center gap-2 mb-1.5 text-cyan-300 font-bold">
              <Search className="w-4 h-4 text-cyan-400" />
              <span>1. What was detected?</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              {data.whatDetected}
            </p>
          </div>

          {/* 2. Which readings contributed? */}
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
            <div className="flex items-center gap-2 mb-1.5 text-cyan-300 font-bold">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>2. Which readings contributed?</span>
            </div>
            <p className="text-slate-300 leading-relaxed font-mono text-xs">
              {data.whichReadingsContributed}
            </p>
          </div>

          {/* 3. Why is it important? */}
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
            <div className="flex items-center gap-2 mb-1.5 text-cyan-300 font-bold">
              <HelpCircle className="w-4 h-4 text-cyan-400" />
              <span>3. Why is it important?</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              {data.whyImportant}
            </p>
          </div>

          {/* 4. What is the estimated risk? */}
          <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-900/60">
            <div className="flex items-center gap-2 mb-1.5 text-rose-300 font-bold">
              <AlertCircle className="w-4 h-4 text-rose-400" />
              <span>4. What is the estimated risk?</span>
            </div>
            <p className="text-rose-200 leading-relaxed">
              {data.estimatedRisk}
            </p>
          </div>

          {/* 5. What should the responsible authority investigate? */}
          <div className="p-4 rounded-2xl bg-teal-950/30 border border-teal-900/60">
            <div className="flex items-center gap-2 mb-1.5 text-teal-300 font-bold">
              <Crosshair className="w-4 h-4 text-teal-400" />
              <span>5. Recommended Engineering Action</span>
            </div>
            <p className="text-teal-200 leading-relaxed font-medium">
              {data.investigationAction}
            </p>
          </div>

          {/* Mandatory Public Health Warning */}
          <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-2.5 text-[11px] text-slate-400">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p>
              Explainable AI outputs provide transparent algorithmic justifications for supervisory investigation. Official potable certification requires accredited statutory laboratory chemical & bacteriological testing (BIS IS 10500).
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
