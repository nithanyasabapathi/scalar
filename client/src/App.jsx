import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import AnimatedWaterBackground from './components/AnimatedWaterBackground';
import VoiceAssistant from './components/VoiceAssistant';
import WaterMonitoringStages from './components/WaterMonitoringStages';
import FingerprintingView from './components/FingerprintingView';
import InteractiveNetworkMap from './components/InteractiveNetworkMap';
import PredictiveAnalyticsView from './components/PredictiveAnalyticsView';
import LeakageIntelligenceView from './components/LeakageIntelligenceView';
import AlertManagementPanel from './components/AlertManagementPanel';
import CitizenComplaintModal from './components/CitizenComplaintModal';
import ComplaintTracker from './components/ComplaintTracker';
import RainfallRiskView from './components/RainfallRiskView';
import AuthorityDashboard from './components/AuthorityDashboard';
import ExplainableAiModal from './components/ExplainableAiModal';
import NeerTraceAssistantModal from './components/NeerTraceAssistantModal';
import Esp32Modal from './components/Esp32Modal';
import { api } from './services/api';
import { speechService } from './services/speechService';
import { translations, getTranslation, detectUserLanguage, applyLanguageDirection } from './services/translations';
import { 
  ShieldAlert, 
  Info, 
  Sparkles, 
  Bot, 
  Wrench, 
  Shield, 
  User, 
  Droplet
} from 'lucide-react';

export default function App() {
  const [currentLang, setCurrentLang] = useState(detectUserLanguage());
  const [currentRole, setCurrentRole] = useState('citizen'); // 'citizen', 'engineer', 'admin'
  const [ttsEnabled, setTtsEnabled] = useState(true);
  
  // Data State
  const [stages, setStages] = useState([]);
  const [scenario, setScenario] = useState('normal');
  const [fingerprint, setFingerprint] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [rainfallData, setRainfallData] = useState(null);
  const [authorityOverview, setAuthorityOverview] = useState(null);
  const [predictiveData, setPredictiveData] = useState(null);
  const [leakageData, setLeakageData] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [activeXaiData, setActiveXaiData] = useState(null);
  
  // Modals
  const [isComplaintModalOpen, setIsComplaintModalOpen] = useState(false);
  const [isEspModalOpen, setIsEspModalOpen] = useState(false);
  const [isAssistantModalOpen, setIsAssistantModalOpen] = useState(false);
  const [isXaiModalOpen, setIsXaiModalOpen] = useState(false);

  // References
  const fingerprintRef = useRef(null);
  const t = translations[currentLang] || translations.en;

  // Language change handler
  const handleLanguageChange = (newLang) => {
    setCurrentLang(newLang);
    localStorage.setItem('neer_lang', newLang);
    applyLanguageDirection(newLang);
  };

  useEffect(() => {
    applyLanguageDirection(currentLang);
  }, [currentLang]);

  // Initial & Periodic Telemetry Fetch
  const fetchAllData = async () => {
    try {
      const [
        readingsRes, 
        fpRes, 
        complaintsRes, 
        rainfallRes, 
        authRes,
        predRes,
        leakRes,
        alertsRes
      ] = await Promise.all([
        api.getReadings(),
        api.getFingerprint(),
        api.getComplaints(),
        api.getRainfallCorrelation(),
        api.getAuthorityOverview(),
        api.getPredictiveAnalytics(),
        api.getLeakageIntelligence(),
        api.getAlerts()
      ]);

      if (readingsRes.stages) {
        setStages(readingsRes.stages);
        setScenario(readingsRes.scenario);
      }
      setFingerprint(fpRes);
      setComplaints(complaintsRes);
      setRainfallData(rainfallRes);
      setAuthorityOverview(authRes);
      setPredictiveData(predRes);
      setLeakageData(leakRes);
      setAlerts(alertsRes);
    } catch (e) {
      console.warn('Telemetry polling notice:', e.message);
    }
  };

  useEffect(() => {
    fetchAllData();
    // Live polling every 3 seconds to reflect realistic IoT streaming fluctuations
    const interval = setInterval(fetchAllData, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleScenarioChange = async (newScenario) => {
    try {
      await api.setScenario(newScenario);
      fetchAllData();
    } catch (e) {
      console.error('Failed to change scenario:', e);
    }
  };

  const handleToggleTTS = () => {
    const newState = speechService.toggleTTS();
    setTtsEnabled(newState);
  };

  const handleActionTrigger = (action) => {
    if (action === 'fingerprint' && fingerprintRef.current) {
      fingerprintRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenXai = (specificAlert = null) => {
    if (specificAlert) {
      setActiveXaiData({
        alertId: specificAlert.id,
        title: specificAlert.title,
        category: specificAlert.category,
        location: specificAlert.location,
        timestamp: specificAlert.timestamp,
        status: specificAlert.status,
        assignedTo: specificAlert.assignedTo,
        ...specificAlert.explanation
      });
    } else {
      setActiveXaiData(null); // Will default to current critical alert
    }
    setIsXaiModalOpen(true);
  };

  const hasAlert = fingerprint && fingerprint.eventType !== 'NOMINAL';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white relative">
      
      {/* Premium Animated Water-Wave Background */}
      <AnimatedWaterBackground />

      {/* Top Navigation */}
      <Navbar
        currentLang={currentLang}
        onLangChange={handleLanguageChange}
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        ttsEnabled={ttsEnabled}
        onToggleTTS={handleToggleTTS}
        hasAlert={hasAlert}
        onOpenEspModal={() => setIsEspModalOpen(true)}
        onOpenAssistantModal={() => setIsAssistantModalOpen(true)}
      />

      {/* Mandatory Drinking-Water Safety Disclaimer Banner */}
      <div className="bg-sky-950/80 backdrop-blur-md text-sky-200 text-xs py-2 px-4 border-b border-sky-900/60 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
            <p className="leading-snug">
              <span className="font-bold text-white">{getTranslation(currentLang, 'disclaimerTitle', 'Notice')}: </span>
              {getTranslation(currentLang, 'disclaimerText', t.disclaimerText)}
            </p>
          </div>
          <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-sky-900 text-sky-200 border border-sky-800">
            BIS IS 10500 Guidelines
          </span>
        </div>
      </div>

      {/* Main View Area Tailored by Role */}
      <main className="flex-1 space-y-8 pb-16">
        
        {/* ROLE 1: CITIZEN VIEW */}
        {currentRole === 'citizen' && (
          <div>
            {/* 1. Voice-First Hero & Conversational AI Assistant */}
            <VoiceAssistant
              currentLang={currentLang}
              onActionTrigger={handleActionTrigger}
              ttsEnabled={ttsEnabled}
              onOpenComplaintModal={() => setIsComplaintModalOpen(true)}
            />

            {/* 2. IoT 4-Stage Monitoring Telemetry System */}
            <WaterMonitoringStages
              stages={stages}
              currentScenario={scenario}
              onSelectScenario={handleScenarioChange}
              currentLang={currentLang}
              onOpenEspModal={() => setIsEspModalOpen(true)}
            />

            {/* 3. Interactive GIS Network Map with Sonar Markers */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
              <InteractiveNetworkMap
                stages={stages}
                fingerprint={fingerprint}
                leakageData={leakageData}
                onOpenXaiModal={() => handleOpenXai()}
              />
            </div>

            {/* 4. Signature Feature: Water Event Fingerprinting */}
            <div ref={fingerprintRef}>
              <FingerprintingView
                fingerprint={fingerprint}
                currentLang={currentLang}
                onTriggerInspection={() => setIsComplaintModalOpen(true)}
              />
            </div>

            {/* 5. Citizen Complaint Tracking Desk */}
            <ComplaintTracker
              complaints={complaints}
              currentLang={currentLang}
            />

            {/* 6. Rainfall & Turbidity Risk Analysis */}
            <RainfallRiskView
              rainfallData={rainfallData}
              currentLang={currentLang}
            />
          </div>
        )}

        {/* ROLE 2: WATER ENGINEER VIEW */}
        {currentRole === 'engineer' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
            
            {/* Engineering Mission Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest block">
                  Field & SCADA Engineering Suite
                </span>
                <h2 className="text-2xl font-black text-white">
                  Hydraulic Diagnostics & Anomaly Investigation
                </h2>
              </div>
              <button
                onClick={() => handleOpenXai()}
                className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explainable AI Diagnostic</span>
              </button>
            </div>

            {/* 1. Interactive GIS Network Map */}
            <InteractiveNetworkMap
              stages={stages}
              fingerprint={fingerprint}
              leakageData={leakageData}
              onOpenXaiModal={() => handleOpenXai()}
            />

            {/* 2. Leakage Detection Intelligence */}
            <LeakageIntelligenceView
              leakageData={leakageData}
              onOpenXaiModal={() => handleOpenXai()}
            />

            {/* 3. Predictive Analytics Curve */}
            <PredictiveAnalyticsView
              predictiveData={predictiveData}
            />

            {/* 4. Active Alert Surveillance Desk */}
            <AlertManagementPanel
              alerts={alerts}
              onRefresh={fetchAllData}
              onOpenXai={handleOpenXai}
            />

            {/* 5. 4-Stage Sensor Telemetry Grid */}
            <WaterMonitoringStages
              stages={stages}
              currentScenario={scenario}
              onSelectScenario={handleScenarioChange}
              currentLang={currentLang}
              onOpenEspModal={() => setIsEspModalOpen(true)}
            />

            {/* 6. Fingerprinting Propagation Flow */}
            <FingerprintingView
              fingerprint={fingerprint}
              currentLang={currentLang}
              onTriggerInspection={() => setIsComplaintModalOpen(true)}
            />
          </div>
        )}

        {/* ROLE 3: ADMINISTRATOR OPERATIONS VIEW */}
        {currentRole === 'admin' && (
          <div>
            <AuthorityDashboard
              authorityData={authorityOverview}
              onRefresh={fetchAllData}
              onOpenEspModal={() => setIsEspModalOpen(true)}
              onOpenXaiModal={() => handleOpenXai()}
              currentLang={currentLang}
              currentRole={currentRole}
            />

            {/* Admin Alert Surveillance */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
              <AlertManagementPanel
                alerts={alerts}
                onRefresh={fetchAllData}
                onOpenXai={handleOpenXai}
              />
            </div>

            {/* Interactive Network Map for Municipal Administrators */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
              <InteractiveNetworkMap
                stages={stages}
                fingerprint={fingerprint}
                leakageData={leakageData}
                onOpenXaiModal={() => handleOpenXai()}
              />
            </div>
          </div>
        )}

      </main>

      {/* Floating NEER-TRACE AI Assistant Launcher Button */}
      <button
        onClick={() => setIsAssistantModalOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-gradient-to-tr from-sky-600 via-cyan-500 to-teal-400 text-slate-950 shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group ring-4 ring-cyan-500/20"
        title="Open NEER-TRACE AI Assistant"
      >
        <Bot className="w-6 h-6 text-slate-950" />
        <span className="hidden sm:inline text-xs font-black tracking-wide text-slate-950 uppercase pr-1">
          AI Assistant
        </span>
      </button>

      {/* Modals */}
      <CitizenComplaintModal
        isOpen={isComplaintModalOpen}
        onClose={() => setIsComplaintModalOpen(false)}
        onComplaintSubmitted={fetchAllData}
        currentLang={currentLang}
      />

      <NeerTraceAssistantModal
        isOpen={isAssistantModalOpen}
        onClose={() => setIsAssistantModalOpen(false)}
        currentLang={currentLang}
        currentRole={currentRole}
        onOpenComplaintModal={() => {
          setIsAssistantModalOpen(false);
          setIsComplaintModalOpen(true);
        }}
      />

      <ExplainableAiModal
        isOpen={isXaiModalOpen}
        onClose={() => setIsXaiModalOpen(false)}
        xaiData={activeXaiData}
      />

      <Esp32Modal
        isOpen={isEspModalOpen}
        onClose={() => setIsEspModalOpen(false)}
      />

      {/* Premium Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-900 mt-16 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-teal-400 flex items-center justify-center text-slate-950 font-black text-xl shadow-md">
              N
            </div>
            <div>
              <p className="text-white font-extrabold text-base">NEER-TRACE AI</p>
              <p className="text-slate-400 text-xs">
                Voice-First Intelligent Water Quality and Distribution Monitoring Platform
              </p>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-slate-400 font-medium">
              Empowering Smart Water Governance & Global Public Accessibility
            </p>
            <p className="text-slate-500 text-xs mt-1">
              Supports 20 Global & Indian Regional Languages &bull; Explainable AI &bull; IoT Hardware-Ready
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
