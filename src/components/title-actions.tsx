"use client";

import { useEffect, useMemo, useState, useTransition } from "react";

import { useLanguage } from "@/providers/language-provider";

interface UserStateResponse {
  userId: string;
  likedIds: string[];
}

interface TitleActionsProps {
  contentId: string;
}

const DEMO_USER_ID = "demo-user";

export function TitleActions({ contentId }: TitleActionsProps) {
  const { dictionary } = useLanguage();
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string>("");

  const isLiked = useMemo(() => likedIds.includes(contentId), [likedIds, contentId]);

  useEffect(() => {
    let isMounted = true;

    async function loadState() {
      try {
        const response = await fetch(`/api/user-state?userId=${DEMO_USER_ID}`, {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok || !isMounted) {
          return;
        }

        const payload: UserStateResponse = await response.json();
        setLikedIds(payload.likedIds ?? []);
      } catch {
        if (isMounted) {
          setMessage(dictionary.titleActions.stateSyncUnavailable);
        }
      }
    }

    loadState();

    return () => {
      isMounted = false;
    };
  }, [dictionary.titleActions.stateSyncUnavailable]);

  function onToggleLike() {
    startTransition(async () => {
      setMessage("");

      const response = await fetch("/api/user-state", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: DEMO_USER_ID,
          action: "toggle-like",
          contentId,
        }),
      });

      if (!response.ok) {
        setMessage(dictionary.titleActions.updateFailed);
        return;
      }

      const payload: UserStateResponse = await response.json();
      setLikedIds(payload.likedIds ?? []);
      setMessage(
        payload.likedIds?.includes(contentId)
          ? dictionary.titleActions.addedToMyList
          : dictionary.titleActions.removedFromMyList
      );
    });
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={onToggleLike}
        disabled={isPending}
        className="rounded-full border border-white/30 bg-white/5 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLiked ? dictionary.titleActions.inMyList : dictionary.titleActions.addToMyList}
      </button>
      {message ? <p className="text-xs text-zinc-300">{message}</p> : null}
    </div>
  );
}
