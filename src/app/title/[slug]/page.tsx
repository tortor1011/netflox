import Link from "next/link";
import { notFound } from "next/navigation";

import { TitleActions } from "@/components/title-actions";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getServerLocale } from "@/lib/i18n/get-server-locale";
import { getContentBySlug, getRelatedContent } from "@/lib/catalog";

type TitlePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function TitlePage({ params }: TitlePageProps) {
  const { slug } = await params;
  const locale = await getServerLocale();
  const dictionary = getDictionary(locale);
  const title = getContentBySlug(slug);

  if (!title) {
    notFound();
  }

  const related = getRelatedContent(title, 8);

  return (
    <div className="mx-auto flex w-full max-w-350 flex-1 flex-col gap-8 px-4 py-8 md:px-8">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#10131f] via-[#1a1f33] to-[#2c1216] p-6 md:p-10">
        <div className="absolute -right-16 -top-10 h-52 w-52 rounded-full bg-[#e50914]/30 blur-3xl" />

        <div className="relative space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-300">
            {dictionary.titlePage.titleDetail}
          </p>
          <h1 className="text-4xl font-black text-white md:text-5xl">{title.title}</h1>
          <p className="max-w-3xl text-sm leading-7 text-zinc-200 md:text-base">{title.synopsis}</p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-200">
            <span className="rounded-full border border-white/20 px-3 py-1">{title.type}</span>
            <span className="rounded-full border border-white/20 px-3 py-1">{title.region}</span>
            <span className="rounded-full border border-white/20 px-3 py-1">{title.year}</span>
            <span className="rounded-full border border-white/20 px-3 py-1">{title.maturity}</span>
            <span className="rounded-full border border-white/20 px-3 py-1">
              {title.durationMinutes} min
            </span>
            {title.seasons ? (
              <span className="rounded-full border border-white/20 px-3 py-1">
                {title.seasons} season(s)
              </span>
            ) : null}
            {title.episodes ? (
              <span className="rounded-full border border-white/20 px-3 py-1">
                {title.episodes} episode(s)
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2 text-xs uppercase tracking-wide text-zinc-300">
            {title.genres.map((genre) => (
              <span key={genre} className="rounded-full border border-white/20 px-3 py-1">
                {genre}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Link
              href={`/watch/${title.slug}`}
              className="rounded-full bg-[#e50914] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#f31924]"
            >
              {dictionary.titlePage.watch}
            </Link>
            <Link
              href={title.fallbackUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {dictionary.titlePage.openSourceLink}
            </Link>
            <TitleActions contentId={title.id} />
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-white">{dictionary.titlePage.moreLikeThis}</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {related.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/25 hover:bg-white/10"
            >
              <h3 className="line-clamp-1 text-base font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-xs text-zinc-300">
                {item.type} • {item.region} • {item.year}
              </p>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-300">{item.synopsis}</p>

              <div className="mt-4 flex items-center gap-2">
                <Link
                  href={`/title/${item.slug}`}
                  className="rounded-md border border-white/20 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  {dictionary.titlePage.details}
                </Link>
                <Link
                  href={`/watch/${item.slug}`}
                  className="rounded-md bg-[#e50914] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#f31924]"
                >
                  {dictionary.titlePage.watch}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
