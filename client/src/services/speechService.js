// Web Speech API wrapper for Speech-to-Text and Speech Synthesis (TTS)
// Supporting 20 Global and Indian Languages with BCP-47 locale mappings

class SpeechService {
  constructor() {
    this.recognition = null;
    this.isListening = false;
    this.ttsEnabled = true;
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.voices = [];
    this.initSpeechRecognition();
    this.initVoices();
  }

  initSpeechRecognition() {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.maxAlternatives = 1;
    }
  }

  initVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = () => {
        this.voices = this.synth.getVoices();
      };
    }
  }

  getLangCode(lang) {
    const localeMap = {
      ta: 'ta-IN',
      hi: 'hi-IN',
      te: 'te-IN',
      ml: 'ml-IN',
      kn: 'kn-IN',
      bn: 'bn-IN',
      mr: 'mr-IN',
      gu: 'gu-IN',
      pa: 'pa-IN',
      or: 'or-IN',
      ur: 'ur-IN',
      tanglish: 'ta-IN',
      es: 'es-ES',
      fr: 'fr-FR',
      de: 'de-DE',
      ar: 'ar-SA',
      zh: 'zh-CN',
      ja: 'ja-JP',
      ko: 'ko-KR',
      pt: 'pt-PT',
      en: 'en-IN'
    };

    return localeMap[lang] || 'en-IN';
  }

  startListening(language, onResult, onError, onEnd) {
    if (!this.recognition) {
      onError && onError('Speech recognition is not natively supported in this browser. Please type or use quick prompts.');
      return;
    }

    if (this.isListening) {
      try { this.recognition.stop(); } catch (e) {}
    }

    const targetLangCode = this.getLangCode(language);
    this.recognition.lang = targetLangCode;

    this.recognition.onstart = () => {
      this.isListening = true;
    };

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult && onResult(transcript);
    };

    this.recognition.onerror = (event) => {
      this.isListening = false;
      onError && onError(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      onEnd && onEnd();
    };

    try {
      this.recognition.start();
    } catch (e) {
      this.isListening = false;
      onError && onError(e.message);
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {}
      this.isListening = false;
    }
  }

  speak(text, language = 'en') {
    if (!this.synth || !this.ttsEnabled || !text) return;

    try {
      this.synth.cancel(); // Stop any pending speech
      if (this.synth.paused) {
        this.synth.resume();
      }

      const utterance = new SpeechSynthesisUtterance(text);
      const targetLang = this.getLangCode(language);
      const targetPrefix = targetLang.split('-')[0].toLowerCase();
      utterance.lang = targetLang;
      utterance.rate = 0.95; // Slightly slower for elderly/rural accessibility
      utterance.pitch = 1.0;

      // Select best matching voice from available system voices
      const voicesList = this.voices.length > 0 ? this.voices : this.synth.getVoices();
      
      let voice = voicesList.find(v => v.lang.toLowerCase() === targetLang.toLowerCase());
      if (!voice) {
        voice = voicesList.find(v => v.lang.toLowerCase().startsWith(targetPrefix));
      }
      
      // Fallback for Indic languages without native OS voice pack
      if (!voice && ['te', 'kn', 'ml', 'gu', 'pa', 'or', 'ur', 'mr'].includes(targetPrefix)) {
        voice = voicesList.find(v => v.lang.includes('hi') || v.lang.includes('en-IN') || v.lang.includes('ta'));
      }

      if (voice) {
        utterance.voice = voice;
      }

      utterance.onerror = (e) => {
        console.warn('SpeechSynthesis error:', e);
      };

      this.synth.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis exception:', e);
    }
  }

  stopSpeaking() {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  toggleTTS() {
    this.ttsEnabled = !this.ttsEnabled;
    if (!this.ttsEnabled) this.stopSpeaking();
    return this.ttsEnabled;
  }
}

export const speechService = new SpeechService();
