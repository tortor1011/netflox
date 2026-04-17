import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { NetfloxHeader } from "@/components/netflox-header";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getServerLocale } from "@/lib/i18n/get-server-locale";
import { LanguageProvider } from "@/providers/language-provider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Netflox | Streaming Demo",
    template: "%s | Netflox",
  },
  description:
    "Netflox is a production-style streaming demo with catalog discovery, search, continue watching, and recommendation-ready structure.",
  keywords: [
    "netflox",
    "streaming demo",
    "next.js",
    "category browsing",
    "continue watching",
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getServerLocale();
  const dictionary = getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#060608] text-white">
        <LanguageProvider initialLocale={locale}>
          <div className="relative flex min-h-full flex-col">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(229,9,20,0.18),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(245,158,11,0.14),transparent_35%)]" />
            <div className="relative z-10 flex min-h-full flex-col">
              <NetfloxHeader dictionary={dictionary} />
              <main className="flex flex-1 flex-col">{children}</main>
            </div>
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
