"use client";

import { useState } from "react";

type PromptBlockProps = {
  prompt: string;
};

export function PromptBlock({ prompt }: PromptBlockProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("copied");
      setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  return (
    <section className="flex flex-col gap-4 rounded-3xl border border-white/20 bg-white/60 p-6 shadow-2xl shadow-emerald-900/10 backdrop-blur-md transition hover:shadow-emerald-800/20 dark:border-white/5 dark:bg-emerald-950/40">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-emerald-900 dark:text-emerald-100 md:text-xl">
          Ready-to-Use Video Prompt
        </h2>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          {status === "copied"
            ? "Copied!"
            : status === "error"
              ? "Copy failed"
              : "Copy prompt"}
        </button>
        <span className="sr-only" aria-live="polite">
          {status === "copied"
            ? "Prompt copied to clipboard."
            : status === "error"
              ? "Prompt copy failed."
              : ""}
        </span>
      </header>
      <article className="rounded-2xl border border-emerald-900/10 bg-emerald-50/70 p-4 text-sm leading-6 text-emerald-950 shadow-inner dark:border-white/10 dark:bg-emerald-950/60 dark:text-emerald-50 md:text-base md:leading-7">
        <p className="whitespace-pre-wrap">{prompt}</p>
      </article>
      <footer className="flex flex-wrap items-center gap-3 text-xs text-emerald-900/70 dark:text-emerald-100/70 md:text-sm">
        <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 font-medium text-emerald-700 dark:bg-emerald-900/70 dark:text-emerald-100">
          30s runtime
        </span>
        <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 font-medium text-emerald-700 dark:bg-emerald-900/70 dark:text-emerald-100">
          Bhojpuri dialogue
        </span>
        <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 font-medium text-emerald-700 dark:bg-emerald-900/70 dark:text-emerald-100">
          Hulk x Monkey duo
        </span>
      </footer>
    </section>
  );
}
