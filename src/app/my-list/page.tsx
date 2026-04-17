"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { TitleCard } from "@/components/title-card";
import { useLanguage } from "@/providers/language-provider";

export default function MyListPage() {
  const { mounted, isLoggedIn, myList } = useAuth();
  const { dictionary } = useLanguage();

  if (!mounted) {
    return <div className="p-8 text-white">{dictionary.myList.loading}</div>;
  }

  return (
    <div className="mx-auto flex w-full max-w-350 flex-1 flex-col gap-8 px-4 pb-8 pt-8 md:px-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-black text-white md:text-4xl">{dictionary.myList.title}</h1>
        <p className="text-sm text-zinc-300 md:text-base">
          {isLoggedIn
            ? dictionary.myList.subtitleLoggedIn
            : dictionary.myList.subtitleLoggedOut}
        </p>
      </header>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white md:text-2xl">{dictionary.myList.savedTitles}</h2>
        </div>

        {!isLoggedIn ? (
          <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
            <Link href="/login" className="font-bold text-white hover:underline">
              {dictionary.login.signInButton}
            </Link>{" "}
            {dictionary.myList.signInPromptSuffix}
          </p>
        ) : myList.length === 0 ? (
          <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
            {dictionary.myList.emptyPrompt}
            <Link href="/" className="ml-2 font-bold text-white hover:underline">
              {dictionary.myList.exploreNow}
            </Link>
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {myList.map((item) => (
              <TitleCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
