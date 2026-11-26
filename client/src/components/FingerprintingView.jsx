import React from 'react';
import { 
  GitFork, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle, 
  Sparkles, 
  Search, 
  Info, 
  ShieldAlert, 
  Crosshair,
  Waves,
  Filter,
  Home,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { translations } from '../services/translations';

export default function FingerprintingView({ 
  fingerprint, 
  currentLang = 'en',
  onTriggerInspection
}) {
  const t = translations[currentLang] || translations.en;

  if (!fingerprint) {
    return (
      <div className="py-12 text-center text-slate-500">
        Loading Water Event Fingerprinting analysis...
      </div>
    );
  }

  const {
    eventType,
    severity,
    earliestOriginStage,
    affectedStages = [],
    rootCauseHypothesis,
    inspectionAdvice,
    confidenceScore,
    flowNodes = [],
    disclaimer
  } = fingerprint;

  const isAnomalous = eventType !== 'NOMINAL';

  const getNodeIcon = (id) => {
    switch (id) {
      case 'source': return <Waves className="w-6 h-6" />;
      case 'treatment': return <Filter className="w-6 h-6" />;
      case 'pipeline': return <GitFork className="w-6 h-6" />;
      case 'household':
      default:
        return <Home className="w-6 h-6" />;
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200">
      
      {/* Signature Feature Banner */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>NEER Signature Innovation</span>
        </div>
        <h3 className="text-3xl font-black text-slate-900 tracking-tight">
          {t.fingerprintTitle}
        </h3>
        <p className="mt-2 text-base text-slate-600">
          {t.fingerprintSubtitle}
        </p>
      </div>

      {/* Main Visual Flow Container */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 rounded-3xl p-6 sm:p-10 text-white shadow-2xl border border-slate-700 relative overflow-hidden">
        
        {/* Glow ambient background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Status Bar inside graph card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-8 border-b border-slate-700/80 gap-4">
          <div>
            <span className="text-xs font-bold text-sky-400 uppercase tracking-widest block mb-1">
              Event Fingerprint Classification
            </span>
            <div className="flex items-center gap-3">
              <h4 className="text-2xl font-black text-white">
                {eventType.replace(/_/g, ' ')}
              </h4>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                severity === 'CRITICAL'
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                  : (severity === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40')
              }`}>
                {severity} SEVERITY
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-800/80 border border-slate-700 px-4 py-2 rounded-2xl flex items-center gap-3">
              <div>
                <p className="text-[10px] text-slate-400 font-semibold uppercase">AI Confidence</p>
                <p className="text-xl font-black text-teal-400">{confidenceScore}%</p>
              </div>
              <Crosshair className="w-5 h-5 text-teal-400" />
            </div>
          </div>
        </div>

        {/* Visual Flow Diagram: 4 Monitoring Stages Sequence */}
        <div className="relative py-4">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
            {flowNodes.map((node, index) => {
              const isOrigin = node.isOrigin;
              const isAffected = node.isAffected;
              const isClean = !isOrigin && !isAffected;

              return (
                <div key={node.id} className="relative flex flex-col">
                  
                  {/* Step Card */}
                  <div className={`flex-1 rounded-2xl p-5 border transition-all duration-300 relative ${
                    isOrigin
                      ? 'bg-rose-950/70 border-rose-500 shadow-lg shadow-rose-500/20 ring-2 ring-rose-500'
                      : (isAffected 
                          ? 'bg-amber-950/50 border-amber-500/60 shadow-md shadow-amber-500/10' 
                          : 'bg-slate-800/80 border-slate-700')
                  }`}>
                    
                    {/* Origin Badge */}
                    {isOrigin && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-rose-600 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-rose-400 shadow-md tracking-wider flex items-center gap-1 animate-bounce">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Earliest Origin</span>
                      </div>
                    )}

                    {/* Affected Badge */}
                    {!isOrigin && isAffected && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border border-amber-400 tracking-wider">
                        Downstream Affected
                      </div>
                    )}

                    {/* Safe Badge */}
                    {isClean && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border border-emerald-400 tracking-wider">
                        Nominal / Safe
                      </div>
                    )}

                    {/* Icon & Title */}
                    <div className="flex items-center gap-3 mb-3 mt-2">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isOrigin 
                          ? 'bg-rose-600 text-white' 
                          : (isAffected ? 'bg-amber-600 text-white' : 'bg-slate-700 text-slate-300')
                      }`}>
                        {getNodeIcon(node.id)}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                          Stage 0{node.order}
                        </span>
                        <h5 className="text-sm font-bold text-white">
                          {node.name.replace(/^Stage \d+: /, '')}
                        </h5>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 mb-3">{node.subtext}</p>

                    {/* Metric Readout */}
                    <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-700/60">
                      <span className="text-[10px] text-slate-400 font-semibold block mb-0.5">Telemetry Sample</span>
                      <span className="text-xs font-mono font-bold text-sky-300">{node.metricSummary}</span>
                    </div>

                  </div>

                  {/* Flow Arrow to next node on desktop */}
                  {index < 3 && (
                    <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-slate-900 border border-slate-700 items-center justify-center text-slate-400">
                      <ArrowRight className={`w-4 h-4 ${
                        isOrigin || isAffected ? 'text-amber-400 animate-pulse' : 'text-slate-500'
                      }`} />
                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>

        {/* AI Root Cause & Investigation Strategy Box */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 pt-8 border-t border-slate-700/80">
          
          {/* Diagnostic Hypothesis */}
          <div className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Search className="w-5 h-5 text-sky-400" />
              <h5 className="text-base font-bold text-white">
                AI Root Cause Hypothesis
              </h5>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {rootCauseHypothesis}
            </p>
          </div>

          {/* Recommended Stage to Inspect First */}
          <div className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Crosshair className="w-5 h-5 text-teal-400" />
              <h5 className="text-base font-bold text-white">
                Suggested First Inspection Stage
              </h5>
            </div>
            <p className="text-sm font-medium text-teal-300 leading-relaxed mb-4">
              {inspectionAdvice}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">First Action:</span>
              <span className="text-xs font-bold text-white bg-slate-700 px-2.5 py-1 rounded-lg">
                Inspect {earliestOriginStage ? earliestOriginStage.toUpperCase() : 'GRID'} Immediately
              </span>
            </div>
          </div>

        </div>

        {/* Mandatory Prominent Lab Testing & Legal Disclaimer */}
        <div className="mt-8 p-4 bg-sky-950/90 border border-sky-800/80 rounded-2xl flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
          <div className="text-xs text-sky-200 leading-relaxed">
            <span className="font-bold text-sky-300 block mb-0.5">
              Notice: AI-Generated Investigation Suggestion
            </span>
            {disclaimer}
          </div>
        </div>

      </div>

    </section>
  );
}
