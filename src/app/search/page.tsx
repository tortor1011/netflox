import { Suspense } from "react";

import { SearchView } from "@/components/search-view";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getServerLocale } from "@/lib/i18n/get-server-locale";
import { QueryProvider } from "@/providers/query-provider";

export const metadata = {
  title: "Search",
};

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const locale = await getServerLocale();
  const dictionary = getDictionary(locale);

  return (
    <QueryProvider>
      <Suspense
        fallback={
          <div className="mx-auto flex w-full max-w-350 flex-1 items-center justify-center px-4 py-16 text-sm text-zinc-300 md:px-8">
            {dictionary.searchPage.loading}
          </div>
        }
      >
        <SearchView initialQuery={(q ?? "").trim()} />
      </Suspense>
    </QueryProvider>
  );
}
