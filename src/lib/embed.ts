const ALLOWED_EMBED_HOSTS = new Set([
  "www.youtube-nocookie.com",
  "www.youtube.com",
  "player.vimeo.com",
]);

export function isEmbedUrlAllowed(embedUrl: string): boolean {
  try {
    const parsed = new URL(embedUrl);
    return parsed.protocol === "https:" && ALLOWED_EMBED_HOSTS.has(parsed.hostname);
  } catch {
    return false;
  }
}

export function safeExternalUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") {
      return null;
    }

    return parsed.toString();
  } catch {
    return null;
  }
}
