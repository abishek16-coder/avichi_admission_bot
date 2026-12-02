"use client";

import { BookOpen, GraduationCap, SendHorizontal, Award } from "lucide-react";

interface SuggestionChipsProps {
  onSelect: (chipText: string) => void;
  language?: "en" | "ta";
}

const chipsData = [
  {
    en: "Courses offered",
    ta: "வழங்கப்படும் படிப்புகள்",
    icon: BookOpen,
  },
  {
    en: "Eligibility",
    ta: "சேர்க்கை தகுதி",
    icon: GraduationCap,
  },
  {
    en: "How to apply",
    ta: "விண்ணப்பிப்பது எப்படி",
    icon: SendHorizontal,
  },
  {
    en: "Scholarships & fees",
    ta: "உதவித்தொகை & கட்டணம்",
    icon: Award,
  },
];

export default function SuggestionChips({
  onSelect,
  language = "en",
}: SuggestionChipsProps) {
  return (
    <div className="w-full flex flex-wrap items-center gap-2">
      {chipsData.map((chip) => {
        const Icon = chip.icon;
        const label = language === "ta" ? chip.ta : chip.en;

        return (
          <button
            key={chip.en}
            type="button"
            onClick={() => onSelect(label)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs sm:text-sm font-medium text-zinc-700 hover:border-[#0B3A6A]/40 hover:bg-[#0B3A6A]/5 hover:text-[#0B3A6A] transition-colors select-none cursor-pointer"
          >
            <Icon className="w-3.5 h-3.5 text-[#0B3A6A] flex-shrink-0" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
