"use client";

import { useState, useTransition } from "react";

import { useLanguage } from "@/providers/language-provider";

interface WatchProgressControlsProps {
  contentId: string;
  initialProgress?: number;
}

const DEMO_USER_ID = "demo-user";

export function WatchProgressControls({
  contentId,
  initialProgress = 0,
}: WatchProgressControlsProps) {
  const { dictionary } = useLanguage();
  const [progress, setProgress] = useState(initialProgress);
  const [note, setNote] = useState("");
  const [isPending, startTransition] = useTransition();

  function saveProgress(nextProgress: number) {
    startTransition(async () => {
      setNote("");

      const response = await fetch("/api/user-state", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: DEMO_USER_ID,
          action: "set-progress",
          contentId,
          progressPercent: nextProgress,
        }),
      });

      if (!response.ok) {
        setNote(dictionary.watchProgress.saveFailed);
        return;
      }

      setProgress(nextProgress);
      setNote(
        nextProgress >= 98
          ? dictionary.watchProgress.markedCompleted
          : `${dictionary.watchProgress.progressSaved} ${nextProgress}%.`
      );
    });
  }

  return (
    <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-sm font-semibold text-white">{dictionary.watchProgress.title}</p>
      <div className="h-2 rounded-full bg-zinc-700">
        <div
          className="h-full rounded-full bg-[#e50914] transition-all"
          style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
        />
      </div>
      <p className="text-xs text-zinc-300">
        {dictionary.watchProgress.current}: {progress}%
      </p>

      <div className="flex flex-wrap gap-2">
        {[15, 35, 55, 75, 95].map((step) => (
          <button
            key={step}
            type="button"
            disabled={isPending}
            onClick={() => saveProgress(step)}
            className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-zinc-100 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {step}%
          </button>
        ))}

        <button
          type="button"
          disabled={isPending}
          onClick={() => saveProgress(100)}
          className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {dictionary.watchProgress.complete}
        </button>
      </div>

      {note ? <p className="text-xs text-zinc-300">{note}</p> : null}
    </div>
  );
}
