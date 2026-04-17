"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#060608] px-4 text-white">
        <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Unexpected Error</p>
          <h1 className="mt-2 text-2xl font-black text-white">Something went wrong</h1>
          <p className="mt-3 text-sm text-zinc-300">
            {error?.message || "An unexpected issue occurred while rendering this page."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-5 rounded-full bg-[#e50914] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#f31924]"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
