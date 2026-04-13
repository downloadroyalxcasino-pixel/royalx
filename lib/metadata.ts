import type { Metadata } from "next";
import { SITE_INFO } from "@/data/app";

interface MetaOptions {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
  ogImage?: string;
}

export function buildMetadata({
  title,
  description,
  path = "",
  noIndex = false,
  ogImage = "/og-image.png",
}: MetaOptions): Metadata {
  const url = `${SITE_INFO.url}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(SITE_INFO.url),
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_INFO.name,
      locale: SITE_INFO.locale,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: SITE_INFO.twitterHandle,
      images: [ogImage],
    },
  };
}
