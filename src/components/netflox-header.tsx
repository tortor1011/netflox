import Link from "next/link";

import { LanguageToggle } from "@/components/language-toggle";
import type { AppDictionary } from "@/lib/i18n/dictionary";

interface NetfloxHeaderProps {
  dictionary: AppDictionary;
}

export function NetfloxHeader({ dictionary }: NetfloxHeaderProps) {
  const navItems = [
    { href: "/", label: dictionary.header.home },
    { href: "/search", label: dictionary.header.search },
    { href: "/my-list", label: dictionary.header.myList },
    { href: "/login", label: dictionary.header.login },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111317]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-350 items-center justify-between px-4 py-3 md:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-2xl font-black uppercase tracking-[0.2em] text-[#e50914]"
          >
            Netflox
          </Link>

          <nav className="hidden items-center gap-5 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-zinc-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <form action="/search" className="hidden w-full max-w-md items-center gap-2 md:flex">
            <input
              name="q"
              placeholder={dictionary.header.searchPlaceholder}
              className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white outline-none placeholder:text-zinc-400 focus:border-[#e50914]"
            />
            <button
              type="submit"
              className="rounded-full bg-[#e50914] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#f31924]"
            >
              {dictionary.header.searchButton}
            </button>
          </form>

          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
