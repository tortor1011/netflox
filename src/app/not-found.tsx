import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">404</p>
      <h1 className="text-4xl font-black text-white">Title not found</h1>
      <p className="max-w-xl text-sm text-zinc-300">
        The page you requested is not available in this demo catalog.
      </p>
      <Link
        href="/"
        className="rounded-full bg-[#e50914] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#f31924]"
      >
        Back to Home
      </Link>
    </div>
  );
}
