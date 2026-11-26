import React from 'react';
import { 
  TrendingUp, 
  Sparkles, 
  Clock, 
  ShieldAlert, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';

export default function PredictiveAnalyticsView({ predictiveData }) {
  if (!predictiveData) return null;

  const {
    futureRisk,
    trendDirection,
    confidenceScore,
    currentTurbidity,
    forecastTimeline = [],
    modelExplanation,
    advisory
  } = predictiveData;

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Critical': return 'text-rose-400 bg-rose-950/80 border-rose-800';
      case 'High': return 'text-amber-400 bg-amber-950/80 border-amber-800';
      case 'Low':
      default:
        return 'text-emerald-400 bg-emerald-950/80 border-emerald-800';
    }
  };

  return (
    <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl backdrop-blur-md">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider bg-cyan-950/80 px-2.5 py-0.5 rounded-full border border-cyan-800">
              Predictive Autoregressive Analytics
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            24-Hour Water Quality Forecast Curve
          </h3>
          <p className="text-xs text-slate-400">
            Spatial-temporal forecasting with 95% statistical confidence intervals
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${getRiskColor(futureRisk)}`}>
            {futureRisk.toUpperCase()} FUTURE RISK
          </div>
          <div className="bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-mono text-cyan-400">
            Confidence: <span className="font-bold text-white">{confidenceScore}%</span>
          </div>
        </div>
      </div>

      {/* Predictive Chart */}
      <div className="h-72 w-full mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={forecastTimeline} margin={{ top: 10, right: 20, bottom: 20, left: 0 }}>
            <defs>
              <linearGradient id="predictiveBand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <YAxis label={{ value: 'Turbidity (NTU)', angle: -90, position: 'insideLeft', fill: '#06b6d4', fontSize: 10 }} tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Area type="monotone" dataKey="upperBound" name="Confidence Upper Bound" stroke="transparent" fill="url(#predictiveBand)" />
            <Area type="monotone" dataKey="lowerBound" name="Confidence Lower Bound" stroke="transparent" fill="#0f172a" />
            <Line type="monotone" dataKey="predicted" name="AI Forecast (NTU)" stroke="#22d3ee" strokeWidth={3} dot={{ r: 5, fill: '#0891b2' }} />
            <Line type="monotone" dataKey="measured" name="Measured Sensor Feed" stroke="#34d399" strokeWidth={3} dot={{ r: 6, fill: '#059669' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Advisory Guidance & Model Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
          <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            Algorithmic Lag Model
          </span>
          <p className="text-slate-300 leading-relaxed">
            {modelExplanation}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
          <span className="text-[11px] font-bold text-teal-400 uppercase tracking-wider block mb-1">
            Engineering Advisory
          </span>
          <p className="text-slate-300 leading-relaxed">
            {advisory}
          </p>
        </div>
      </div>

    </div>
  );
}
