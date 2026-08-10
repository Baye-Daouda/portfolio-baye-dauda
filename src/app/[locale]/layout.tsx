import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070a",
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isValidLocale(raw)) return {};
  const dict = getDictionary(raw);
  const { profile, metadata } = dict;

  return {
    title: metadata.title,
    description: metadata.description,
    authors: [{ name: profile.name.full }],
    keywords: metadata.keywords,
    openGraph: {
      title: metadata.title,
      description: profile.sidebarBio,
      type: "website",
      locale: metadata.ogLocale,
    },
    robots: { index: true, follow: true },
    alternates: {
      languages: {
        fr: "/fr",
        en: "/en",
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: raw } = await params;
  if (!isValidLocale(raw)) notFound();

  const dict = getDictionary(raw as Locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: dict.profile.name.full,
    jobTitle: dict.profile.title,
    email: dict.profile.email,
    url: "https://bayedaouda.dev",
    sameAs: [dict.profile.social.linkedin, dict.profile.social.github],
    knowsAbout: [
      "Data Science",
      "Machine Learning",
      "Artificial Intelligence",
      "Mobile Development",
      "React Native",
      "iOS",
      "Android",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
