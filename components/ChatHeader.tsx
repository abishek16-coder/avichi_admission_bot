"use client";

import { Plus, Phone, ExternalLink } from "lucide-react";
import LanguageSwitch from "@/components/LanguageSwitch";
import { college } from "@/lib/config";

interface ChatHeaderProps {
  onNewChat: () => void;
  isSpeaking: boolean;
  currentLang: "en" | "ta";
  onLanguageChange: (lang: "en" | "ta") => void;
}

export default function ChatHeader({
  onNewChat,
  isSpeaking,
  currentLang,
  onLanguageChange,
}: ChatHeaderProps) {
  const isTamil = currentLang === "ta";
  const phoneLink = `tel:${college.phone.replace(/[^0-9+]/g, "")}`;

  return (
    <header className="relative z-30 w-full border-b border-zinc-200/80 bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/logo.png"
            alt={college.name}
            className="h-7 w-7 rounded-md object-contain flex-shrink-0"
          />
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-sm font-semibold tracking-tight text-zinc-900 truncate">
              {college.name}
            </span>
            {isSpeaking && (
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={phoneLink}
            title={college.phone}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900 transition"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{isTamil ? "அழைக்க" : "Call"}</span>
          </a>

          <a
            href={college.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#0B3A6A] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#092e54] transition"
          >
            <span>{isTamil ? "விண்ணப்பிக்க" : "Apply"}</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          <LanguageSwitch
            currentLang={currentLang}
            onLanguageChange={onLanguageChange}
          />

          <button
            type="button"
            onClick={onNewChat}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {isTamil ? "புதிய உரையாடல்" : "New chat"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
