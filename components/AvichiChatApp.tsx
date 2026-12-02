"use client";

import { useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useChat } from "@/hooks/useChat";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import LanguageSwitch from "@/components/LanguageSwitch";
import LandingHero from "@/components/LandingHero";
import ChatHeader from "@/components/ChatHeader";
import MessageList from "@/components/MessageList";
import ChatInput from "@/components/ChatInput";
import DotBackground from "@/components/DotBackground";
import { college } from "@/lib/config";

export default function AvichiChatApp() {
  const { isSpeaking, voiceEnabled, toggleVoice, speakText, stopSpeech } =
    useSpeechSynthesis();

  const handleStreamingFinish = useCallback(
    (fullText: string) => {
      if (voiceEnabled) {
        speakText(fullText);
      }
    },
    [speakText, voiceEnabled],
  );

  const {
    messages,
    status,
    error,
    language,
    setLanguage,
    sendMessage,
    retryLast,
    regenerateLast,
    clearChat,
  } = useChat({
    onStreamingFinish: handleStreamingFinish,
    initialLanguage: "en",
  });

  const {
    isListening,
    transcript,
    isSupported: voiceSupported,
    startListening,
    stopListening,
  } = useSpeechRecognition({
    onResult: () => {},
  });

  function toggleListening() {
    if (isListening) {
      stopListening();
    } else {
      stopSpeech();
      startListening();
    }
  }

  function handleSend(text: string) {
    stopSpeech();
    if (isListening) {
      stopListening();
    }
    sendMessage(text, false, language);
  }

  function handleNewChat() {
    stopSpeech();
    if (isListening) {
      stopListening();
    }
    clearChat();
  }

  const isLandingState = messages.length === 0;

  return (
    <div className="relative flex flex-col min-h-[100dvh] w-full bg-[#FAF9F6] text-zinc-900">
      <AnimatePresence mode="wait">
        {isLandingState ? (
          /* ================= STATE A: LANDING HERO ================= */
          <motion.div
            key="landing-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex-1 flex flex-col w-full"
          >
            {/* Subtle Drifting Dot Background */}
            <DotBackground />

            {/* Balanced Top Bar */}
            <header className="relative z-10 w-full border-b border-zinc-200/80 bg-[#FAF9F6]/90 backdrop-blur-sm">
              <div className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/logo.png"
                    alt={college.name}
                    className="h-8 w-8 rounded-md object-contain"
                  />
                  <span className="text-base font-semibold tracking-tight text-zinc-900">
                    {college.name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={college.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center rounded-lg bg-[#0B3A6A] px-4 py-2 text-sm font-medium text-white hover:bg-[#092e54] transition"
                  >
                    {language === "ta" ? "விண்ணப்பிக்க" : "Apply Now"}
                  </a>
                  <LanguageSwitch
                    currentLang={language}
                    onLanguageChange={setLanguage}
                    size="lg"
                  />
                </div>
              </div>
            </header>

            {/* Center Landing Hero */}
            <LandingHero
              onSend={handleSend}
              voiceReplyEnabled={voiceEnabled}
              onToggleVoiceReply={toggleVoice}
              isListening={isListening}
              voiceSupported={voiceSupported}
              onToggleListening={toggleListening}
              transcript={transcript}
              isSpeaking={isSpeaking}
              isThinking={status === "thinking" || status === "streaming"}
              language={language}
            />
          </motion.div>
        ) : (
          /* ================= STATE B: CHAT SCREEN ================= */
          <motion.div
            key="chat-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="flex-1 flex flex-col h-full w-full overflow-hidden z-10"
          >
            {/* Docked Header with Logo Orb */}
            <ChatHeader
              onNewChat={handleNewChat}
              isSpeaking={isSpeaking}
              currentLang={language}
              onLanguageChange={setLanguage}
            />

            {/* Scrollable Message List inside Glass container */}
            <motion.div
              layoutId="glass-chat-container"
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="flex-1 flex flex-col h-full w-full overflow-hidden"
            >
              <MessageList
                messages={messages}
                status={status}
                error={error}
                isSpeaking={isSpeaking}
                onReadAloud={(text) => {
                  if (isSpeaking) {
                    stopSpeech();
                  } else {
                    speakText(text);
                  }
                }}
                onRegenerate={regenerateLast}
                onRetry={retryLast}
                onAskFollowUp={handleSend}
                language={language}
              />

              {/* Bottom Fixed Input Bar */}
              <div className="relative w-full z-20 border-t border-zinc-200/80 bg-[#FAF9F6]/95 backdrop-blur-sm py-3 px-4 sm:px-6">
                <div className="max-w-3xl mx-auto">
                  <ChatInput
                  onSend={handleSend}
                  disabled={status === "thinking" || status === "streaming"}
                  voiceReplyEnabled={voiceEnabled}
                  onToggleVoiceReply={toggleVoice}
                  isListening={isListening}
                  voiceSupported={voiceSupported}
                  onToggleListening={toggleListening}
                  transcript={transcript}
                  language={language}
                />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
