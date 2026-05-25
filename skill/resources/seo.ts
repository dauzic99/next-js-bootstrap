import { Metadata } from "next";

interface SeoConfig {
  title?: string;
  description?: string;
  keywords?: string[];
  openGraph?: {
    title?: string;
    description?: string;
    type?: string;
    images?: string | { url: string; width?: number; height?: number; alt?: string }[];
    url?: string;
  };
}

export function getSeoMetadata(config: SeoConfig = {}): Metadata {
  const defaultTitle = "My Application - Premium Web Base";
  const defaultDesc = "A modern premium frontend built with Next.js App Router and standard agent rules.";
  const defaultKeywords = [
    "NextJS",
    "App Router",
    "TailwindCSS",
    "Agent Guided",
    "Obsidian Vault"
  ];

  const title = config.title ? `${config.title} | BaseApp` : defaultTitle;
  const description = config.description || defaultDesc;
  const keywords = config.keywords || defaultKeywords;

  const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL 
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` 
    : "http://localhost:3000";

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: (config.openGraph?.type as any) || "website",
      siteName: "BaseApp",
      url: config.openGraph?.url || "/",
      images: config.openGraph?.images || [
        {
          url: "/images/og-image.png",
          width: 1200,
          height: 630,
          alt: "BaseApp Logo",
        }
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
