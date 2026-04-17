"use client";

import Image from "next/image";
import Link from "next/link";
import { Movie } from "@/types/movie";
import { TMDB_IMAGE_BASE_URL } from "@/services/api";
import { FaCheck, FaPlay, FaPlus, FaStar } from "react-icons/fa";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/providers/language-provider";

interface TitleCardProps {
  item: Movie;
  rankBadge?: number;
}

export function TitleCard({ item, rankBadge }: TitleCardProps) {
  const { mounted, isInMyList, toggleMyList } = useAuth();
  const { dictionary } = useLanguage();

  const title = item.title || item.name || item.original_title;
  const imagePath = item.poster_path || item.backdrop_path;
  const releaseYear = (item.release_date || item.first_air_date || "").slice(0, 4);
  const inList = mounted ? isInMyList(item.id) : false;
  const rating = Number.isFinite(item.vote_average) ? item.vote_average.toFixed(1) : "-";
  const mediaType = item.media_type === "tv" ? "tv" : "movie";
  const detailsHref = `/movie/${item.id}?type=${mediaType}`;

  return (
    <article className="group overflow-hidden rounded-xl border border-white/10 bg-zinc-900/80 transition duration-200 hover:-translate-y-1 hover:border-white/25 hover:shadow-2xl">
      <Link href={detailsHref} className="block">
        <div className="relative aspect-2/3 w-full bg-zinc-800">
          {imagePath ? (
            <Image
              src={`${TMDB_IMAGE_BASE_URL}${imagePath}`}
              alt={title || "Movie poster"}
              fill
              className="object-cover transition duration-200 group-hover:brightness-110"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-neutral-900 p-4 text-center text-sm font-bold text-white">
              {title}
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/50 to-transparent p-3">
            <h3 className="line-clamp-1 text-sm font-bold text-white md:text-base">{title}</h3>
            <div className="mt-1 flex items-center justify-between text-xs text-zinc-300">
              <span>{releaseYear || dictionary.titleCard.unknownYear}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
                <FaStar className="text-[10px]" />
                {rating}
              </span>
            </div>
          </div>

          {rankBadge ? (
            <span className="absolute left-2 top-2 rounded-full bg-[#e50914] px-2.5 py-1 text-xs font-black text-white shadow-lg">
              #{rankBadge}
            </span>
          ) : null}
        </div>
      </Link>

      <div className="flex items-center gap-2 border-t border-white/10 p-3">
        <Link
          href={detailsHref}
          className="inline-flex items-center gap-1 rounded-md bg-white px-3 py-1.5 text-xs font-bold text-black transition hover:bg-zinc-200"
        >
          <FaPlay className="text-[10px]" />
          {dictionary.titleCard.play}
        </Link>
        <button
          type="button"
          onClick={() => toggleMyList(item)}
          className="inline-flex items-center gap-1 rounded-md border border-white/20 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition hover:bg-white/10"
        >
          {inList ? <FaCheck className="text-[10px]" /> : <FaPlus className="text-[10px]" />}
          {inList ? dictionary.titleCard.inMyList : dictionary.titleCard.add}
        </button>
      </div>
    </article>
  );
}
