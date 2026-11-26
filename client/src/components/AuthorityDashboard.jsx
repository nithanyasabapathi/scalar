import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Download, 
  FileSpreadsheet, 
  FileCode, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Activity, 
  Cpu, 
  Filter, 
  Layers,
  ArrowUpRight,
  TrendingUp,
  RotateCcw,
  Sparkles,
  Users,
  Wrench,
  Shield
} from 'lucide-react';
import { api } from '../services/api';
import { translations, getTranslation } from '../services/translations';

export default function AuthorityDashboard({ 
  authorityData, 
  onRefresh, 
  onOpenEspModal,
  onOpenXaiModal,
  currentLang = 'en',
  currentRole = 'engineer'
}) {
  const t = translations[currentLang] || translations.en;
  const [updatingId, setUpdatingId] = useState(null);

  if (!authorityData) {
    return (
      <div className="py-20 text-center text-slate-400">
        Loading Municipal Authority Command telemetry...
      </div>
    );
  }

  const {
    summary = {},
    stages = [],
    fingerprint = {},
    complaints = [],
    devices = [],
    wqi = {},
    leakage = {}
  } = authorityData;

  const handleStatusChange = async (complaintId, newStatus) => {
    setUpdatingId(complaintId);
    try {
      await api.updateComplaint(complaintId, { status: newStatus });
      onRefresh && onRefresh();
    } catch (e) {
      console.error('Failed to update complaint status:', e);
    } finally {
      setUpdatingId(null);
    }
  };

  const handlePriorityChange = async (complaintId, newPriority) => {
    setUpdatingId(complaintId);
    try {
      await api.updateComplaint(complaintId, { priority: newPriority });
      onRefresh && onRefresh();
    } catch (e) {
      console.error('Failed to update complaint priority:', e);
    } finally {
      setUpdatingId(null);
    }
  };

  const getAlertBadge = (lvl) => {
    switch (lvl) {
      case 'CRITICAL':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/50';
      case 'HIGH':
      case 'Warning':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/50';
      case 'Information':
      case 'LOW':
      default:
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50';
    }
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 text-slate-100">
      
      {/* Dashboard Mission Header with Role Badge */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-950/80 px-2.5 py-0.5 rounded-full border border-cyan-800">
              {currentRole === 'engineer' ? 'Engineering Diagnostic View' : 'Administrative Governance View'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {t.authorityTitle}
          </h2>
          <p className="text-sm text-slate-400">
            {currentRole === 'engineer' 
              ? 'Telemetry analytics, hydraulic leak localization, and explainable AI diagnostics' 
              : 'System-wide monitoring, complaint dispatching, and compliance audit reporting'}
          </p>
        </div>

        {/* Action Controls & Report Download */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onRefresh}
            className="p-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors shadow-sm"
            title="Refresh Telemetry"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenXaiModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold transition-all shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Explainable AI</span>
          </button>

          <a
            href={api.getExportUrl('csv')}
            download="NEER-TRACE-Water-Audit-Report.csv"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500 text-slate-300 hover:text-white text-xs font-bold transition-all shadow-sm"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export CSV</span>
          </a>

          <a
            href={api.getExportUrl('json')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download Audit (JSON)</span>
          </a>
        </div>
      </div>

      {/* KPI Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Monitoring Stations */}
        <div className="bg-slate-900/90 rounded-3xl p-5 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Stations Online</span>
            <Activity className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{summary.totalStations || 4}</span>
            <span className="text-xs font-semibold text-emerald-400">4 Active Nodes</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Source &bull; WTP &bull; DMA-04 &bull; Ward 14</p>
        </div>

        {/* Active Grid Alerts */}
        <div className="bg-slate-900/90 rounded-3xl p-5 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Active Alerts</span>
            <AlertTriangle className={`w-5 h-5 ${fingerprint.eventType !== 'NOMINAL' ? 'text-rose-400 animate-bounce' : 'text-slate-500'}`} />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{summary.activeAlerts || 0}</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${getAlertBadge(fingerprint.severity)}`}>
              {fingerprint.severity || 'LOW'}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            {fingerprint.eventType === 'NOMINAL' ? 'No active threshold breach' : fingerprint.eventType.replace(/_/g, ' ')}
          </p>
        </div>

        {/* Water Quality Index (WQI) Score */}
        <div className="bg-slate-900/90 rounded-3xl p-5 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">WQI Index</span>
            <Sparkles className="w-5 h-5 text-teal-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-cyan-400 font-mono">{summary.wqiScore || 86}</span>
            <span className="text-xs font-semibold text-slate-400">/ 100</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">BIS IS 10500 weighted quality index</p>
        </div>

        {/* Registered Citizen Complaints */}
        <div className="bg-slate-900/90 rounded-3xl p-5 border border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Open Complaints</span>
            <Clock className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{summary.openComplaints || 0}</span>
            <span className="text-xs font-semibold text-slate-400">In triage / assigned</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Total registered: {complaints.length}</p>
        </div>

      </div>

      {/* Location-wise Monitoring Station Telemetry Grid */}
      <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-black text-white">
              Location-Wise Monitoring Information
            </h3>
            <p className="text-xs text-slate-400">
              Continuous multi-stage sensor readings across the municipal network
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase text-[11px] tracking-wider">
                <th className="pb-3">Stage & Station</th>
                <th className="pb-3">Location</th>
                <th className="pb-3 text-right">Turbidity</th>
                <th className="pb-3 text-right">TDS (ppm)</th>
                <th className="pb-3 text-right">pH</th>
                <th className="pb-3 text-right">Pressure</th>
                <th className="pb-3 text-right">Flow Rate</th>
                <th className="pb-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {stages.map((stage) => (
                <tr key={stage.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-4">
                    <span className="font-bold text-white block">{stage.name}</span>
                    <span className="text-[11px] text-slate-500">{stage.type}</span>
                  </td>
                  <td className="py-4 text-slate-400">{stage.location}</td>
                  <td className="py-4 text-right font-mono font-bold text-cyan-300">
                    {stage.sensors.turbidity} NTU
                  </td>
                  <td className="py-4 text-right font-mono text-slate-300">
                    {stage.sensors.tds}
                  </td>
                  <td className="py-4 text-right font-mono text-slate-300">
                    {stage.sensors.ph}
                  </td>
                  <td className="py-4 text-right font-mono font-bold text-teal-300">
                    {stage.sensors.pressure} bar
                  </td>
                  <td className="py-4 text-right font-mono text-slate-300">
                    {stage.sensors.flowRate} {stage.id === 'household' ? 'L/m' : 'kL/h'}
                  </td>
                  <td className="py-4 text-center">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Citizen Complaints Management & Dispatch Desk */}
      <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-black text-white">
              Citizen Complaint Triage & Dispatch Desk
            </h3>
            <p className="text-xs text-slate-400">
              Manage incoming voice-registered water grievances and assign field squads
            </p>
          </div>
          <span className="text-xs font-bold text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
            {complaints.length} Total Complaints
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase text-[11px] tracking-wider">
                <th className="pb-3">Ticket ID</th>
                <th className="pb-3">Area & Category</th>
                <th className="pb-3">Details / Audio Note</th>
                <th className="pb-3">Priority</th>
                <th className="pb-3">Assigned Squad</th>
                <th className="pb-3">Current Status</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {complaints.map((c) => (
                <tr key={c.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 font-mono font-black text-cyan-400 whitespace-nowrap">
                    {c.id}
                  </td>
                  <td className="py-4">
                    <span className="font-bold text-white block">{c.category}</span>
                    <span className="text-xs text-slate-400">{c.area}</span>
                  </td>
                  <td className="py-4 text-slate-300 max-w-xs truncate" title={c.description}>
                    "{c.description}"
                  </td>
                  <td className="py-4">
                    <select
                      value={c.priority}
                      onChange={(e) => handlePriorityChange(c.id, e.target.value)}
                      className={`text-xs font-bold px-2 py-1 rounded-lg border focus:outline-none cursor-pointer bg-slate-950 ${
                        c.priority === 'High'
                          ? 'text-rose-400 border-rose-500/50'
                          : (c.priority === 'Medium' ? 'text-amber-400 border-amber-500/50' : 'text-slate-400 border-slate-700')
                      }`}
                    >
                      <option value="Critical">Critical</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </td>
                  <td className="py-4 text-xs font-semibold text-slate-300">
                    {c.assignedTeam || 'DMA-04 Rapid Inspection Unit'}
                  </td>
                  <td className="py-4">
                    <select
                      value={c.status}
                      onChange={(e) => handleStatusChange(c.id, e.target.value)}
                      disabled={updatingId === c.id}
                      className="text-xs font-bold px-2.5 py-1 rounded-xl border border-slate-700 bg-slate-950 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
                    >
                      <option value="Submitted">Submitted</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Assigned">Assigned</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                  <td className="py-4 text-right">
                    <span className="text-[11px] text-slate-500">
                      {new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
