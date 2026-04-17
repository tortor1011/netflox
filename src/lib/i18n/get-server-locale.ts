import { cookies } from "next/headers";

import { LOCALE_COOKIE_KEY, Locale, resolveLocale } from "@/lib/i18n/dictionary";

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get(LOCALE_COOKIE_KEY)?.value;

  return resolveLocale(localeCookie);
}
