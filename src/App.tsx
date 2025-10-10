import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Message, WebhookPayload, UserProfile, Language } from './types';
import { sendToN8n, generateSessionId } from './lib/n8n';
import { parseResponseForInfographic, extractHighlights } from './utils/responseParser';
import { useTheme } from './hooks/useTheme';
import { useLanguage, translations } from './hooks/useLanguage';
import { useSpeech } from './hooks/useSpeech';
import { useProfile } from './hooks/useProfile';
import { HolographicBackground } from './components/HolographicBackground';
import { Header } from './components/Header';
import { ChatBubble } from './components/ChatBubble';
import { ChatInput } from './components/ChatInput';
import { TypingIndicator } from './components/TypingIndicator';
import { ProfilePanel } from './components/ProfilePanel';
import { ProfileModal } from './components/ProfileModal';
import { SessionInsightsPanel } from './components/SessionInsightsPanel';
import { QuickRepliesOverlay } from './components/QuickRepliesOverlay';

const sanitizeForSpeech = (text: string) => {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
    .replace(/[*_`~>#^+=\[\](){}|-]/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[^\p{L}\p{N}\s,.!?%/()-]/gu, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
};

const profileHasInformation = (profile: UserProfile): boolean => {
  return (
    !!profile.name ||
    !!profile.skinType ||
    profile.concerns.length > 0 ||
    profile.sensitivities.length > 0 ||
    profile.goals.length > 0 ||
    !!profile.environment ||
    !!profile.notes
  );
};

const formatListForLanguage = (items: string[], language: Language): string => {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) {
    return language === 'id'
      ? `${items[0]} dan ${items[1]}`
      : `${items[0]} and ${items[1]}`;
  }

  const allButLast = items.slice(0, -1).join(', ');
  const last = items[items.length - 1];
  return language === 'id'
    ? `${allButLast}, dan ${last}`
    : `${allButLast}, and ${last}`;
};

const getProfileContextSegments = (profile: UserProfile, language: Language): string[] => {
  const segments: string[] = [];

  if (profile.name) {
    segments.push(
      language === 'id'
        ? `panggil aku ${profile.name}`
        : `call me ${profile.name}`
    );
  }

  if (profile.skinType) {
    const base =
      language === 'id'
        ? `jenis kulit ${profile.skinType}`
        : `skin type ${profile.skinType}`;
    segments.push(
      profile.environment
        ? `${base}, lingkungan ${profile.environment}`
        : base
    );
  } else if (profile.environment) {
    segments.push(
      language === 'id'
        ? `lingkungan harian ${profile.environment}`
        : `daily environment ${profile.environment}`
    );
  }

  if (profile.concerns.length) {
    segments.push(
      language === 'id'
        ? `fokus utama ${formatListForLanguage(profile.concerns, language)}`
        : `primary concerns ${formatListForLanguage(profile.concerns, language)}`
    );
  }

  if (profile.goals.length) {
    segments.push(
      language === 'id'
        ? `tujuan ${formatListForLanguage(profile.goals, language)}`
        : `goals ${formatListForLanguage(profile.goals, language)}`
    );
  }

  if (profile.sensitivities.length) {
    segments.push(
      language === 'id'
        ? `hindari ${formatListForLanguage(profile.sensitivities, language)}`
        : `avoid ${formatListForLanguage(profile.sensitivities, language)}`
    );
  }

  if (profile.notes) {
    segments.push(
      language === 'id' ? `catatan khusus: ${profile.notes}` : `special notes: ${profile.notes}`
    );
  }

  return segments;
};

const buildProfileSummary = (profile: UserProfile, language: Language): string | null => {
  if (!profileHasInformation(profile)) {
    return null;
  }

  const segments = getProfileContextSegments(profile, language);
  if (segments.length === 0) {
    return null;
  }

  const body = segments.join('; ');
  return language === 'id'
    ? `Persona kulit diperbarui: ${body}.`
    : `Skin persona updated: ${body}.`;
};

const buildPersonaPreface = (profile: UserProfile, language: Language): string | null => {
  if (!profileHasInformation(profile)) {
    return null;
  }

  const segments = getProfileContextSegments(profile, language);
  if (segments.length === 0) {
    return null;
  }

  const prefix = language === 'id' ? 'Konteks persona pengguna:' : 'User persona context:';
  return `${prefix} ${segments.join('; ')}.`;
};

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => generateSessionId());
  const [isTestMode, setIsTestMode] = useState(false);
  const [speakerEnabled, setSpeakerEnabled] = useState(true);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const { profile, hasProfileData, updateProfile, resetProfile } = useProfile();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const profileSnapshotRef = useRef<UserProfile>(profile);
  const profileInitializedRef = useRef(false);
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const { isListening, isSpeaking, startListening, stopListening, speak, stopSpeaking, isSupported } = useSpeech(language);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const speakIfAllowed = useCallback(
    (text: string) => {
      if (!speakerEnabled || !isSupported || language !== 'id') {
        return;
      }

      const prepared = sanitizeForSpeech(text);
      if (!prepared) {
        return;
      }

      stopSpeaking();
      speak(prepared);
    },
    [language, speakerEnabled, speak, stopSpeaking, isSupported]
  );

  useEffect(() => {
    const greetingContent = translations[language].greeting;
    const greeting: Message = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: greetingContent,
      type: 'text',
      timestamp: new Date(),
    };
    setMessages([greeting]);
    speakIfAllowed(greetingContent);
  }, [language, speakIfAllowed]);

  useEffect(() => {
    if (!profileInitializedRef.current) {
      profileInitializedRef.current = true;
      profileSnapshotRef.current = profile;
      return;
    }

    const previousProfile = profileSnapshotRef.current;
    const previousHasData = profileHasInformation(previousProfile);
    profileSnapshotRef.current = profile;

    if (JSON.stringify(previousProfile) === JSON.stringify(profile)) {
      return;
    }

    const currentHasData = hasProfileData;
    let summary = buildProfileSummary(profile, language);

    if (!currentHasData && previousHasData) {
      summary =
        language === 'id'
          ? 'Persona kulit direset. Aku kembali gunakan analisis umum.'
          : 'Skin persona reset. I will switch back to general analysis.';
    }

    if (summary) {
      const profileMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: summary,
        type: 'text',
        timestamp: new Date(),
        metadata: {
          tags: ['profile-update'],
          highlights: [summary],
        },
      };
      setMessages((prev) => [...prev, profileMessage]);
      speakIfAllowed(summary);
    }
  }, [profile, hasProfileData, language, speakIfAllowed]);

  const handleSendMessage = async (content: string, type: 'text' | 'image' = 'text', imageData?: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      type,
      timestamp: new Date(),
      imageUrl: imageData,
    };

    setMessages((prev) => [...prev, userMessage]);
    setShowQuickReplies(false);
    setIsLoading(true);

    try {
      const payload: WebhookPayload = {
        sessionId,
        user: sessionId,
        timestamp: new Date().toISOString(),
        source: 'cantik.ai-webchat',
        type,
        useTestUrl: isTestMode,
      };

      if (type === 'image' && imageData) {
        payload.imageInput = imageData;
        if (hasProfileData) {
          const personaPreface = buildPersonaPreface(profile, language);
          if (personaPreface) {
            payload.chatInput = personaPreface;
          }
        }
      } else {
        const personaPreface = hasProfileData ? buildPersonaPreface(profile, language) : null;
        payload.chatInput = personaPreface
          ? `${personaPreface}\n\n${language === 'id' ? 'Pesan pengguna:' : 'User message:'} ${content}`
          : content;
      }

      if (hasProfileData) {
        payload.profile = profile;
      }

      const response = await sendToN8n(payload);
      const infographic = parseResponseForInfographic(response.output);
      const highlights = extractHighlights(response.output);

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response.output,
        type: 'text',
        timestamp: new Date(),
        metadata: {
          products: response.products,
          analysis: response.analysis,
          confidence: response.metadata?.confidence,
          recommendationType: response.metadata?.recommendationType,
          tags: response.metadata?.tags,
          infographic: response.metadata?.infographic || infographic,
          highlights: response.metadata?.highlights || highlights,
        },
      };

      setMessages((prev) => [...prev, assistantMessage]);
      speakIfAllowed(response.output);
    } catch (error) {
      console.error('Error sending message:', error);

      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: translations[language].error,
        type: 'text',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      speakIfAllowed(translations[language].error);
    } finally {
      setIsLoading(false);
    }
  };

  const personalizeQuickReply = useCallback(
    (baseMessage: string) => {
      if (!hasProfileData) {
        return baseMessage;
      }

      const segments = getProfileContextSegments(profile, language);
      if (segments.length === 0) {
        return baseMessage;
      }

      const prefix = language === 'id' ? 'Profilku' : 'My profile';
      const detail = segments.join('; ');
      return `${baseMessage}. ${prefix}: ${detail}.`;
    },
    [hasProfileData, profile, language]
  );

  const handleQuickReply = (action: string) => {
    const actionMessages = translations[language].quickReplyMessages as Record<string, string>;
    const message = actionMessages[action] || action;
    const enriched = personalizeQuickReply(message);
    setShowQuickReplies(false);
    handleSendMessage(enriched);
  };

  const handleImageUpload = (base64Image: string) => {
    handleSendMessage(translations[language].uploadPrompt, 'image', base64Image);
  };

  const handleVoiceInput = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening((transcript) => {
        if (transcript) {
          handleSendMessage(transcript);
        }
      });
    }
  };

  const toggleSpeaker = () => {
    if (isSpeaking) {
      stopSpeaking();
    }
    setSpeakerEnabled((prev) => !prev);
  };

  return (
    <>
      <div className="min-h-screen relative overflow-hidden bg-[#F8FBFF] dark:bg-[#071A2E] transition-colors duration-500">
        <HolographicBackground />

        <div className="relative z-10 flex flex-col h-screen">
          <Header
            theme={theme}
            onToggleTheme={toggleTheme}
            isSpeaking={speakerEnabled && language === 'id'}
            onToggleSpeaker={toggleSpeaker}
            isTestMode={isTestMode}
            onToggleTestMode={() => setIsTestMode(!isTestMode)}
            language={language}
            onToggleLanguage={toggleLanguage}
            onOpenProfile={() => setIsProfileModalOpen(true)}
            hasProfileData={hasProfileData}
          />

          <div className="flex-1 overflow-y-auto px-4 py-6 scrollbar-thin scrollbar-thumb-cyan-400/30 scrollbar-track-transparent">
            <div className="max-w-4xl mx-auto space-y-6">
              <ProfilePanel
                profile={profile}
                language={language}
                hasProfileData={hasProfileData}
                onEdit={() => setIsProfileModalOpen(true)}
              />

              <SessionInsightsPanel messages={messages} profile={profile} language={language} />

              <AnimatePresence mode="popLayout">
                {messages.map((message) => (
                  <ChatBubble key={message.id} message={message} language={language} />
                ))}

                {isLoading && <TypingIndicator />}
              </AnimatePresence>

              <div ref={messagesEndRef} />
          </div>
        </div>

          <ChatInput
            onSendMessage={handleSendMessage}
            onSendImage={handleImageUpload}
            isListening={isListening}
            onStartListening={handleVoiceInput}
            onStopListening={handleVoiceInput}
            disabled={isLoading}
          />

          <motion.button
            onClick={() => setShowQuickReplies(true)}
            className="fixed bottom-28 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 shadow-[0_18px_35px_rgba(14,165,233,0.45)] transition-all hover:shadow-[0_24px_45px_rgba(14,165,233,0.55)]"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
          >
            <Sparkles className="h-6 w-6 text-white" />
          </motion.button>
        </div>
      </div>

      <QuickRepliesOverlay
        onSelect={handleQuickReply}
        onClose={() => setShowQuickReplies(false)}
        isVisible={showQuickReplies}
        language={language}
      />

      <ProfileModal
        isOpen={isProfileModalOpen}
        profile={profile}
        language={language}
        onClose={() => setIsProfileModalOpen(false)}
        onSave={updateProfile}
        onReset={resetProfile}
      />
    </>
  );
}

export default App;
