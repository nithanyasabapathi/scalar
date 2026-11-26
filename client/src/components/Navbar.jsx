import React from 'react';
import { 
  Droplets, 
  Volume2, 
  VolumeX, 
  Cpu, 
  User, 
  Wrench, 
  Shield, 
  Languages,
  Sparkles,
  Bot,
  AlertTriangle
} from 'lucide-react';
import { supportedLanguages, translations, getTranslation } from '../services/translations';

export default function Navbar({ 
  currentLang, 
  onLangChange, 
  currentRole, 
  onRoleChange, 
  ttsEnabled, 
  onToggleTTS,
  hasAlert,
  onOpenEspModal,
  onOpenAssistantModal
}) {
  const t = translations[currentLang] || translations.en;

  return (
    <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-md border-b border-slate-800 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & NEER-TRACE AI Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 via-cyan-500 to-teal-400 text-slate-950 shadow-lg shadow-cyan-500/20">
              <Droplets className="w-7 h-7 text-white fill-current" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-cyan-400 border-2 border-slate-950 flex items-center justify-center" title="Live Telemetry Online">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
                  NEER-TRACE <span className="text-cyan-400 font-extrabold text-sm sm:text-base">AI</span>
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-cyan-950/80 text-cyan-300 border border-cyan-800">
                  <Sparkles className="w-3 h-3 mr-1 text-cyan-400" />
                  Water Intelligence
                </span>
                {hasAlert && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse">
                    Alert Active
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Voice-First Water Quality & Network Distribution Platform
              </p>
            </div>
          </div>

          {/* Right Controls: Role Switcher, Assistant, ESP32, Language */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* 3-Role View Mode Switcher: Citizen / Water Engineer / Administrator */}
            <div className="bg-slate-900/90 p-1 rounded-2xl flex items-center border border-slate-800">
              <button
                onClick={() => onRoleChange('citizen')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  currentRole === 'citizen'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Citizen Voice Portal"
              >
                <User className="w-3.5 h-3.5 text-cyan-300" />
                <span className="hidden lg:inline">{getTranslation(currentLang, 'roles.citizen', 'Citizen')}</span>
                <span className="lg:hidden">Citizen</span>
              </button>

              <button
                onClick={() => onRoleChange('engineer')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  currentRole === 'engineer'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Water Engineer Diagnostics"
              >
                <Wrench className="w-3.5 h-3.5 text-cyan-300" />
                <span className="hidden lg:inline">{getTranslation(currentLang, 'roles.engineer', 'Engineer')}</span>
                <span className="lg:hidden">Eng.</span>
              </button>

              <button
                onClick={() => onRoleChange('admin')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  currentRole === 'admin'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Administrator Operations"
              >
                <Shield className="w-3.5 h-3.5 text-cyan-300" />
                <span className="hidden lg:inline">{getTranslation(currentLang, 'roles.admin', 'Admin')}</span>
                <span className="lg:hidden">Admin</span>
              </button>
            </div>

            {/* NEER-TRACE AI Assistant Button */}
            <button
              onClick={onOpenAssistantModal}
              className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
              title="Launch NEER-TRACE AI Assistant"
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              <span className="hidden md:inline">AI Assistant</span>
            </button>

            {/* ESP32 Hardware Status Button */}
            <button
              onClick={onOpenEspModal}
              className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-300 text-xs font-medium hover:bg-teal-500/20 transition-colors"
              title="ESP32 IoT Hardware Architecture"
            >
              <Cpu className="w-3.5 h-3.5 text-teal-400" />
              <span>ESP32 Ready</span>
            </button>

            {/* Voice Audio Speaker Toggle */}
            <button
              onClick={onToggleTTS}
              className={`p-2 rounded-xl border transition-all ${
                ttsEnabled
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 hover:bg-cyan-500/30'
                  : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
              }`}
              title={ttsEnabled ? t.soundOn : t.soundOff}
              aria-label="Toggle voice feedback"
            >
              {ttsEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* 20-Language Global Multilingual Selector */}
            <div className="relative flex items-center bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-1 shadow-sm hover:border-cyan-500 transition-colors">
              <Languages className="w-4 h-4 text-cyan-400 mr-1.5 hidden sm:inline" />
              <select
                value={currentLang}
                onChange={(e) => onLangChange(e.target.value)}
                className="bg-transparent text-xs sm:text-sm font-bold text-white focus:outline-none cursor-pointer pr-1"
                aria-label="Select Language"
              >
                <optgroup label="Major Indian Languages" className="bg-slate-900 text-white font-bold">
                  {supportedLanguages.filter(l => l.region === 'India').map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.nativeName} ({lang.name})
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Global Languages" className="bg-slate-900 text-white font-bold">
                  {supportedLanguages.filter(l => l.region !== 'India').map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.nativeName} ({lang.name})
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
