"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useEffect, useMemo } from "react";
import { MovieModal } from "@/components/movie-modal";

type ModalState = {
  movieId: number;
  mediaType: "movie" | "tv";
};

export function ModalProvider() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const modalState = useMemo<ModalState | null>(() => {
    const id = searchParams.get("modal");
    const mediaTypeParam = searchParams.get("mediaType");
    const parsedId = Number(id);

    if (id && Number.isFinite(parsedId)) {
      return {
        movieId: parsedId,
        mediaType: mediaTypeParam === "tv" ? "tv" : "movie",
      };
    }

    return null;
  }, [searchParams]);

  useEffect(() => {
    document.body.style.overflow = modalState ? "hidden" : "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [modalState]);

  const handleClose = () => {
    const currentParams = new URLSearchParams(Array.from(searchParams.entries()));
    currentParams.delete("modal");
    currentParams.delete("mediaType");
    const search = currentParams.toString();
    const query = search ? `?${search}` : "";
    router.push(`${pathname}${query}`, { scroll: false });
  };

  if (!modalState) return null;

  return (
    <MovieModal
      movieId={modalState.movieId}
      mediaType={modalState.mediaType}
      onClose={handleClose}
    />
  );
}
