import { ContentRow } from "@/components/content-row";
import { HeroBanner } from "@/components/hero-banner";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getServerLocale } from "@/lib/i18n/get-server-locale";
import { fetchMovies, ENDPOINTS } from "@/services/movieService";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const locale = await getServerLocale();
  const dictionary = getDictionary(locale);

  const [
    trending,
    netflixOriginals,
    topRated,
    actionMovies,
    comedyMovies,
    horrorMovies,
    romanceMovies,
    documentaries,
  ] = await Promise.all([
    fetchMovies(ENDPOINTS.trending),
    fetchMovies(ENDPOINTS.netflixOriginals),
    fetchMovies(ENDPOINTS.topRated),
    fetchMovies(ENDPOINTS.action),
    fetchMovies(ENDPOINTS.comedy),
    fetchMovies(ENDPOINTS.horror),
    fetchMovies(ENDPOINTS.romance),
    fetchMovies(ENDPOINTS.documentary),
  ]);

  const featured = trending.results.find((item) => Boolean(item.backdrop_path)) ?? trending.results[0];

  if (!featured) {
    return (
      <div className="mx-auto flex w-full max-w-350 flex-1 items-center justify-center px-4 py-24 text-zinc-300">
        {dictionary.home.loadError}
      </div>
    );
  }

  return (
    <div className="flex w-full flex-1 flex-col pb-16">
      <HeroBanner
        item={featured}
        labels={{
          match: dictionary.hero.match,
          play: dictionary.hero.play,
          moreInfo: dictionary.hero.moreInfo,
        }}
      />

      <div className="mx-auto w-full max-w-350 space-y-10 px-2 py-8 md:px-4">
        <ContentRow title={dictionary.home.trendingNow} items={trending.results.slice(0, 16)} />
        <ContentRow title={dictionary.home.originals} items={netflixOriginals.results.slice(0, 16)} />
        <ContentRow title={dictionary.home.top10} items={topRated.results.slice(0, 10)} isTopTen />
        <ContentRow title={dictionary.home.actionThrillers} items={actionMovies.results.slice(0, 16)} />
        <ContentRow title={dictionary.home.comedySpecials} items={comedyMovies.results.slice(0, 16)} />
        <ContentRow title={dictionary.home.horrorFilms} items={horrorMovies.results.slice(0, 16)} />
        <ContentRow title={dictionary.home.romance} items={romanceMovies.results.slice(0, 16)} />
        <ContentRow title={dictionary.home.documentaries} items={documentaries.results.slice(0, 16)} />
      </div>
    </div>
  );
}
