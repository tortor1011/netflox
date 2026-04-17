import { getContentById } from "@/lib/catalog";
import type {
  ContinueWatchingItem,
  DemoUserState,
} from "@/lib/catalog-types";

const DEFAULT_USER_ID = "demo-user";

const seedContinueWatching: ContinueWatchingItem[] = [
  {
    contentId: "kr-s-01",
    progressPercent: 38,
    updatedAtIso: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    contentId: "th-s-01",
    progressPercent: 72,
    updatedAtIso: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
];

const store = new Map<string, DemoUserState>([
  [
    DEFAULT_USER_ID,
    {
      userId: DEFAULT_USER_ID,
      likedIds: ["th-m-01", "cn-s-01", "an-01"],
      continueWatching: seedContinueWatching,
    },
  ],
]);

function cloneState(state: DemoUserState): DemoUserState {
  return {
    userId: state.userId,
    likedIds: [...state.likedIds],
    continueWatching: state.continueWatching.map((item) => ({ ...item })),
  };
}

function normalizeUserId(rawUserId?: string): string {
  const normalized = rawUserId?.trim();
  if (!normalized) {
    return DEFAULT_USER_ID;
  }

  return normalized.slice(0, 64);
}

function ensureUserState(userId?: string): DemoUserState {
  const resolvedUserId = normalizeUserId(userId);
  const current = store.get(resolvedUserId);
  if (current) {
    return current;
  }

  const initial: DemoUserState = {
    userId: resolvedUserId,
    likedIds: [],
    continueWatching: [],
  };
  store.set(resolvedUserId, initial);

  return initial;
}

export function getDemoUserState(userId?: string): DemoUserState {
  return cloneState(ensureUserState(userId));
}

export function toggleLiked(userId: string | undefined, contentId: string): DemoUserState {
  if (!getContentById(contentId)) {
    return getDemoUserState(userId);
  }

  const state = ensureUserState(userId);
  const index = state.likedIds.indexOf(contentId);

  if (index >= 0) {
    state.likedIds.splice(index, 1);
  } else {
    state.likedIds.unshift(contentId);
  }

  return cloneState(state);
}

export function setProgress(
  userId: string | undefined,
  contentId: string,
  progressPercent: number
): DemoUserState {
  if (!getContentById(contentId)) {
    return getDemoUserState(userId);
  }

  const state = ensureUserState(userId);
  const normalized = Math.min(100, Math.max(0, Math.round(progressPercent)));
  const nowIso = new Date().toISOString();

  if (normalized >= 98) {
    state.continueWatching = state.continueWatching.filter(
      (entry) => entry.contentId !== contentId
    );
    return cloneState(state);
  }

  const existing = state.continueWatching.find((entry) => entry.contentId === contentId);
  if (existing) {
    existing.progressPercent = normalized;
    existing.updatedAtIso = nowIso;
  } else {
    state.continueWatching.unshift({
      contentId,
      progressPercent: normalized,
      updatedAtIso: nowIso,
    });
  }

  state.continueWatching = state.continueWatching
    .sort(
      (a, b) => new Date(b.updatedAtIso).getTime() - new Date(a.updatedAtIso).getTime()
    )
    .slice(0, 20);

  return cloneState(state);
}

export function getDefaultUserId(): string {
  return DEFAULT_USER_ID;
}
