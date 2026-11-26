import React, { useState } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  UserCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { api } from '../services/api';

export default function AlertManagementPanel({ 
  alerts = [], 
  onRefresh, 
  onOpenXai 
}) {
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [actingId, setActingId] = useState(null);

  const getBadgeStyle = (category) => {
    switch (category) {
      case 'Critical Investigation Required':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/50 animate-pulse';
      case 'High Risk':
        return 'bg-orange-500/20 text-orange-300 border-orange-500/50';
      case 'Warning':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/50';
      case 'Information':
      default:
        return 'bg-sky-500/20 text-sky-300 border-sky-500/50';
    }
  };

  const handleAcknowledge = async (alertId) => {
    setActingId(alertId);
    try {
      await api.acknowledgeAlert(alertId, 'Duty Water Engineer');
      onRefresh && onRefresh();
    } catch (e) {
      console.error('Failed to acknowledge alert:', e);
    } finally {
      setActingId(null);
    }
  };

  const handleResolve = async (alertId) => {
    setActingId(alertId);
    try {
      await api.resolveAlert(alertId);
      onRefresh && onRefresh();
    } catch (e) {
      console.error('Failed to resolve alert:', e);
    } finally {
      setActingId(null);
    }
  };

  const filteredAlerts = filterCategory === 'ALL' 
    ? alerts 
    : alerts.filter(a => a.category.toLowerCase().includes(filterCategory.toLowerCase()));

  return (
    <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl backdrop-blur-md">
      
      {/* Header and Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
            <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider bg-rose-950/80 px-2.5 py-0.5 rounded-full border border-rose-800">
              Intelligent Alert Management
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            Active Grid Incident Surveillance
          </h3>
          <p className="text-xs text-slate-400">
            Automated threshold evaluation, acknowledgement workflow, and audit logging
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 rounded-2xl border border-slate-800">
          {['ALL', 'Critical', 'Warning', 'Information'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filterCategory === cat
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => {
          const isCritical = alert.category === 'Critical Investigation Required';

          return (
            <div
              key={alert.id}
              className={`rounded-2xl p-5 border transition-all duration-200 ${
                alert.status === 'Active'
                  ? (isCritical ? 'bg-rose-950/30 border-rose-800/80' : 'bg-slate-950 border-slate-800')
                  : 'bg-slate-950/60 border-slate-800/50 opacity-80'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                
                {/* Alert Info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-mono font-bold text-cyan-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {alert.id}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getBadgeStyle(alert.category)}`}>
                      {alert.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      alert.status === 'Active' 
                        ? 'bg-rose-500/20 text-rose-300' 
                        : (alert.status === 'Acknowledged' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300')
                    }`}>
                      Status: {alert.status}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white mb-1">
                    {alert.title}
                  </h4>

                  <p className="text-xs text-slate-400 flex items-center gap-1 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                    <span>{alert.location}</span>
                    <span className="text-slate-600">•</span>
                    <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0 ml-1" />
                    <span>{new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </p>

                  {alert.explanation && (
                    <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1">
                      <p><span className="text-cyan-400 font-bold">Detection:</span> {alert.explanation.whatDetected}</p>
                      <p><span className="text-teal-400 font-bold">Recommended:</span> {alert.explanation.investigationAction}</p>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-row md:flex-col items-center gap-2 shrink-0">
                  <button
                    onClick={() => onOpenXai && onOpenXai(alert)}
                    className="px-3 py-1.5 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Explainable AI</span>
                  </button>

                  {alert.status === 'Active' && (
                    <button
                      onClick={() => handleAcknowledge(alert.id)}
                      disabled={actingId === alert.id}
                      className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-all"
                    >
                      Acknowledge
                    </button>
                  )}

                  {alert.status === 'Acknowledged' && (
                    <button
                      onClick={() => handleResolve(alert.id)}
                      disabled={actingId === alert.id}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark Resolved</span>
                    </button>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
