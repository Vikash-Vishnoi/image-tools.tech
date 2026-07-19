import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { DeferredAnalytics } from "../components/DeferredAnalytics";
import { RouteTransitionProgress } from "@/components/RouteTransitionProgress";
import SiteHeader from "@/components/SiteHeader";
import { getOgSvgPath } from "@/lib/seo";
import "./globals.css";

const SITE_TITLE = "Image Tools — Free Image Converter";
const SITE_DESCRIPTION =
  "Free image converter tools: compress, resize, and convert images with no upload. Works on mobile and helps meet government form upload limits.";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://image-tools.tech";
const NORMALIZED_SITE_URL = SITE_URL.replace(/\/$/, "");
const CLARITY_PROJECT_ID = "xoxnohaqkl";
const TWITTER_CREATOR = process.env.NEXT_PUBLIC_TWITTER_CREATOR ?? "@imagetoolstech";
const HOME_OG_IMAGE = getOgSvgPath("home");
const GRAIN_OVERLAY_STYLE = {
  backgroundImage:
    `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
} as const;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s",
  },
  alternates: {
    canonical: `${NORMALIZED_SITE_URL}/`,
  },
  description: SITE_DESCRIPTION,
  applicationName: "Image Tools",
  keywords: [
    "image converter",
    "compress image whatsapp",
    "heic to jpg",
    "passport size photo resize",
    "resize image online free",
    "image tools free",
  ],
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    type: "website",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: NORMALIZED_SITE_URL,
    locale: "en_IN",
    siteName: "Image Tools",
    images: [
      {
        url: HOME_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Image Tools — Free Image Converter",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: TWITTER_CREATOR,
    images: [HOME_OG_IMAGE],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f3ec" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const gaId = (process.env.NEXT_PUBLIC_GA_ID ?? "").trim();
  const hasValidGaId = /^G-[A-Z0-9]+$/i.test(gaId);
  const currentYear = new Date().getFullYear();
  const twitterProfile = TWITTER_CREATOR.startsWith("@")
    ? `https://x.com/${TWITTER_CREATOR.slice(1)}`
    : TWITTER_CREATOR.startsWith("http")
      ? TWITTER_CREATOR
      : undefined;
  const organizationSameAs = twitterProfile ? [twitterProfile] : [];
  const organizationLogoUrl = `${NORMALIZED_SITE_URL}/icon-192x192.png`;
  const organizationLogoJsonLd = {
    "@type": "ImageObject",
    url: organizationLogoUrl,
    width: 192,
    height: 192,
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Image Tools",
    "@id": `${NORMALIZED_SITE_URL}#website`,
    url: NORMALIZED_SITE_URL,
    description: "Free image converter tools",
    inLanguage: "en-IN",
    publisher: {
      "@id": `${NORMALIZED_SITE_URL}#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${NORMALIZED_SITE_URL}/image-converter?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${NORMALIZED_SITE_URL}#organization`,
    name: "Image Tools",
    url: NORMALIZED_SITE_URL,
    logo: organizationLogoJsonLd,
    image: organizationLogoUrl,
    ...(organizationSameAs.length > 0 ? { sameAs: organizationSameAs } : {}),
  };

  const webApplicationJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Image Tools",
    url: NORMALIZED_SITE_URL,
    description:
      "Free image converter tools — compress, resize, convert HEIC, JPG, PNG, WebP, AVIF",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    featureList: [
      "HEIC to JPG conversion",
      "Image compression for WhatsApp",
      "Passport photo resize",
      "No file upload required",
      "Works on Android and iPhone",
    ],
    inLanguage: "en-IN",
    countryOfOrigin: "IN",
  };

  const siteNavigationJsonLd = {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    name: [
      "HEIC to JPG",
      "Compress Image",
      "Resize Image",
      "Image Converter",
      "Image to PDF",
      "PDF to Image",
      "Blog",
      "About",
      "Feedback",
      "Contact",
      "Privacy Policy",
      "Terms of Use",
      "Disclaimer",
    ],
    url: [
      `${NORMALIZED_SITE_URL}/heic-to-jpg`,
      `${NORMALIZED_SITE_URL}/compress-image`,
      `${NORMALIZED_SITE_URL}/resize-image`,
      `${NORMALIZED_SITE_URL}/image-converter`,
      `${NORMALIZED_SITE_URL}/image-to-pdf`,
      `${NORMALIZED_SITE_URL}/pdf-to-image`,
      `${NORMALIZED_SITE_URL}/blog`,
      `${NORMALIZED_SITE_URL}/about`,
      `${NORMALIZED_SITE_URL}/feedback`,
      `${NORMALIZED_SITE_URL}/contact`,
      `${NORMALIZED_SITE_URL}/privacy-policy`,
      `${NORMALIZED_SITE_URL}/terms`,
      `${NORMALIZED_SITE_URL}/disclaimer`,
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <Script id="microsoft-clarity" strategy="beforeInteractive" nonce={nonce}>
          {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`}
        </Script>
        <link
          rel="preload"
          href="/fonts/syne-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="site-body min-h-full flex flex-col bg-background text-foreground">
        <RouteTransitionProgress />
        <script
          nonce={nonce}
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          nonce={nonce}
          id="schema-navigation"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationJsonLd) }}
        />
        <script
          nonce={nonce}
          id="schema-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          nonce={nonce}
          id="schema-webapp"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationJsonLd) }}
        />

        <div aria-hidden className="grain-overlay" style={GRAIN_OVERLAY_STYLE} />

        <SiteHeader />

        <main className="flex-1">{children}</main>

        <footer className="site-footer mt-14">
          <div className="mx-auto w-full max-w-7xl px-3 py-10 sm:px-5 lg:px-6">
            <div className="footer-top">
              <div>
                <div className="footer-logo" role="img" aria-label="Image Tools">
                  <span className="footer-logo-word" aria-hidden>image</span>
                  <span className="footer-dot" aria-hidden />
                  <span className="footer-logo-word" aria-hidden>tools</span>
                </div>
                <div className="footer-tag">Free image tools. Forever.</div>
              </div>

              <div className="footer-grid">
                <div>
                  <div className="footer-col-title">Tools</div>
                  <Link href="/heic-to-jpg" className="footer-link" prefetch={false}>
                    HEIC to JPG
                  </Link>
                  <Link href="/compress-image" className="footer-link" prefetch={false}>
                    Compress Image
                  </Link>
                  <Link href="/resize-image" className="footer-link" prefetch={false}>
                    Resize Image
                  </Link>
                  <Link href="/png-to-webp" className="footer-link" prefetch={false}>
                    PNG to WebP
                  </Link>
                </div>
                <div>
                  <div className="footer-col-title">Site</div>
                  <Link href="/" className="footer-link" prefetch={false}>
                    All tools
                  </Link>
                  <Link href="/about" className="footer-link" prefetch={false}>
                    About
                  </Link>
                  <Link href="/blog" className="footer-link" prefetch={false}>
                    Blog
                  </Link>
                  <Link href="/image-to-pdf" className="footer-link" prefetch={false}>
                    Image to PDF
                  </Link>
                </div>
                <div>
                  <div className="footer-col-title">Utility</div>
                  <Link href="/feedback" className="footer-link" prefetch={false}>
                    Feedback Form
                  </Link>
                  <Link href="/disclaimer" className="footer-link" prefetch={false}>
                    Disclaimer
                  </Link>
                  <Link href="/privacy-policy" className="footer-link" prefetch={false}>
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="footer-link" prefetch={false}>
                    Terms of Use
                  </Link>
                  <Link href="/contact" className="footer-link" prefetch={false}>
                    Contact
                  </Link>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <p className="footer-copy">© {currentYear} Image Tools</p>
              <p className="footer-made">Built for privacy-first image workflows</p>
            </div>
          </div>
        </footer>

        {hasValidGaId ? (
          <DeferredAnalytics gaId={gaId} nonce={nonce} />
        ) : null}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
