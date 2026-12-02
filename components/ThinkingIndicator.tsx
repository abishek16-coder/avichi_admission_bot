"use client";

interface ThinkingIndicatorProps {
  language?: "en" | "ta";
}

export default function ThinkingIndicator({
  language = "en",
}: ThinkingIndicatorProps) {
  const label = language === "ta" ? "சிந்திக்கிறது..." : "Thinking...";

  return (
    <div className="flex items-center gap-2.5 py-2 text-sm text-zinc-500 dark:text-zinc-400">
      <span className="flex items-center gap-1" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 animate-bounce [animation-delay:-0.2s]" />
        <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 animate-bounce [animation-delay:-0.1s]" />
        <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 animate-bounce" />
      </span>
      <span>{label}</span>
    </div>
  );
}
