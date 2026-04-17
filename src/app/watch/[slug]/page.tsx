import Link from "next/link";
import { notFound } from "next/navigation";

import { WatchProgressControls } from "@/components/watch-progress-controls";
import { getContentBySlug } from "@/lib/catalog";
import { getDemoUserState } from "@/lib/demo-user-state";
import { isEmbedUrlAllowed, safeExternalUrl } from "@/lib/embed";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getServerLocale } from "@/lib/i18n/get-server-locale";

type WatchPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function WatchPage({ params }: WatchPageProps) {
  const { slug } = await params;
  const locale = await getServerLocale();
  const dictionary = getDictionary(locale);
  const title = getContentBySlug(slug);

  if (!title) {
    notFound();
  }

  const userState = getDemoUserState();
  const progress =
    userState.continueWatching.find((entry) => entry.contentId === title.id)?.progressPercent ?? 0;

  const canEmbed = isEmbedUrlAllowed(title.embedUrl);
  const fallbackUrl = safeExternalUrl(title.fallbackUrl);

  return (
    <div className="mx-auto grid w-full max-w-350 flex-1 gap-6 px-4 py-8 md:grid-cols-[2fr_1fr] md:px-8">
      <section className="space-y-4">
        <div>
          <h1 className="text-3xl font-black text-white md:text-4xl">{title.title}</h1>
          <p className="mt-2 text-sm text-zinc-300">{title.synopsis}</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-black">
          {canEmbed ? (
            <iframe
              src={title.embedUrl}
              title={`${title.title} player`}
              className="aspect-video w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center gap-3 p-6 text-center text-zinc-300">
              <p>{dictionary.watchPage.providerBlocked}</p>
              {fallbackUrl ? (
                <Link
                  href={fallbackUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#e50914] px-4 py-2 text-sm font-semibold text-white"
                >
                  {dictionary.watchPage.openSourceLink}
                </Link>
              ) : null}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/title/${title.slug}`}
            className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            {dictionary.watchPage.backToTitleDetails}
          </Link>
          {fallbackUrl ? (
            <Link
              href={fallbackUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/10"
            >
              {dictionary.watchPage.openSourceProvider}
            </Link>
          ) : null}
        </div>
      </section>

      <aside className="space-y-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            {dictionary.watchPage.nowPlaying}
          </p>
          <p className="mt-2 text-lg font-bold text-white">{title.title}</p>
          <p className="mt-2 text-sm text-zinc-300">
            {title.type} • {title.region} • {title.year}
          </p>
        </div>

        <WatchProgressControls contentId={title.id} initialProgress={progress} />
      </aside>
    </div>
  );
}
