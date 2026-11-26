import React, { useState } from 'react';
import { 
  MapPin, 
  Activity, 
  AlertTriangle, 
  ShieldCheck, 
  Waves, 
  Filter, 
  GitFork, 
  Home, 
  Layers, 
  Maximize2,
  Crosshair,
  Sparkles
} from 'lucide-react';

export default function InteractiveNetworkMap({ 
  stages = [], 
  fingerprint, 
  leakageData,
  onSelectStage,
  onOpenXaiModal
}) {
  const [activeNodeId, setActiveNodeId] = useState('pipeline');
  const [layerMode, setLayerMode] = useState('all'); // 'all', 'pressure', 'quality'

  const earliestOrigin = fingerprint?.earliestOriginStage;
  const isLeaking = leakageData?.leakageDetected;

  // Node spatial coordinates on the schematic GIS canvas (in percentage 0-100)
  const nodes = [
    {
      id: 'source',
      name: 'Chembarambakkam Lake Intake',
      type: 'Raw Surface Source',
      x: 14,
      y: 50,
      icon: <Waves className="w-5 h-5" />,
      stage: stages.find(s => s.id === 'source')
    },
    {
      id: 'treatment',
      name: 'Central Water Treatment Plant',
      type: 'Clarification & Rapid Sand',
      x: 38,
      y: 42,
      icon: <Filter className="w-5 h-5" />,
      stage: stages.find(s => s.id === 'treatment')
    },
    {
      id: 'pipeline',
      name: 'DMA-04 Trunk Main (700mm DI)',
      type: 'Pressurised Transmission Grid',
      x: 64,
      y: 58,
      icon: <GitFork className="w-5 h-5" />,
      stage: stages.find(s => s.id === 'pipeline')
    },
    {
      id: 'household',
      name: 'Ward 14 Residential Endpoints',
      type: 'Domestic Delivery Cluster',
      x: 88,
      y: 45,
      icon: <Home className="w-5 h-5" />,
      stage: stages.find(s => s.id === 'household')
    }
  ];

  const activeNode = nodes.find(n => n.id === activeNodeId) || nodes[2];

  return (
    <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden backdrop-blur-md">
      
      {/* Ambient background grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:32px_32px] opacity-20 pointer-events-none" />

      {/* Map Control Bar */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider bg-cyan-950/80 px-2.5 py-0.5 rounded-full border border-cyan-800">
              Interactive GIS Transmission Grid
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Municipal Network Telemetry Map
          </h3>
          <p className="text-xs text-slate-400">
            Spatial hydraulic topology with animated sonar incident localization
          </p>
        </div>

        {/* Layer Mode Filters */}
        <div className="flex items-center gap-2 bg-slate-950/80 p-1 rounded-2xl border border-slate-800">
          <button
            onClick={() => setLayerMode('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              layerMode === 'all' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            All Layers
          </button>
          <button
            onClick={() => setLayerMode('pressure')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              layerMode === 'pressure' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Pressure Flow
          </button>
          <button
            onClick={() => setLayerMode('quality')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              layerMode === 'quality' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Water Quality
          </button>
        </div>
      </div>

      {/* Schematic Interactive Map Canvas */}
      <div className="relative z-10 w-full h-[360px] bg-slate-950/90 rounded-2xl border border-slate-800/80 overflow-hidden relative">
        
        {/* SVG Transmission Pipelines with Animated Flow Particles */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="pipeNormalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>
            <linearGradient id="pipeAlertGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="60%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          {/* Pipeline Segment 1: Source to WTP */}
          <line
            x1="14%" y1="50%"
            x2="38%" y2="42%"
            stroke="#0284c7"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <line
            x1="14%" y1="50%"
            x2="38%" y2="42%"
            stroke="#38bdf8"
            strokeWidth="2"
            className="animate-pipe-particles"
          />

          {/* Pipeline Segment 2: WTP to DMA-04 (Subject to Leak) */}
          <line
            x1="38%" y1="42%"
            x2="64%" y2="58%"
            stroke={isLeaking ? "url(#pipeAlertGrad)" : "url(#pipeNormalGrad)"}
            strokeWidth={isLeaking ? "7" : "5"}
            strokeLinecap="round"
          />
          <line
            x1="38%" y1="42%"
            x2="64%" y2="58%"
            stroke={isLeaking ? "#fca5a5" : "#67e8f9"}
            strokeWidth="2.5"
            className="animate-pipe-particles"
          />

          {/* Pipeline Segment 3: DMA-04 to Household */}
          <line
            x1="64%" y1="58%"
            x2="88%" y2="45%"
            stroke="#0d9488"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <line
            x1="64%" y1="58%"
            x2="88%" y2="45%"
            stroke="#5eead4"
            strokeWidth="2"
            className="animate-pipe-particles"
          />
        </svg>

        {/* Interactive GIS Node Markers */}
        {nodes.map((node) => {
          const isSelected = activeNodeId === node.id;
          const isOrigin = earliestOrigin === node.id;
          const hasAnomaly = (isOrigin || (isLeaking && node.id === 'pipeline'));

          return (
            <div
              key={node.id}
              onClick={() => {
                setActiveNodeId(node.id);
                onSelectStage && onSelectStage(node.id);
              }}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            >
              {/* Pulsing Sonar Ring for Incident/Anomaly */}
              {hasAnomaly && (
                <div className="absolute -inset-4 rounded-full animate-leak-sonar pointer-events-none" />
              )}
              
              {!hasAnomaly && isSelected && (
                <div className="absolute -inset-3 rounded-full animate-sonar pointer-events-none" />
              )}

              {/* Node Circular Badge */}
              <div className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 shadow-lg ${
                hasAnomaly
                  ? 'bg-rose-600 text-white ring-4 ring-rose-500/30'
                  : (isSelected 
                      ? 'bg-cyan-500 text-slate-950 font-black ring-4 ring-cyan-500/30' 
                      : 'bg-slate-800 text-slate-300 border border-slate-700 hover:border-cyan-400')
              }`}>
                {node.icon}
              </div>

              {/* Node Title & Quick Readout Tag */}
              <div className="absolute top-14 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900/90 border border-slate-700 px-2.5 py-1 rounded-xl text-center shadow-xl pointer-events-none">
                <span className="text-[11px] font-bold text-white block">
                  {node.name}
                </span>
                {node.stage && (
                  <span className="text-[10px] text-cyan-400 font-mono font-semibold">
                    {layerMode === 'pressure' 
                      ? `${node.stage.sensors.pressure} bar` 
                      : (layerMode === 'quality' 
                          ? `${node.stage.sensors.turbidity} NTU` 
                          : `${node.stage.sensors.turbidity} NTU | ${node.stage.sensors.pressure} bar`)}
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* Legend Overlay */}
        <div className="absolute bottom-3 left-3 bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl text-[10px] text-slate-400 space-y-1 backdrop-blur-sm pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
            <span>Nominal Pipe Flow</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
            <span>Detected Leakage / Anomaly</span>
          </div>
        </div>

      </div>

      {/* Selected Node Telemetry & XAI Quick-Link Bar */}
      {activeNode && activeNode.stage && (
        <div className="relative z-10 mt-6 p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                Active Station Readout
              </span>
              <span className="text-xs text-slate-500">• {activeNode.stage.location}</span>
            </div>
            <h4 className="text-base font-bold text-white mt-0.5">
              {activeNode.name}
            </h4>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div>
              <span className="text-[10px] text-slate-500 block uppercase">Turbidity</span>
              <span className="font-bold text-white">{activeNode.stage.sensors.turbidity} NTU</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block uppercase">Pressure</span>
              <span className="font-bold text-white">{activeNode.stage.sensors.pressure} bar</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block uppercase">pH Level</span>
              <span className="font-bold text-white">{activeNode.stage.sensors.ph}</span>
            </div>

            <button
              onClick={() => onOpenXaiModal && onOpenXaiModal()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shrink-0 font-sans"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explainable AI</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
