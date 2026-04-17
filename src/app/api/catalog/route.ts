import {
  isContentType,
  isGenre,
  isRegion,
  searchContent,
} from "@/lib/catalog";
import type { SearchFilters } from "@/lib/catalog-types";

function parseLimit(rawLimit: string | null, fallback = 40): number {
  const parsed = Number(rawLimit);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }

  return Math.min(200, Math.round(parsed));
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const query = searchParams.get("q")?.trim() ?? "";
  const typeRaw = searchParams.get("type") ?? undefined;
  const regionRaw = searchParams.get("region") ?? undefined;
  const genreRaw = searchParams.get("genre") ?? undefined;
  const limit = parseLimit(searchParams.get("limit"));

  const filters: SearchFilters = {
    query,
    type: isContentType(typeRaw) ? typeRaw : undefined,
    region: isRegion(regionRaw) ? regionRaw : undefined,
    genre: isGenre(genreRaw) ? genreRaw : undefined,
  };

  const items = searchContent(filters).slice(0, limit);

  return Response.json({
    count: items.length,
    filters,
    items,
  });
}
