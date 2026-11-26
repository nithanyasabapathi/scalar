import React from 'react';
import { 
  CloudRain, 
  TrendingUp, 
  AlertTriangle, 
  Info, 
  Calendar,
  Layers,
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Bar, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';
import { translations } from '../services/translations';

export default function RainfallRiskView({ rainfallData, currentLang = 'en' }) {
  const t = translations[currentLang] || translations.en;

  if (!rainfallData) return null;

  const {
    history = [],
    currentRainfallMm,
    peakRainfallMm,
    rawCatchmentTurbidityNtu,
    correlationCoefficient,
    runoffLagHours,
    riskLevel,
    riskAdvisory,
    scientificDisclaimer
  } = rainfallData;

  const getRiskBadge = (lvl) => {
    switch (lvl) {
      case 'HIGH':
        return 'bg-rose-50 text-rose-700 border-rose-300';
      case 'MODERATE':
        return 'bg-amber-50 text-amber-700 border-amber-300';
      case 'LOW':
      default:
        return 'bg-emerald-50 text-emerald-700 border-emerald-300';
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CloudRain className="w-4 h-4 text-sky-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-sky-800 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
              Hydrological Precipitation Intelligence
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.rainfallTitle}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            {t.rainfallSubtitle}
          </p>
        </div>

        {/* Risk Status Indicator */}
        <div className={`px-4 py-2 rounded-2xl border flex items-center gap-3 ${getRiskBadge(riskLevel)}`}>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider block">Catchment Runoff Risk</span>
            <span className="text-base font-black">{riskLevel} PRECIPITATION RISK</span>
          </div>
          <AlertTriangle className="w-5 h-5 shrink-0" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Dual Axis Chart: Rainfall (Bar) vs Turbidity (Line) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-base font-bold text-slate-900">
                Rainfall vs. Raw Intake Turbidity Lag
              </h4>
              <p className="text-xs text-slate-400">
                Blue bars represent daily precipitation (mm); Teal line represents raw intake turbidity (NTU)
              </p>
            </div>
            <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-200">
              Lag: ~{runoffLagHours} Hours
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={history} margin={{ top: 10, right: 20, bottom: 20, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis yAxisId="left" orientation="left" stroke="#0284c7" label={{ value: 'Rainfall (mm)', angle: -90, position: 'insideLeft', fill: '#0284c7', fontSize: 10 }} />
                <YAxis yAxisId="right" orientation="right" stroke="#0d9488" label={{ value: 'Turbidity (NTU)', angle: 90, position: 'insideRight', fill: '#0d9488', fontSize: 10 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px', border: 'none' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar yAxisId="left" dataKey="rainfall_mm" name="Rainfall (mm)" fill="#38bdf8" radius={[4, 4, 0, 0]} barSize={24} />
                <Line yAxisId="right" type="monotone" dataKey="turbidity_source_ntu" name="Source Turbidity (NTU)" stroke="#0d9488" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line yAxisId="right" type="monotone" dataKey="turbidity_tap_ntu" name="Tap Turbidity (NTU)" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Statistical Summary & Risk Advisory Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="text-base font-bold text-slate-900 mb-4">
              Statistical Runoff Metrics
            </h4>

            <div className="space-y-4">
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 font-semibold uppercase">Correlation Index (r)</span>
                  <p className="text-xl font-black text-slate-800">{correlationCoefficient}</p>
                </div>
                <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                  Strong Positive
                </span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 font-semibold uppercase">Catchment Peak Rain</span>
                  <p className="text-xl font-black text-slate-800">{peakRainfallMm} mm</p>
                </div>
                <span className="text-xs text-slate-500 font-medium">Over 7 days</span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 font-semibold uppercase">Hydrological Lag</span>
                  <p className="text-xl font-black text-slate-800">4.5 hrs</p>
                </div>
                <span className="text-xs text-slate-500 font-medium">Runoff delay</span>
              </div>
            </div>

            <div className="mt-5 p-4 rounded-2xl bg-sky-50 border border-sky-100">
              <span className="text-xs font-bold text-sky-800 block mb-1">
                Advisory Guidance
              </span>
              <p className="text-xs text-sky-700 leading-relaxed">
                {riskAdvisory}
              </p>
            </div>
          </div>

          {/* Scientific disclaimer */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-400">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
            <p>{scientificDisclaimer}</p>
          </div>

        </div>

      </div>

    </section>
  );
}
