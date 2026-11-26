import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  Sparkles, 
  Bot, 
  User, 
  ShieldAlert, 
  RotateCcw,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { api } from '../services/api';
import { speechService } from '../services/speechService';
import { translations, getTranslation } from '../services/translations';

export default function NeerTraceAssistantModal({ 
  isOpen, 
  onClose, 
  currentLang = 'en',
  currentRole = 'citizen',
  onOpenComplaintModal
}) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: getTranslation(currentLang, 'assistantSubtitle', 'Hello! I am your NEER-TRACE AI Assistant. Ask me anything about water safety, network anomalies, pressure readings, or file a complaint.'),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: ['Is water safe today?', 'Check area leakages', 'View Water Quality Index']
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const chatBottomRef = useRef(null);

  const t = translations[currentLang] || translations.en;

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend = null) => {
    const query = textToSend || inputText;
    if (!query || query.trim().length === 0) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await api.sendChatMessage(query, currentLang, currentRole);
      
      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: response.suggestedActions || []
      };

      setMessages(prev => [...prev, aiMsg]);

      // Read response aloud if TTS enabled
      if (response.reply) {
        speechService.speak(response.reply, currentLang);
      }
    } catch (e) {
      console.error('Chat error:', e);
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: 'Network error communicating with NEER-TRACE intelligence server. Please retry.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    speechService.startListening(
      currentLang,
      (spokenText) => {
        setIsListening(false);
        setInputText(spokenText);
        handleSendMessage(spokenText);
      },
      (err) => {
        setIsListening(false);
        console.warn('Voice chat error:', err);
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleActionClick = (action) => {
    if (action.includes('Complaint') || action.includes('Report')) {
      onOpenComplaintModal && onOpenComplaintModal();
    } else {
      handleSendMessage(action);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col h-[640px] max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-sky-900 via-cyan-900 to-slate-900 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-300 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-base font-black text-white flex items-center gap-2">
                NEER-TRACE AI Assistant
                <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded-full border border-cyan-800 uppercase">
                  {currentRole} Mode
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Multilingual Water Quality & Pipeline Engineering Intelligence
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages Log */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((m) => (
            <div 
              key={m.id}
              className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                m.sender === 'user' ? 'bg-cyan-600 text-white' : 'bg-slate-800 border border-slate-700 text-cyan-400'
              }`}>
                {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-cyan-600 text-white font-medium rounded-tr-none'
                  : 'bg-slate-800/90 text-slate-200 border border-slate-700 rounded-tl-none shadow-md'
              }`}>
                <p>{m.text}</p>

                {/* Suggested Action Chips from AI */}
                {m.suggestedActions && m.suggestedActions.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-700/80 flex flex-wrap gap-1.5">
                    {m.suggestedActions.map((action, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleActionClick(action)}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900/90 text-cyan-300 hover:bg-cyan-950 border border-cyan-800/60 transition-colors flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3 text-cyan-400" />
                        <span>{action}</span>
                      </button>
                    ))}
                  </div>
                )}

                <span className="block text-[10px] text-slate-400 text-right mt-1.5 font-mono">
                  {m.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 text-cyan-400 flex items-center justify-center">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-slate-800/90 border border-slate-700 p-3 rounded-2xl rounded-tl-none text-xs text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                <span>NEER-TRACE AI is evaluating network telemetry & knowledge base...</span>
              </div>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`p-2.5 rounded-xl border transition-all ${
                isListening 
                  ? 'bg-rose-600 text-white border-rose-500 animate-pulse' 
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white hover:bg-slate-700'
              }`}
              title={isListening ? 'Listening... Speak' : 'Voice Input'}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Ask in ${currentLang.toUpperCase()} or tap mic (e.g. Is water safe today?)...`}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-medium"
            />

            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="p-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-xl transition-all shadow-md shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Assistant Safety Notice */}
          <div className="mt-2 text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
            <ShieldAlert className="w-3 h-3 text-amber-400" />
            <span>AI responses combine simulated IoT telemetry with predictive models. Certified lab testing is required for drinking water potability.</span>
          </div>
        </div>

      </div>
    </div>
  );
}
