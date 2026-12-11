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
  const canonical = localizePath("/terms-of-service", locale);
  return {
    title: "Terms of Service | Abyssal Escape Roblox Wiki",
    description: "Review the terms for using this independent fan wiki, verifying game information, and avoiding misuse or unauthorized access.",
    alternates: {
      canonical,
      languages: languageAlternates("/terms-of-service"),
    },
  };
}

import { LegalPage } from "@/components/legal-page";

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service">
      <p>This site is an independent fan-made guide hub. Content is provided for informational and entertainment purposes only.</p>
      <p>Game details, killer rosters and mechanics change as Abyssal Escape evolves. Always verify with the official Roblox game page and the developers' channels for the latest.</p>
      <p>By using this site, you agree not to misuse it, attempt unauthorized access, or present this fan wiki as an official game property. Players are responsible for complying with Roblox's terms of service.</p>
    </LegalPage>
  );
}
