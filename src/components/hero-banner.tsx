import Link from "next/link";
import { Movie } from "@/types/movie";
import { TMDB_IMAGE_BASE_URL } from "@/services/api";
import { FaPlay, FaInfoCircle } from "react-icons/fa";

interface HeroBannerProps {
  item: Movie;
  labels: {
    match: string;
    play: string;
    moreInfo: string;
  };
}

export function HeroBanner({ item, labels }: HeroBannerProps) {
  const title = item.title || item.name || item.original_title;
  const mediaType = item.media_type ?? "movie";
  const detailsHref = `/movie/${item.id}?type=${mediaType}`;

  // Truncate overview
  const truncate = (str: string, n: number) => {
    return str?.length > n ? str.substring(0, n - 1) + "..." : str;
  };

  return (
    <section
      className="relative h-[58vh] min-h-90 w-full bg-cover bg-center bg-no-repeat text-white md:h-[62vh]"
      style={{
        backgroundImage: `url("${TMDB_IMAGE_BASE_URL}${item.backdrop_path || item.poster_path}")`,
      }}
    >
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/45 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/35 to-transparent" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-350 flex-col justify-end px-4 pb-10 pt-28 md:px-8 md:pb-14">
        <h1 className="w-full max-w-2xl text-3xl font-black drop-shadow-lg md:text-5xl">
          {title}
        </h1>

        <div className="mt-4 flex max-w-2xl flex-col gap-4 text-shadow-md">
          <div className="flex items-center gap-2 text-sm font-semibold text-green-400">
            <span>
              {Math.round((item.vote_average || 0) * 10)}% {labels.match}
            </span>
            <span className="ml-2 text-zinc-300">
              {item.release_date ? item.release_date.substring(0, 4) : item.first_air_date?.substring(0, 4)}
            </span>
          </div>

          <p className="text-sm font-medium leading-relaxed text-gray-200 drop-shadow md:text-base md:leading-normal">
            {truncate(item.overview, 200)}
          </p>

          <div className="mt-2 flex items-center gap-3">
            <Link
              href={detailsHref}
              className="flex items-center gap-2 rounded bg-white px-6 py-2.5 text-sm font-bold text-black transition hover:bg-white/80 md:px-8 md:py-3"
            >
              <FaPlay className="text-base" />
              {labels.play}
            </Link>
            <Link
              href={detailsHref}
              className="flex items-center gap-2 rounded bg-gray-500/70 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-500/50 md:px-8 md:py-3"
            >
              <FaInfoCircle className="text-lg" />
              {labels.moreInfo}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
