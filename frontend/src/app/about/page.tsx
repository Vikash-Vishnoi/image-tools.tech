import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("about");

export const metadata: Metadata = {
  title: "About Image Tools — Free Browser-Based Image Utilities",
  description:
    "Learn what Image Tools does, why we built privacy-first browser utilities, and how people use our free image converters for daily upload and sharing tasks.",
  keywords: [
    "about image tools",
    "browser image converter",
    "privacy first image tools",
    "free image utilities",
    "no upload image converter",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Image Tools — Free Browser-Based Image Utilities",
    description:
      "Learn what Image Tools does, why we built privacy-first browser utilities, and how people use our free image converters for daily upload and sharing tasks.",
    type: "website",
    locale: "en_IN",
    siteName: "Image Tools",
    url: "/about",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "About Image Tools",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Image Tools — Free Browser-Based Image Utilities",
    description:
      "Learn what Image Tools does, why we built privacy-first browser utilities, and how people use our free image converters for daily upload and sharing tasks.",
    images: [OG_IMAGE],
  },
};

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Image Tools",
  description:
    "Image Tools is a collection of fast, free, and private browser-based utilities to convert, compress, and resize images for daily workflows.",
  url: "https://image-tools.tech/about",
  isPartOf: {
    "@type": "WebSite",
    name: "Image Tools",
    url: "https://image-tools.tech",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />

      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">About Image Tools</h1>

      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        Image Tools is a collection of fast, free, and private browser-based utilities to convert,
        compress, resize, and transform images for everyday workflows. We built it for people who
        need quick, reliable results without complicated software, subscriptions, or privacy
        compromises.
      </p>

      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Our focus is practical use cases: government form uploads, passport and Aadhaar photo sizes,
        social media dimensions, PDF conversions, and lightweight image optimization. Across{" "}
        <strong>60+ tools</strong>, every operation is designed to run directly in your browser
        — your files never reach our servers.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Our Mission</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We believe essential digital tools should be accessible to everyone — no sign-up, no
        payment, no catch. Our mission is to provide simple, powerful, and privacy-respecting
        utilities that solve real-world problems without friction. We are committed to keeping every
        tool free and ensuring it runs efficiently on any device, anywhere.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Why We Built It Privacy-First</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        In an era where data privacy is increasingly rare, we chose a different path. By processing
        images directly in your browser using the Web APIs your device already has, we eliminate the
        need to upload sensitive files to external servers. This architecture guarantees:
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-[#6b6760]">
        <li>
          <strong>Zero file uploads:</strong> Your photos, documents, and images are processed
          entirely on your device and never transmitted to any server.
        </li>
        <li>
          <strong>No accounts or sign-ins:</strong> You open a tool, use it, and leave. Nothing is
          stored, tracked, or associated with you personally.
        </li>
        <li>
          <strong>Instant results:</strong> Because processing is local, there is no upload queue,
          no waiting for server capacity, and no bandwidth throttling.
        </li>
        <li>
          <strong>Works offline (partially):</strong> Many tools continue functioning even with
          degraded or interrupted network connections after the page loads.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">What You Can Do</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools covers the full range of everyday image preparation needs:
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-[#6b6760]">
        <li>
          <strong>Convert</strong> — Switch between JPG, PNG, WebP, AVIF, and HEIC/HEIF instantly.
          See{" "}
          <Link
            href="/image-converter"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Image Converter
          </Link>{" "}
          or specific routes like{" "}
          <Link
            href="/heic-to-jpg"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            HEIC to JPG
          </Link>
          .
        </li>
        <li>
          <strong>Compress</strong> — Reduce file size for WhatsApp, email, and strict government
          upload portals without visible quality loss. Try{" "}
          <Link
            href="/compress-image"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Compress Image
          </Link>
          .
        </li>
        <li>
          <strong>Resize</strong> — Set exact pixel dimensions for passport photos, social posts,
          or custom sizes. See{" "}
          <Link
            href="/resize-image"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Resize Image
          </Link>{" "}
          or{" "}
          <Link
            href="/resize-image-to-200kb"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Resize to 200KB
          </Link>
          .
        </li>
        <li>
          <strong>PDF</strong> — Convert images to PDF or extract PDF pages as images. See{" "}
          <Link
            href="/image-to-pdf"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Image to PDF
          </Link>{" "}
          and{" "}
          <Link
            href="/pdf-to-image"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            PDF to Image
          </Link>
          .
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Who Uses Image Tools</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Our tools are used daily by students, job applicants, photographers, social media managers,
        and professionals who need reliable image utilities without the friction of traditional
        software. Specific use cases include:
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-[#6b6760]">
        <li>Preparing photos for government form submissions (passport, Aadhaar, visa)</li>
        <li>Converting iPhone HEIC files when sharing with Android users or Windows desktops</li>
        <li>Compressing images to meet WhatsApp, email, or job portal upload limits</li>
        <li>Resizing content for Instagram, YouTube thumbnails, and Facebook posts</li>
        <li>Converting images to PDF for document submissions and archives</li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Meet the Founder</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools was built by{" "}
        <a
          href="https://www.linkedin.com/in/Vikash-Vishnoi"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Vikash Vishnoi
        </a>
        , a developer passionate about creating accessible, privacy-first technology. The goal was
        to build a suite of tools that are powerful and easy to use while respecting user privacy by
        processing all data on the client side — with no servers in the file-handling path.
      </p>

      <p className="mt-6 text-sm leading-7 text-[#6b6760]">
        Have questions or feedback?{" "}
        <Link
          href="/feedback"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Share your thoughts
        </Link>{" "}
        or read our{" "}
        <Link
          href="/privacy-policy"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}