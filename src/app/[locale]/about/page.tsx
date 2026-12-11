import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

function localizePath(path: string, locale: string): string {
  return locale === routing.defaultLocale && true ? path : `/${locale}${path}`;
}

function languageAlternates(path: string): Record<string, string> {
  const base = "https://abyssalescaperoblox.wiki";
  return { ...Object.fromEntries(routing.locales.map((locale) => [locale, base + localizePath(path, locale)])), "x-default": base + localizePath(path, routing.defaultLocale) };
} 

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const canonical = localizePath("/about", locale);
  return {
    title: "About | Abyssal Escape Roblox Wiki",
    description: "Learn about this independent fan wiki, its community contributors, and its informational game guides.",
    alternates: {
      canonical,
      languages: languageAlternates("/about"),
    },
  };
}

import { LegalPage } from "@/components/legal-page";

export default function AboutPage() {
  return (
    <LegalPage title="About">
      <p>Abyssal Escape Roblox Wiki is an independent fan-built wiki covering the Roblox asymmetric horror game — the killer roster and abilities, survivor strategies, the red mist and the community, written from play and updated as the roster grows.</p>
      <p>From the first round to the last escape, this wiki follows the game from its October 2026 launch so every survivor's first night goes better than their first.</p>
    </LegalPage>
  );
}
