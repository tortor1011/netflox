"use client";

import { useQuery } from "@tanstack/react-query";
import { getMovieDetails } from "@/services/movieService";
import { FaPlay, FaTimes, FaPlus, FaCheck, FaVolumeUp, FaVolumeMute } from "react-icons/fa";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { TMDB_IMAGE_BASE_URL } from "@/services/api";

interface MovieModalProps {
  movieId: number | null;
  mediaType: "movie" | "tv";
  onClose: () => void;
}

export function MovieModal({ movieId, mediaType, onClose }: MovieModalProps) {
  const [isMuted, setIsMuted] = useState(true);
  const { mounted, isInMyList, toggleMyList } = useAuth();

  const { data: movie, isLoading } = useQuery({
    queryKey: ["movie", movieId, mediaType],
    queryFn: () => getMovieDetails(movieId!, mediaType),
    enabled: !!movieId,
  });

  const handleClose = () => {
    onClose();
  };

  if (!movieId) return null;

  const trailer = movie?.videos?.results.find(
    (vid) => vid.type === "Trailer" || vid.type === "Teaser"
  );

  const inList = mounted && movie ? isInMyList(movie.id) : false;
  const runtime = movie?.runtime || movie?.episode_run_time?.[0] || 0;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/70 px-4 md:px-0">
      {/* Click away layer */}
      <div className="absolute inset-0" onClick={handleClose} />

      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-xl bg-[#181818] shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-[#181818] hover:bg-white/20 transition text-white"
        >
          <FaTimes />
        </button>

        <div className="relative aspect-video w-full bg-black">
          {isLoading ? (
            <div className="flex h-full items-center justify-center skeleton">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-[#e50914] border-transparent" />
            </div>
          ) : trailer ? (
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&modestbranding=1&rel=0`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute left-0 top-0 h-full w-full object-cover"
            />
          ) : (
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${TMDB_IMAGE_BASE_URL}${movie?.backdrop_path})` }}
            />
          )}

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-[#181818] to-transparent" />

          <div className="absolute bottom-6 left-10 flex items-center gap-4">
            <button className="flex items-center gap-2 rounded bg-white px-8 py-2 font-bold text-black hover:bg-neutral-300 transition">
              <FaPlay /> Play
            </button>
            <button
              onClick={() => movie && toggleMyList(movie)}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/50 bg-[#2a2a2a]/60 text-white transition hover:border-white"
            >
              {inList ? <FaCheck /> : <FaPlus />}
            </button>
          </div>

          <button
            className="absolute bottom-6 right-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/50 bg-[#2a2a2a]/60 text-white transition hover:border-white"
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
          </button>
        </div>

        <div className="p-10 px-10 text-white">
          <div className="flex gap-8">
            <div className="w-2/3">
              <div className="mb-4 flex items-center gap-3 text-sm font-semibold">
                <span className="text-green-400">{Math.round((movie?.vote_average || 0) * 10)}% Match</span>
                <span>{movie?.release_date?.substring(0, 4) || movie?.first_air_date?.substring(0, 4)}</span>
                <span className="rounded border border-white/40 px-1.5 py-px text-xs text-zinc-300">HD</span>
                <span>{runtime > 0 ? `${runtime} min` : "-"}</span>
              </div>
              <p className="text-base leading-relaxed text-zinc-300">{movie?.overview}</p>
            </div>

            <div className="w-1/3 text-sm hidden md:block">
              {movie?.genres && (
                <div className="mb-2 text-zinc-400">
                  <span className="text-zinc-600">Genres:</span>{" "}
                  <span className="text-zinc-300">{movie.genres.map((g) => g.name).join(", ")}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
