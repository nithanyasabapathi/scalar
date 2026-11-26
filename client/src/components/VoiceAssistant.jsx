import React, { useState, useEffect } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  RotateCcw, 
  Sparkles, 
  HelpCircle, 
  AlertTriangle,
  CheckCircle2,
  FileText,
  Activity,
  ArrowRight
} from 'lucide-react';
import { translations } from '../services/translations';
import { speechService } from '../services/speechService';
import { api } from '../services/api';

export default function VoiceAssistant({ 
  currentLang, 
  onActionTrigger, 
  ttsEnabled,
  onOpenComplaintModal
}) {
  const t = translations[currentLang] || translations.en;
  
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [conversation, setConversation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  // Suggested questions based on prompt requirements
  const promptChips = [
    { text: t.q1, key: 'alert' },
    { text: t.q2, key: 'yellow_water' },
    { text: t.q3, key: 'water_cut' },
    { text: t.q4, key: 'report' },
    { text: t.q5, key: 'status' }
  ];

  const handleStartListening = () => {
    setErrorMsg(null);
    setIsListening(true);
    setTranscript('');

    speechService.startListening(
      currentLang,
      (spokenText) => {
        setIsListening(false);
        setTranscript(spokenText);
        handleSendQuery(spokenText);
      },
      (error) => {
        setIsListening(false);
        console.warn('Speech error:', error);
        if (error === 'no-speech' || error === 'audio-capture') {
          handleSendQuery('uh'); // Triggers polite clarification
        } else {
          setErrorMsg('Microphone note: Speech recognition needs browser permission. You can also tap any quick question below or type your query.');
        }
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleStopListening = () => {
    speechService.stopListening();
    setIsListening(false);
  };

  const handleSendQuery = async (queryText) => {
    if (!queryText || queryText.trim().length === 0) return;
    setIsProcessing(true);
    setErrorMsg(null);

    try {
      const result = await api.processVoice(queryText, currentLang);
      setConversation({
        query: queryText,
        ...result
      });

      // Play audio response if TTS enabled
      if (ttsEnabled && result.response) {
        speechService.speak(result.response, currentLang);
      }

      // Check if complaint modal should open
      if (result.actionSuggested === 'OPEN_COMPLAINT_MODAL') {
        onOpenComplaintModal();
      }
    } catch (e) {
      console.error('Failed to process voice query:', e);
      setErrorMsg('Network error while processing voice inquiry. Please retry.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleChipClick = (questionText) => {
    setTranscript(questionText);
    handleSendQuery(questionText);
  };

  const handleRepeatVoice = () => {
    if (conversation && conversation.response) {
      speechService.speak(conversation.response, currentLang);
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-sky-500/10 via-white to-slate-50 py-10 px-4 sm:px-6 lg:px-8 border-b border-sky-100">
      
      {/* Background soft water ripples */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-sky-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto text-center">
        
        {/* Accessible Heading & Intro */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 border border-sky-200">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          <span>Voice-First AI Citizen Assistant</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          {t.appName}
        </h2>
        
        <p className="mt-2 text-base sm:text-lg font-medium text-slate-600 max-w-2xl mx-auto">
          {t.subtitle}
        </p>

        <p className="mt-1 text-sm text-slate-500 max-w-xl mx-auto">
          {t.tagline}
        </p>

        {/* Primary Interactive Voice Orb (Designed for Elderly / Low Literacy) */}
        <div className="mt-8 flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center">
            
            {/* Outer animated pulsation rings */}
            <div 
              className={`absolute w-36 h-36 rounded-full transition-all duration-700 pointer-events-none ${
                isListening 
                  ? 'animate-voice-listening bg-red-400/20' 
                  : 'animate-voice-ripple bg-sky-400/20'
              }`}
            />
            
            <button
              onClick={isListening ? handleStopListening : handleStartListening}
              disabled={isProcessing}
              aria-label={isListening ? t.listeningBtn : t.speakBtn}
              className={`relative z-10 w-28 h-28 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all transform active:scale-95 duration-200 ${
                isListening
                  ? 'bg-gradient-to-tr from-red-600 to-rose-500 text-white scale-105 shadow-red-500/50'
                  : 'bg-gradient-to-tr from-sky-600 via-sky-500 to-teal-500 text-white hover:scale-105 shadow-sky-500/40'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-10 h-10 animate-bounce" />
                  <span className="text-[11px] font-bold mt-1 tracking-wide uppercase">Stop</span>
                </>
              ) : (
                <>
                  <Mic className="w-10 h-10" />
                  <span className="text-[11px] font-bold mt-1 tracking-wide uppercase">Speak</span>
                </>
              )}
            </button>
          </div>

          {/* Status Text & Sound Wave Indicator */}
          <div className="mt-4 flex items-center gap-2">
            {isListening && (
              <div className="flex items-center gap-1 h-6">
                <span className="w-1 bg-red-500 rounded-full wave-bar-1"></span>
                <span className="w-1 bg-red-500 rounded-full wave-bar-2"></span>
                <span className="w-1 bg-red-500 rounded-full wave-bar-3"></span>
                <span className="w-1 bg-red-500 rounded-full wave-bar-4"></span>
                <span className="w-1 bg-red-500 rounded-full wave-bar-5"></span>
              </div>
            )}
            
            <p className={`text-sm font-bold ${isListening ? 'text-red-600 animate-pulse' : 'text-slate-700'}`}>
              {isListening 
                ? t.listeningBtn 
                : (isProcessing ? t.processingBtn : t.heroPrompt)
              }
            </p>
          </div>

          {/* Quick Voice Prompt Chips */}
          <div className="mt-6 w-full max-w-3xl">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              {t.quickQuestions}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {promptChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleChipClick(chip.text)}
                  className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white text-slate-700 hover:text-sky-700 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 shadow-sm transition-all text-left flex items-center gap-1.5"
                >
                  <Volume2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>{chip.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Error / Fallback Notification */}
          {errorMsg && (
            <div className="mt-4 max-w-md mx-auto p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs flex items-start gap-2 text-left">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p>{errorMsg}</p>
              </div>
            </div>
          )}

          {/* Dynamic AI Conversational Response Card */}
          {conversation && (
            <div className="mt-6 w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-sky-100 p-6 text-left transition-all">
              
              {/* User Query Echo */}
              <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0 font-bold text-xs">
                  YOU
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Spoken Query</p>
                  <p className="text-base font-semibold text-slate-800 italic">
                    "{conversation.query}"
                  </p>
                </div>
              </div>

              {/* NEER AI Response */}
              <div className="mt-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-600 to-teal-500 flex items-center justify-center text-white shrink-0 shadow-sm">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
                      NEER Voice Response ({conversation.intent || 'ANALYSIS'})
                    </span>
                    <button
                      onClick={handleRepeatVoice}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-sky-700 hover:bg-sky-50 transition-colors"
                      title="Read aloud again"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-sky-600" />
                      <span>Replay</span>
                    </button>
                  </div>

                  {/* Accessible high-contrast, large text for elderly users */}
                  <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                    {conversation.response}
                  </p>

                  {/* Clarification prompt handling */}
                  {conversation.intent === 'CLARIFICATION_REQUESTED' && (
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between">
                      <p className="text-xs text-blue-800">
                        Please try speaking clearly or choose from the quick questions above.
                      </p>
                      <button
                        onClick={handleStartListening}
                        className="px-3 py-1 bg-sky-600 text-white rounded-lg text-xs font-bold hover:bg-sky-700"
                      >
                        Try Speaking Again
                      </button>
                    </div>
                  )}

                  {/* Contextual Action Shortcut */}
                  {conversation.actionSuggested === 'REGISTER_COMPLAINT' && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500">Need immediate field squad inspection?</span>
                      <button
                        onClick={onOpenComplaintModal}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Register Water Complaint</span>
                      </button>
                    </div>
                  )}

                  {conversation.actionSuggested === 'VIEW_FINGERPRINT' && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500">View source of anomaly & propagation graph</span>
                      <button
                        onClick={() => onActionTrigger('fingerprint')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                      >
                        <Activity className="w-3.5 h-3.5" />
                        <span>View Event Fingerprint</span>
                      </button>
                    </div>
                  )}

                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
