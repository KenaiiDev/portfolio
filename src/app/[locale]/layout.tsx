import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  unstable_setRequestLocale,
} from "next-intl/server";
import localFont from "next/font/local";
import { LOCALES } from "@/constants/locales";
import { SITE_CONFIG } from "@/constants/metadata";
import { JetBrains_Mono, Fira_Code } from "next/font/google";
import { getBlobSources } from "@/lib/getBlobSources";
import { localizedAlternates, localizedUrl } from "@/lib/localizedUrl";
import Background from "@/components/background";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const Renogare = localFont({
  src: "../../../public/fonts/Renogare-Regular.otf",
  display: "swap",
  variable: "--font-renogare",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-jetbrains",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-firacode",
});

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const t = await getTranslations({ locale });
  const shareImage = {
    url: `${SITE_CONFIG.url}/og-${locale}.png`,
    width: 1200,
    height: 630,
    alt: t("homeMetaTitle"),
  };

  return {
    title: {
      default: t("homeMetaTitle"),
      template: `%s | ${SITE_CONFIG.name}`,
    },
    description: t("homeMetaDescription"),
    keywords: [
      "Full Stack Developer",
      "React",
      "Next.js",
      "TypeScript",
      "Web Development",
      "Portfolio",
      "Argentina",
    ],
    authors: [{ name: SITE_CONFIG.name }],
    creator: SITE_CONFIG.name,
    openGraph: {
      type: "website",
      locale: locale,
      url: localizedUrl(locale),
      title: t("homeMetaTitle"),
      description: t("homeMetaDescription"),
      siteName: SITE_CONFIG.name,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      images: [shareImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: localizedAlternates(locale),
  };
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const messages = await getMessages();
  const blobSources = await getBlobSources();

  return (
    <div
      lang={locale}
      className={`${Renogare.className} ${jetBrainsMono.variable} ${firaCode.variable}`}
    >
      <NextIntlClientProvider messages={messages}>
        <main className="w-full min-h-screen overflow-x-hidden relative">
          <Background blobSources={blobSources} />
          {children}
        </main>
      </NextIntlClientProvider>
      <Analytics />
    </div>
  );
}
