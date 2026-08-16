import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const SITE_URL = "https://playar.co";
const DESCRIPTION =
  "PlayAR brings augmented reality quarterback training to the football field, with real-time motion tracking and AI-powered performance analysis.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PlayAR | AR Football Training",
    template: "%s | PlayAR",
  },
  description: DESCRIPTION,
  keywords: [
    "PlayAR",
    "augmented reality football training",
    "quarterback training",
    "AR sports technology",
    "Gabriel Duarte Rengifo",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "PlayAR",
    title: "PlayAR | AR Football Training",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "PlayAR | AR Football Training",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    // Replace with the real token from Google Search Console
    // (Settings > Ownership verification > HTML tag) once the property is added.
    google: "REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_TOKEN",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PlayAR",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  founder: {
    "@type": "Person",
    name: "Gabriel Duarte Rengifo",
    url: "https://gabriel.duarterengifo.com",
    sameAs: ["https://www.linkedin.com/in/gabrielduarter/"],
  },
  sameAs: ["https://gabriel.duarterengifo.com"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-full bg-gradient-to-b from-blue-50 to-white`}>
        {children}
        <SpeedInsights />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
