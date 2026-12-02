"use client";

interface LanguageSwitchProps {
  currentLang: "en" | "ta";
  onLanguageChange?: (lang: "en" | "ta") => void;
  onChange?: (lang: "en" | "ta") => void;
  className?: string;
  size?: "md" | "lg";
}

export default function LanguageSwitch({
  currentLang,
  onLanguageChange,
  onChange,
  className = "",
  size = "md",
}: LanguageSwitchProps) {
  const isLg = size === "lg";
  const handleSelect = onLanguageChange ?? onChange ?? (() => {});

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center rounded-lg bg-zinc-100 p-0.5 border border-zinc-200 ${className}`}
    >
      <button
        type="button"
        onClick={() => handleSelect("en")}
        aria-pressed={currentLang === "en"}
        className={`${
          isLg ? "px-3.5 py-1.5 text-xs sm:text-sm" : "px-2.5 py-1 text-xs"
        } font-medium rounded-md transition-colors select-none ${
          currentLang === "en"
            ? "bg-[#0B3A6A] text-white"
            : "text-zinc-600 hover:text-zinc-900"
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => handleSelect("ta")}
        aria-pressed={currentLang === "ta"}
        className={`${
          isLg
            ? "px-3.5 py-1.5 text-xs sm:text-sm font-tamil"
            : "px-2.5 py-1 text-xs font-tamil"
        } font-medium rounded-md transition-colors select-none ${
          currentLang === "ta"
            ? "bg-[#0B3A6A] text-white"
            : "text-zinc-600 hover:text-zinc-900"
        }`}
      >
        தமிழ்
      </button>
    </div>
  );
}
