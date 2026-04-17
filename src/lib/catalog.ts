import { catalogData } from "@/lib/catalog-data";
import type {
  ContentItem,
  ContentType,
  DemoUserState,
  Genre,
  HomeRow,
  Region,
  SearchFilters,
} from "@/lib/catalog-types";

export const ALL_TYPES: ContentType[] = ["movie", "series", "anime", "documentary"];
export const ALL_REGIONS: Region[] = ["thai", "chinese", "korean", "international"];

const TYPE_SET = new Set<string>(ALL_TYPES);
const REGION_SET = new Set<string>(ALL_REGIONS);

const byRankScoreDesc = (a: ContentItem, b: ContentItem) => b.rankScore - a.rankScore;

export function getAllContent(): ContentItem[] {
  return [...catalogData].sort(byRankScoreDesc);
}

export function isContentType(value: string | undefined): value is ContentType {
  return Boolean(value && TYPE_SET.has(value));
}

export function isRegion(value: string | undefined): value is Region {
  return Boolean(value && REGION_SET.has(value));
}

export function getContentById(contentId: string): ContentItem | undefined {
  return catalogData.find((item) => item.id === contentId);
}

export function getContentBySlug(slug: string): ContentItem | undefined {
  return catalogData.find((item) => item.slug === slug);
}

export function getFeaturedContent(): ContentItem {
  return (
    catalogData.find((item) => item.featured) ??
    [...catalogData].sort(byRankScoreDesc)[0]
  );
}

export function getTopTen(limit = 10): ContentItem[] {
  return [...catalogData].sort(byRankScoreDesc).slice(0, limit);
}

export function getAllGenres(): Genre[] {
  const genres = new Set<Genre>();
  for (const item of catalogData) {
    for (const genre of item.genres) {
      genres.add(genre);
    }
  }

  return Array.from(genres).sort();
}

export function isGenre(value: string | undefined): value is Genre {
  if (!value) {
    return false;
  }

  return getAllGenres().includes(value as Genre);
}

export function getItemsByIds(ids: string[]): ContentItem[] {
  return ids
    .map((contentId) => getContentById(contentId))
    .filter((item): item is ContentItem => Boolean(item));
}

export function searchContent(filters: SearchFilters): ContentItem[] {
  const normalizedQuery = filters.query?.trim().toLowerCase() ?? "";

  return getAllContent().filter((item) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.synopsis.toLowerCase().includes(normalizedQuery);

    const matchesType = !filters.type || item.type === filters.type;
    const matchesRegion = !filters.region || item.region === filters.region;
    const matchesGenre = !filters.genre || item.genres.includes(filters.genre);

    return matchesQuery && matchesType && matchesRegion && matchesGenre;
  });
}

export function getRelatedContent(source: ContentItem, limit = 8): ContentItem[] {
  return getAllContent()
    .filter((candidate) => candidate.id !== source.id)
    .map((candidate) => {
      const sharedGenreCount = candidate.genres.filter((genre) =>
        source.genres.includes(genre)
      ).length;
      const regionBoost = candidate.region === source.region ? 2 : 0;
      const typeBoost = candidate.type === source.type ? 1 : 0;

      return {
        item: candidate,
        score: sharedGenreCount * 4 + regionBoost + typeBoost + candidate.rankScore / 100,
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((scored) => scored.item);
}

function idsToItems(ids: string[]): ContentItem[] {
  return getItemsByIds(ids);
}

function takeByFilter(limit: number, matcher: (item: ContentItem) => boolean): ContentItem[] {
  return getAllContent().filter(matcher).slice(0, limit);
}

export function getHomeRows(userState?: DemoUserState): HomeRow[] {
  const continueWatchingIds =
    userState?.continueWatching
      .slice()
      .sort((a, b) =>
        new Date(b.updatedAtIso).getTime() - new Date(a.updatedAtIso).getTime()
      )
      .map((entry) => entry.contentId) ?? [];

  const likedIds = userState?.likedIds ?? [];

  const rows: HomeRow[] = [
    {
      id: "top-10",
      title: "Top 10 Today",
      description: "Most watched titles on Netflox demo now.",
      items: getTopTen(),
    },
    {
      id: "continue-watching",
      title: "Continue Watching",
      description: "Resume right where you left off.",
      items: idsToItems(continueWatchingIds),
    },
    {
      id: "my-list",
      title: "My List",
      description: "Your saved titles.",
      items: idsToItems(likedIds),
    },
    {
      id: "thai-movies",
      title: "Thai Movies",
      description: "Thai stories with strong local identity.",
      items: takeByFilter(12, (item) => item.region === "thai" && item.type === "movie"),
    },
    {
      id: "chinese-movies",
      title: "Chinese Movies",
      description: "From urban thrillers to historical drama.",
      items: takeByFilter(12, (item) => item.region === "chinese" && item.type === "movie"),
    },
    {
      id: "korean-movies",
      title: "Korean Movies",
      description: "Sharp pace and memorable characters.",
      items: takeByFilter(12, (item) => item.region === "korean" && item.type === "movie"),
    },
    {
      id: "thai-series",
      title: "Thai Series",
      description: "Serial storytelling made for long nights.",
      items: takeByFilter(12, (item) => item.region === "thai" && item.type === "series"),
    },
    {
      id: "chinese-series",
      title: "Chinese Series",
      description: "Mystery, medicine, and modern drama.",
      items: takeByFilter(12, (item) => item.region === "chinese" && item.type === "series"),
    },
    {
      id: "korean-series",
      title: "Korean Series",
      description: "Fast, emotional, and highly bingeable.",
      items: takeByFilter(12, (item) => item.region === "korean" && item.type === "series"),
    },
    {
      id: "anime-picks",
      title: "Anime Picks",
      description: "Stylized worlds and character journeys.",
      items: takeByFilter(12, (item) => item.type === "anime"),
    },
    {
      id: "doc-spotlight",
      title: "Documentary Spotlight",
      description: "True stories and real systems.",
      items: takeByFilter(12, (item) => item.type === "documentary"),
    },
    {
      id: "romance",
      title: "Romance",
      description: "Warm, slow, and complicated love lines.",
      items: takeByFilter(12, (item) => item.genres.includes("romance")),
    },
    {
      id: "comedy",
      title: "Comedy",
      description: "Light, absurd, and good for reset nights.",
      items: takeByFilter(12, (item) => item.genres.includes("comedy")),
    },
    {
      id: "action-sci-fi",
      title: "Action and Sci-Fi",
      description: "High tempo worlds and sharp stakes.",
      items: takeByFilter(
        12,
        (item) => item.genres.includes("action") || item.genres.includes("sci-fi")
      ),
    },
    {
      id: "horror-thriller",
      title: "Horror and Thriller",
      description: "Nerve-heavy picks for late hours.",
      items: takeByFilter(
        12,
        (item) => item.genres.includes("horror") || item.genres.includes("thriller")
      ),
    },
  ];

  return rows.filter((row) => row.items.length > 0);
}
