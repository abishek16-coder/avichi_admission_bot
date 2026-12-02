"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import MicButton from "@/components/MicButton";

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  voiceReplyEnabled: boolean;
  onToggleVoiceReply: () => void;
  isListening: boolean;
  voiceSupported: boolean;
  onToggleListening: () => void;
  transcript: string;
  language?: "en" | "ta";
}

export default function ChatInput({
  onSend,
  disabled = false,
  voiceReplyEnabled,
  onToggleVoiceReply,
  isListening,
  voiceSupported,
  onToggleListening,
  transcript,
  language = "en",
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Sync speech transcript if listening
  useEffect(() => {
    if (isListening && transcript) {
      setInput(transcript);
    }
  }, [isListening, transcript]);

  // Auto-grow textarea up to ~110px
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    const nextHeight = Math.min(ta.scrollHeight, 110);
    ta.style.height = `${Math.max(nextHeight, 28)}px`;
  }, [input]);

  function handleSubmit(e?: FormEvent) {
    if (e) e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  const hasText = input.trim().length > 0;
  const placeholder = isListening
    ? language === "ta"
      ? "கேட்கிறது... உங்கள் கேள்வியைப் பேசுங்கள்"
      : "Listening... Speak your question"
    : language === "ta"
    ? "சேர்க்கை பற்றி கேளுங்கள்..."
    : "Ask about admissions...";

  return (
    <div className="w-full">
      <div
        className={`relative flex items-end gap-2 rounded-xl border px-3 py-2 transition-all duration-200 ${
          isListening
            ? "border-red-500 bg-red-50/40 ring-2 ring-red-500/15"
            : isFocused
            ? "border-[#0B3A6A] bg-white ring-2 ring-[#0B3A6A]/10"
            : "border-zinc-300 bg-[#FAF9F6] hover:border-zinc-400"
        }`}
      >
        {/* Left: Speaker toggle for voice replies */}
        <button
          type="button"
          onClick={onToggleVoiceReply}
          title={
            voiceReplyEnabled
              ? "Voice replies enabled (Click to mute)"
              : "Voice replies muted (Click to enable)"
          }
          aria-label={
            voiceReplyEnabled ? "Mute voice replies" : "Enable voice replies"
          }
          className={`grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-lg transition-colors flex-shrink-0 mb-0.5 ${
            voiceReplyEnabled
              ? "text-[#0B3A6A] bg-[#0B3A6A]/10 hover:bg-[#0B3A6A]/15"
              : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/60"
          }`}
        >
          {voiceReplyEnabled ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>

        {/* Center: Auto-growing Textarea */}
        <div className="flex-1 min-w-0 pb-1">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            maxLength={600}
            disabled={disabled}
            placeholder={placeholder}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            aria-label="Ask admission question"
            className="w-full resize-none bg-transparent text-sm sm:text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none leading-relaxed py-1"
            style={{ maxHeight: "110px" }}
          />
        </div>

        {/* Right: Mic Button or Send Button morph */}
        <div className="flex items-center gap-1.5 flex-shrink-0 pb-0.5">
          <AnimatePresence mode="wait" initial={false}>
            {hasText ? (
              <motion.button
                key="send-btn"
                type="button"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => handleSubmit()}
                disabled={disabled}
                title="Send question (Enter)"
                aria-label="Send message"
                className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-lg bg-[#0B3A6A] text-white hover:bg-[#092e54] transition-colors disabled:opacity-40"
              >
                <ArrowUp className="h-4 w-4 stroke-[2.5]" />
              </motion.button>
            ) : (
              <motion.div
                key="mic-btn"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
              >
                <MicButton
                  isListening={isListening}
                  isSupported={voiceSupported}
                  onToggle={onToggleListening}
                  language={language}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
