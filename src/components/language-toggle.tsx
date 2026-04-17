"use client";

import { useRouter } from "next/navigation";

import { useLanguage } from "@/providers/language-provider";

export function LanguageToggle() {
  const router = useRouter();
  const { locale, dictionary, toggleLocale } = useLanguage();

  const title = locale === "th"
    ? dictionary.languageToggle.switchToEnglish
    : dictionary.languageToggle.switchToThai;

  return (
    <button
      type="button"
      onClick={() => {
        toggleLocale();
        router.refresh();
      }}
      className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-white transition hover:bg-white/20"
      title={title}
      aria-label={title}
    >
      {dictionary.languageToggle.buttonLabel}
    </button>
  );
}
