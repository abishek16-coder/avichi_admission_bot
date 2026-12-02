"use client";

import { Phone, MessageCircle } from "lucide-react";
import { college } from "@/lib/config";

interface ContactButtonsProps {
  language?: "en" | "ta";
}

export default function ContactButtons({ language = "en" }: ContactButtonsProps) {
  const phoneLink = `tel:${college.phone.replace(/[^0-9+]/g, "")}`;
  const whatsappUrl = college.whatsappUrl || "https://wa.me/919600164070";

  const callText = language === "ta" ? "அலுவலகத்தை அழைக்கவும்" : "Call Admission Office";
  const whatsappText = language === "ta" ? "வாட்ஸ்அப் உதவி" : "WhatsApp Admission Desk";

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={phoneLink}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-[#0B3A6A]/40 hover:text-[#0B3A6A] text-xs font-medium transition-colors"
      >
        <Phone className="w-3.5 h-3.5" />
        <span>{callText}</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 text-xs font-medium transition-colors"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span>{whatsappText}</span>
      </a>
    </div>
  );
}
