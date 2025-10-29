import { useState, useEffect, useCallback } from 'react';
import { Language } from '../types';

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}

export const useSpeech = (language: Language = 'id') => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const [currentLanguage, setCurrentLanguage] = useState<Language>(language);

  // Muat voices saat komponen dimount
  useEffect(() => {
    if ('speechSynthesis' in window) {
      // Trigger loading voices
      speechSynthesis.getVoices();
      
      // Event listener untuk saat voices selesai dimuat
      const loadVoices = () => {
        const voices = speechSynthesis.getVoices();
        console.log('Voices loaded:', voices.length);
        console.log('Indonesian voices available:', 
          voices.filter(v => v.lang.startsWith('id')).map(v => v.name)
        );
      };
      
      if (speechSynthesis.getVoices().length > 0) {
        loadVoices();
      } else {
        speechSynthesis.addEventListener('voiceschanged', loadVoices, { once: true });
      }
    }
  }, []);

  useEffect(() => {
    setCurrentLanguage(language);
  }, [language]);

  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = currentLanguage === 'id' ? 'id-ID' : 'en-US';
      setRecognition(recognitionInstance);
    }
  }, [currentLanguage]);

  const startListening = useCallback((onResult: (transcript: string) => void) => {
    if (!recognition) return;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
    setIsListening(true);
  }, [recognition]);

  const stopListening = useCallback(() => {
    if (recognition) {
      recognition.stop();
      setIsListening(false);
    }
  }, [recognition]);

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      
      const speakText = () => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = currentLanguage === 'id' ? 'id-ID' : 'en-US';
        utterance.rate = 0.85; // Lebih lambat untuk kejelasan
        utterance.pitch = 1;

        const voices = speechSynthesis.getVoices();
        
        // Log semua voices yang tersedia untuk debugging
        console.log('Available voices:', voices.map(v => ({ name: v.name, lang: v.lang })));
        
        // Untuk bahasa Indonesia, cari voice yang spesifik
        if (currentLanguage === 'id') {
          // Cari voice Indonesia dengan berbagai variasi nama
          const indonesianVoice = 
            // Google voices
            voices.find(voice => voice.name.toLowerCase().includes('google') && voice.lang === 'id-ID') ||
            voices.find(voice => voice.name.toLowerCase().includes('google') && voice.lang.startsWith('id')) ||
            // Microsoft voices
            voices.find(voice => voice.name.toLowerCase().includes('microsoft') && voice.lang === 'id-ID') ||
            voices.find(voice => voice.name.toLowerCase().includes('damayanti')) || // Microsoft Damayanti
            voices.find(voice => voice.name.toLowerCase().includes('andika')) || // Microsoft Andika
            // Voices dengan nama Indonesia
            voices.find(voice => voice.name.toLowerCase().includes('indonesian')) ||
            voices.find(voice => voice.name.toLowerCase().includes('indonesia')) ||
            // Semua voice dengan lang id-ID
            voices.find(voice => voice.lang === 'id-ID') ||
            // Fallback ke voice yang dimulai dengan 'id'
            voices.find(voice => voice.lang.startsWith('id'));
          
          if (indonesianVoice) {
            console.log('Selected Indonesian voice:', indonesianVoice.name, indonesianVoice.lang);
            utterance.voice = indonesianVoice;
          } else {
            console.warn('No Indonesian voice found! Using default.');
          }
        } else {
          // Untuk bahasa Inggris
          const englishVoice = voices.find(voice =>
            voice.lang.startsWith('en')
          );
          if (englishVoice) {
            utterance.voice = englishVoice;
          }
        }

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        speechSynthesis.speak(utterance);
      };

      // Pastikan voices sudah dimuat
      if (speechSynthesis.getVoices().length > 0) {
        speakText();
      } else {
        // Tunggu voices dimuat
        speechSynthesis.addEventListener('voiceschanged', speakText, { once: true });
      }
    }
  }, [currentLanguage]);

  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  return {
    isListening,
    isSpeaking,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    isSupported: !!recognition && 'speechSynthesis' in window,
  };
};
