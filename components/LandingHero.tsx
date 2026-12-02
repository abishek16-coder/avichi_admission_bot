"use client";

import ChatInput from "@/components/ChatInput";
import SuggestionChips from "@/components/SuggestionChips";
import ContactButtons from "@/components/ContactButtons";
import { college } from "@/lib/config";

interface LandingHeroProps {
  onSend: (text: string) => void;
  voiceReplyEnabled: boolean;
  onToggleVoiceReply: () => void;
  isListening: boolean;
  voiceSupported: boolean;
  onToggleListening: () => void;
  transcript: string;
  isSpeaking: boolean;
  isThinking: boolean;
  language: "en" | "ta";
}

export default function LandingHero({
  onSend,
  voiceReplyEnabled,
  onToggleVoiceReply,
  isListening,
  voiceSupported,
  onToggleListening,
  transcript,
  isThinking,
  language = "en",
}: LandingHeroProps) {
  const isTamil = language === "ta";

  const eyebrow = isTamil ? "சேர்க்கை உதவி 2026" : "Admissions Desk · 2026";
  const headline = isTamil
    ? "அவிச்சி கல்லூரி சேர்க்கை வழிகாட்டி"
    : `Clear answers for your ${college.name} journey.`;
  const subtitle = isTamil
    ? "படிப்புகள், சேர்க்கை தகுதி, கட்டணம் மற்றும் உதவித்தொகை — உரை அல்லது குரல் வழியே உடனடியாக அறியுங்கள்."
    : "Explore undergraduate & postgraduate programs, eligibility, fee structure, and scholarships—answered instantly in English or Tamil.";

  return (
    <div className="relative z-10 flex-1 flex flex-col justify-center w-full">
      <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Editorial Intro */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B3A6A] tracking-wide uppercase">
              <span className="h-2 w-2 rounded-full bg-[#C9A227]" />
              {eyebrow}
            </span>

            <h1 className="mt-6 font-heading text-5xl sm:text-6xl leading-[1.05] tracking-tight text-zinc-900">
              {headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-lg">
              {subtitle}
            </p>

            {/* Structured Institutional Strip */}
            <div className="mt-9 w-full grid grid-cols-3 gap-5 border-t border-zinc-200 pt-6">
              <div>
                <div className="text-xl font-semibold text-zinc-900">24/7</div>
                <div className="text-sm text-zinc-500">
                  {isTamil ? "உடனடி பதில்" : "Instant help"}
                </div>
              </div>
              <div>
                <div className="text-xl font-semibold text-zinc-900">EN / தமிழ்</div>
                <div className="text-sm text-zinc-500">
                  {isTamil ? "இரு மொழி" : "Bilingual"}
                </div>
              </div>
              <div>
                <div className="text-xl font-semibold text-zinc-900">{college.city}</div>
                <div className="text-sm text-zinc-500">
                  {isTamil ? "வளாகம்" : "Campus"}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Elevated Chat Composer Surface */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-white/95 backdrop-blur-sm p-6 sm:p-9">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {isTamil ? "கேள்வி கேளுங்கள்" : "Ask a question"}
                </span>
                <span className="text-xs font-medium text-zinc-400">
                  {isTamil ? "உரை & குரல்" : "Text & Voice"}
                </span>
              </div>

              <ChatInput
                onSend={onSend}
                disabled={isThinking}
                voiceReplyEnabled={voiceReplyEnabled}
                onToggleVoiceReply={onToggleVoiceReply}
                isListening={isListening}
                voiceSupported={voiceSupported}
                onToggleListening={onToggleListening}
                transcript={transcript}
                language={language}
              />

              <div className="mt-5 pt-5 border-t border-zinc-100">
                <SuggestionChips onSelect={onSend} language={language} />
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 flex justify-start">
                <ContactButtons language={language} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
