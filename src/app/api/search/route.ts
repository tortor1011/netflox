import {
  getAllGenres,
  getAllContent,
  isContentType,
  isGenre,
  isRegion,
  searchContent,
} from "@/lib/catalog";
import type { SearchFilters } from "@/lib/catalog-types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const query = searchParams.get("q")?.trim() ?? "";
  const typeRaw = searchParams.get("type") ?? undefined;
  const regionRaw = searchParams.get("region") ?? undefined;
  const genreRaw = searchParams.get("genre") ?? undefined;

  const filters: SearchFilters = {
    query,
    type: isContentType(typeRaw) ? typeRaw : undefined,
    region: isRegion(regionRaw) ? regionRaw : undefined,
    genre: isGenre(genreRaw) ? genreRaw : undefined,
  };

  const results = searchContent(filters);

  return Response.json({
    query,
    filters,
    resultCount: results.length,
    results,
    facets: {
      totalCatalogSize: getAllContent().length,
      genres: getAllGenres(),
    },
  });
}
