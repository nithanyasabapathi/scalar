import React, { useState } from 'react';
import { 
  Search, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  UserCheck, 
  MapPin, 
  Tag, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { translations } from '../services/translations';

export default function ComplaintTracker({ complaints = [], currentLang = 'en' }) {
  const t = translations[currentLang] || translations.en;
  const [searchId, setSearchId] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState(complaints[0] || null);

  const statuses = ['Submitted', 'Under Review', 'Assigned', 'Resolved', 'Closed'];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Submitted': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Under Review': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Assigned': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Resolved': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Closed': return 'bg-slate-100 text-slate-700 border-slate-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchId) return;
    const found = complaints.find(c => c.id.toLowerCase().includes(searchId.toLowerCase().trim()));
    if (found) {
      setSelectedComplaint(found);
    }
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-4">
          <div>
            <h4 className="text-xl sm:text-2xl font-black text-slate-900">
              Complaint Status Tracker
            </h4>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Enter your ticket ID to check the latest municipal inspection status
            </p>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Search Ticket ID (e.g. 1042)"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm shrink-0"
            >
              Track
            </button>
          </form>
        </div>

        {/* Selected Complaint Tracking Details */}
        {selectedComplaint ? (
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200/80">
              <div className="flex items-center gap-3">
                <span className="text-lg font-black font-mono text-sky-700">
                  {selectedComplaint.id}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusColor(selectedComplaint.status)}`}>
                  {selectedComplaint.status}
                </span>
                <span className="text-xs font-bold text-slate-500 bg-slate-200 px-2 py-0.5 rounded-md">
                  Priority: {selectedComplaint.priority}
                </span>
              </div>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Submitted: {new Date(selectedComplaint.createdAt).toLocaleDateString()} {new Date(selectedComplaint.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>

            {/* Stepper Progress Bar */}
            <div className="py-4">
              <div className="grid grid-cols-5 gap-2 text-center">
                {statuses.map((step, idx) => {
                  const currentIdx = statuses.indexOf(selectedComplaint.status);
                  const isDone = idx <= currentIdx;
                  const isCurrent = idx === currentIdx;

                  return (
                    <div key={step} className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 transition-all ${
                        isCurrent
                          ? 'bg-sky-600 text-white ring-4 ring-sky-200'
                          : (isDone ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500')
                      }`}>
                        {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>
                      <span className={`text-[10px] sm:text-xs font-bold ${
                        isCurrent ? 'text-sky-700' : (isDone ? 'text-slate-800' : 'text-slate-400')
                      }`}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Complaint Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200/80 text-xs sm:text-sm">
              <div>
                <span className="text-xs text-slate-400 font-semibold block">Locality</span>
                <span className="font-bold text-slate-800">{selectedComplaint.area}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-semibold block">Category</span>
                <span className="font-bold text-slate-800">{selectedComplaint.category}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-semibold block">Assigned Squad</span>
                <span className="font-bold text-slate-800">{selectedComplaint.assignedTeam || 'DMA Inspection Squad'}</span>
              </div>
            </div>

            {selectedComplaint.description && (
              <div className="mt-3 p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-600 italic">
                "{selectedComplaint.description}"
              </div>
            )}

          </div>
        ) : (
          <p className="text-sm text-slate-500 text-center py-4">
            No complaint selected. Enter a ticket ID above.
          </p>
        )}

      </div>
    </div>
  );
}
