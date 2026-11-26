import React, { useState } from 'react';
import { 
  X, 
  Mic, 
  MicOff, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  MapPin, 
  Phone, 
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { speechService } from '../services/speechService';
import { api } from '../services/api';
import { translations } from '../services/translations';

export default function CitizenComplaintModal({ 
  isOpen, 
  onClose, 
  onComplaintSubmitted,
  currentLang = 'en'
}) {
  const t = translations[currentLang] || translations.en;

  const [area, setArea] = useState('Ward 14, Anna Nagar West');
  const [category, setCategory] = useState('Discoloured Water');
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('');
  const [isVoiceRecording, setIsVoiceRecording] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  if (!isOpen) return null;

  const problemCategories = [
    'Discoloured Water',
    'Unusual Smell or Appearance',
    'Irregular Water Supply',
    'Low Water Pressure',
    'Suspected Pipeline Leakage'
  ];

  const handleVoiceRecord = () => {
    if (isVoiceRecording) {
      speechService.stopListening();
      setIsVoiceRecording(false);
      return;
    }

    setIsVoiceRecording(true);
    speechService.startListening(
      currentLang,
      (text) => {
        setIsVoiceRecording(false);
        setDescription((prev) => (prev ? `${prev} ${text}` : text));
      },
      (err) => {
        setIsVoiceRecording(false);
        console.warn('Voice record error:', err);
      },
      () => {
        setIsVoiceRecording(false);
      }
    );
  };

  const handleProceedToConfirm = (e) => {
    e.preventDefault();
    if (!area || !category) return;
    setShowConfirmation(true);

    // Speak confirmation prompt if speech is enabled
    speechService.speak(
      `Please confirm your complaint for ${category} in ${area} before submitting.`,
      currentLang
    );
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        area,
        category,
        description: description || 'Voice registered water complaint',
        contact: contact || 'Citizen User',
        language: currentLang,
        priority: category.includes('Discoloured') || category.includes('Leakage') ? 'High' : 'Medium'
      };

      const result = await api.submitComplaint(payload);
      setSubmittedTicket(result);
      onComplaintSubmitted && onComplaintSubmitted(result);

      speechService.speak(
        `Your water complaint has been registered. Your tracking ID is ${result.id}.`,
        currentLang
      );
    } catch (e) {
      console.error('Failed to submit complaint:', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmittedTicket(null);
    setShowConfirmation(false);
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-sky-600 to-teal-600 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-6 h-6" />
            <div>
              <h3 className="text-lg font-black tracking-tight">
                {t.complaintTitle}
              </h3>
              <p className="text-xs text-sky-100">
                Voice-guided water complaint registration
              </p>
            </div>
          </div>
          <button 
            onClick={handleResetAndClose}
            className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          
          {submittedTicket ? (
            /* Success confirmation screen */
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-1">
                Complaint Registered!
              </h4>
              <p className="text-sm text-slate-600 mb-6">
                Your report has been received and routed to the municipal water inspection squad.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 max-w-sm mx-auto mb-6">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                  Tracking Complaint ID
                </span>
                <span className="text-2xl font-black text-sky-600 font-mono tracking-wider">
                  {submittedTicket.id}
                </span>
                <p className="text-xs text-slate-500 mt-1">
                  Keep this ID to track inspection status via voice or web.
                </p>
              </div>

              <button
                onClick={handleResetAndClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md transition-all"
              >
                Done
              </button>
            </div>
          ) : showConfirmation ? (
            /* Confirmation step before final saving */
            <div>
              <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl mb-6">
                <div className="flex items-center gap-2 text-sky-800 font-bold text-sm mb-1">
                  <Sparkles className="w-4 h-4 text-sky-600" />
                  <span>Please Confirm Your Details</span>
                </div>
                <p className="text-xs text-sky-700">
                  Please review the information below before our AI system registers your ticket with the authority.
                </p>
              </div>

              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-6 text-sm">
                <div>
                  <span className="text-xs text-slate-400 font-semibold block">Area / Locality</span>
                  <span className="font-bold text-slate-800">{area}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block">Problem Category</span>
                  <span className="font-bold text-slate-800">{category}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block">Description / Voice Note</span>
                  <span className="text-slate-700 italic">
                    "{description || 'Reported via NEER voice system'}"
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block">Contact Number</span>
                  <span className="font-bold text-slate-800">{contact || 'Anonymous Citizen'}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowConfirmation(false)}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-colors"
                >
                  Edit Information
                </button>
                <button
                  type="button"
                  onClick={handleFinalSubmit}
                  disabled={isSubmitting}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 text-white font-bold text-sm hover:shadow-lg transition-all"
                >
                  {isSubmitting ? 'Registering...' : 'Confirm & Submit'}
                </button>
              </div>
            </div>
          ) : (
            /* Complaint Input Form */
            <form onSubmit={handleProceedToConfirm} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Locality / Ward / Area *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. Ward 14, Anna Nagar West"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Problem Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium bg-white"
                >
                  {problemCategories.map((cat, idx) => (
                    <option key={idx} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Problem Details (Speak or Type)
                  </label>
                  <button
                    type="button"
                    onClick={handleVoiceRecord}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                      isVoiceRecording 
                        ? 'bg-red-500 text-white animate-pulse' 
                        : 'bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100'
                    }`}
                  >
                    {isVoiceRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    <span>{isVoiceRecording ? 'Listening...' : 'Speak Details'}</span>
                  </button>
                </div>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what you see or smell (e.g., tap water came out brownish with low pressure since 8 AM)..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Contact Mobile Number (Optional)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="e.g. 98401XXXXX (For SMS status alerts)"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
                >
                  Review & Confirm Complaint
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
