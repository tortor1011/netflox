import Link from "next/link";
import { notFound } from "next/navigation";

import { getDictionary } from "@/lib/i18n/dictionary";
import { getServerLocale } from "@/lib/i18n/get-server-locale";
import { TMDB_IMAGE_BASE_URL } from "@/services/api";
import { getMovieDetails } from "@/services/movieService";

type MovieDetailPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ type?: string }>;
};

export const dynamic = "force-dynamic";

export default async function MovieDetailPage({ params, searchParams }: MovieDetailPageProps) {
  const { id } = await params;
  const { type } = await searchParams;
  const locale = await getServerLocale();
  const dictionary = getDictionary(locale);

  const movieId = Number(id);
  if (!Number.isFinite(movieId)) {
    notFound();
  }

  const mediaType = type === "tv" ? "tv" : "movie";

  let movie;
  try {
    movie = await getMovieDetails(movieId, mediaType);
  } catch {
    notFound();
  }

  const title = movie.title || movie.name || movie.original_title || movie.original_name;
  const releaseYear = (movie.release_date || movie.first_air_date || "").slice(0, 4);
  const runtime = movie.runtime || movie.episode_run_time?.[0] || 0;
  const trailer = movie.videos?.results.find(
    (video) => video.site === "YouTube" && (video.type === "Trailer" || video.type === "Teaser")
  );

  return (
    <div className="mx-auto flex w-full max-w-350 flex-1 flex-col gap-8 px-4 pb-12 pt-8 md:px-8">
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#111317] shadow-2xl">
        <div className="relative aspect-video w-full bg-black">
          {trailer ? (
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=0&mute=0&controls=1&modestbranding=1&rel=0`}
              title={`${title} trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute left-0 top-0 h-full w-full"
            />
          ) : (
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${TMDB_IMAGE_BASE_URL}${movie.backdrop_path || movie.poster_path})`,
              }}
            />
          )}

          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent p-5 md:p-8">
            <h1 className="text-2xl font-black text-white md:text-4xl">{title}</h1>
            <p className="mt-2 text-sm text-zinc-200 md:text-base">
              {Math.round((movie.vote_average || 0) * 10)}% {dictionary.movieDetail.match}
              {releaseYear ? ` • ${releaseYear}` : ""}
              {runtime > 0 ? ` • ${runtime} min` : ""}
            </p>
          </div>
        </div>

        <div className="grid gap-6 p-5 md:grid-cols-[2fr_1fr] md:p-8">
          <div>
            <p className="text-base leading-7 text-zinc-300">
              {movie.overview || dictionary.movieDetail.noSynopsis}
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <p className="text-zinc-300">
              <span className="text-zinc-500">{dictionary.movieDetail.type}:</span> {mediaType.toUpperCase()}
            </p>
            <p className="text-zinc-300">
              <span className="text-zinc-500">{dictionary.movieDetail.rating}:</span>{" "}
              {movie.vote_average?.toFixed(1) ?? "-"} / 10
            </p>
            {movie.genres?.length ? (
              <p className="text-zinc-300">
                <span className="text-zinc-500">{dictionary.movieDetail.genres}:</span>{" "}
                {movie.genres.map((genre) => genre.name).join(", ")}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          {dictionary.movieDetail.backHome}
        </Link>
        <Link
          href="/search"
          className="rounded-full bg-[#e50914] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#f31924]"
        >
          {dictionary.movieDetail.browseMore}
        </Link>
      </div>
    </div>
  );
}
