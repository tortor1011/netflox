import {
  getDefaultUserId,
  getDemoUserState,
  setProgress,
  toggleLiked,
} from "@/lib/demo-user-state";

type UserStateActionPayload =
  | {
      userId?: string;
      action: "toggle-like";
      contentId: string;
    }
  | {
      userId?: string;
      action: "set-progress";
      contentId: string;
      progressPercent: number;
    };

function badRequest(message: string) {
  return Response.json({ error: message }, { status: 400 });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId") ?? getDefaultUserId();
  const state = getDemoUserState(userId);

  return Response.json(state);
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return badRequest("Invalid JSON payload.");
  }

  if (!payload || typeof payload !== "object") {
    return badRequest("Payload must be an object.");
  }

  const body = payload as Partial<UserStateActionPayload>;
  const userId = body.userId ?? getDefaultUserId();

  if (body.action === "toggle-like") {
    if (!body.contentId || typeof body.contentId !== "string") {
      return badRequest("contentId is required for toggle-like.");
    }

    const state = toggleLiked(userId, body.contentId);
    return Response.json(state);
  }

  if (body.action === "set-progress") {
    if (!body.contentId || typeof body.contentId !== "string") {
      return badRequest("contentId is required for set-progress.");
    }

    if (typeof body.progressPercent !== "number" || Number.isNaN(body.progressPercent)) {
      return badRequest("progressPercent must be a valid number.");
    }

    const state = setProgress(userId, body.contentId, body.progressPercent);
    return Response.json(state);
  }

  return badRequest("Unsupported action.");
}
