"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { searchMovies } from "@/services/movieService";
import { TitleCard } from "@/components/title-card";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { FaSearch } from "react-icons/fa";
import { useLanguage } from "@/providers/language-provider";

type SearchViewProps = {
  initialQuery: string;
};

export function SearchView({ initialQuery }: SearchViewProps) {
  const query = initialQuery;
  const { dictionary } = useLanguage();

  const { ref, inView } = useInView();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["search", query],
    queryFn: ({ pageParam = 1 }) => searchMovies(query, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
    enabled: !!query,
  });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage, hasNextPage, isFetchingNextPage]);

  const allMovies = data?.pages.flatMap((page) => page.results) || [];

  return (
    <div className="mx-auto flex w-full max-w-350 flex-1 flex-col gap-6 px-4 pb-8 pt-8 md:px-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-black text-white md:text-4xl">{dictionary.searchView.title}</h1>
        <p className="text-sm text-zinc-300 md:text-base">{dictionary.searchView.subtitle}</p>
      </header>

      <form className="relative w-full max-w-2xl" action="/search">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
        <input
          name="q"
          defaultValue={query}
          placeholder={dictionary.searchView.inputPlaceholder}
          className="w-full rounded-full border border-white/20 bg-black/60 py-3 pl-12 pr-4 text-white outline-none focus:border-[#e50914] focus:bg-black"
        />
      </form>

      {!query ? (
        <div className="mt-8 text-center text-sm text-zinc-400">
          {dictionary.searchView.enterPrompt}
        </div>
      ) : status === "pending" ? (
        <div className="mt-8 text-center text-sm text-zinc-400 flex items-center justify-center gap-2">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-t-[#e50914] border-transparent" />
          {dictionary.searchView.searching}
        </div>
      ) : status === "error" ? (
        <div className="mt-8 text-center text-sm text-[#e50914]">
          {dictionary.searchView.error}
        </div>
      ) : allMovies.length === 0 ? (
        <div className="mt-8 text-center text-sm text-zinc-300">
          {dictionary.searchView.noResultsPrefix} &quot;{query}&quot;.
        </div>
      ) : (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-zinc-300">
              {dictionary.searchView.resultsFor} &quot;{query}&quot; ({allMovies.length})
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {allMovies.map((item) => (
              <TitleCard key={`${item.id}-${item.media_type}`} item={item} />
            ))}
          </div>

          <div
            ref={ref}
            className="flex h-16 items-center justify-center mt-8"
          >
            {isFetchingNextPage ? (
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-t-[#e50914] border-transparent" />
            ) : hasNextPage ? (
              <span className="text-sm text-zinc-500">{dictionary.searchView.scrollForMore}</span>
            ) : (
              <span className="text-sm text-zinc-500">{dictionary.searchView.endOfResults}</span>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
