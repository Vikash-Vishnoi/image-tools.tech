import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("about");

export const metadata: Metadata = {
  title: "About Image Tools — Free Browser-Based Image Converter | Built in India",
  description:
    "Image Tools is a free, private, browser-based image utility suite built by Vikash Vishnoi. Convert, compress, resize, and transform images with 60+ tools and zero uploads.",
  keywords: [
    "about image tools",
    "free browser based image converter",
    "image tools india",
    "browser image converter",
    "privacy first image tools",
    "60 plus image tools",
    "no upload image converter"
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Image Tools — Free Browser-Based Image Converter | Built in India",
    description:
      "Image Tools is a free, private, browser-based image utility suite built by Vikash Vishnoi. Convert, compress, resize, and transform images with 60+ tools and zero uploads.",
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
    title: "About Image Tools — Free Browser-Based Image Converter | Built in India",
    description:
      "Image Tools is a free, private, browser-based image utility suite built by Vikash Vishnoi. Convert, compress, resize, and transform images with 60+ tools and zero uploads.",
    images: [OG_IMAGE],
  },
};

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Image Tools",
  description:
    "Image Tools is a free collection of browser-based utilities for converting, compressing, resizing, and transforming images with zero uploads.",
  url: "https://image-tools.tech/about",
  inLanguage: "en-IN",
  isPartOf: {
    "@type": "WebSite",
    name: "Image Tools",
    url: "https://image-tools.tech",
  },
  mainEntity: {
    "@type": "Organization",
    name: "Image Tools",
    url: "https://image-tools.tech",
    logo: {
      "@type": "ImageObject",
      url: "https://image-tools.tech/icon-192x192.png",
      width: 192,
      height: 192,
    },
    founder: {
      "@type": "Person",
      name: "Vikash Vishnoi",
      url: "https://www.linkedin.com/in/Vikash-Vishnoi",
    },
    foundingLocation: "India",
    areaServed: "IN",
    sameAs: ["https://www.linkedin.com/in/Vikash-Vishnoi"],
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

      <p className="mt-4 text-sm font-medium leading-7 text-[#6b6760]">
        Free. Private. Browser-only. Built for real people solving real problems.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">What Is Image Tools?</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools is a free collection of 60+ browser-based utilities for converting, compressing,
        resizing, and transforming images for everyday tasks. Every tool runs directly inside your
        browser so your files never leave your device, never touch a server, and are never stored.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Whether you are compressing a photo for a government portal, converting an iPhone HEIC file
        for WhatsApp, resizing a passport photo for an Aadhaar workflow, or combining screenshots
        into a single PDF, Image Tools helps you do it quickly on desktop or mobile without sign-up
        friction.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">What You Can Do</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools covers the full range of practical image preparation workflows:
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-[#6b6760]">
        <li>
          <strong>Convert:</strong> Switch between JPG, PNG, WebP, AVIF, and HEIC/HEIF formats.
          Start with{" "}
          <Link
            href="/image-converter"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Image Converter
          </Link>{" "}
          or targeted routes like{" "}
          <Link
            href="/heic-to-jpg"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            HEIC to JPG
          </Link>
          ,{" "}
          <Link
            href="/png-to-webp"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            PNG to WebP
          </Link>
          , and{" "}
          <Link
            href="/webp-to-jpg"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            WebP to JPG
          </Link>
          .
        </li>
        <li>
          <strong>Compress:</strong> Reduce file size for WhatsApp, email, and strict upload caps
          without obvious quality loss using{" "}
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
          <strong>Resize:</strong> Set exact dimensions for passport photos, portal forms, and
          social posts with{" "}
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
          <strong>PDF:</strong> Generate submission-ready PDFs from images with{" "}
          <Link
            href="/image-to-pdf"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Image to PDF
          </Link>{" "}
          or extract pages with{" "}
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

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Why We Built It Privacy-First</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Most free image tools ask you to upload files to remote servers. That can include photos,
        identity documents, and sensitive personal images. We built Image Tools differently from day
        one by processing everything in your browser.
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-[#6b6760]">
        <li>
          <strong>Zero file uploads:</strong> Files are processed locally and never transmitted to
          any server.
        </li>
        <li>
          <strong>No accounts or sign-ins:</strong> Open a tool, use it, and leave.
        </li>
        <li>
          <strong>Instant processing:</strong> No upload queues, no server wait times, no throttled
          file pipelines.
        </li>
        <li>
          <strong>Works on any device:</strong> Tools are tuned for Android, iPhone, Windows, and
          macOS.
        </li>
        <li>
          <strong>No ads, no upsells:</strong> No premium gates, watermarks, or hidden file limits.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Who Uses Image Tools</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools is used daily across India and worldwide for practical, time-sensitive tasks:
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-[#6b6760]">
        <li>
          <strong>Students and job applicants</strong> preparing files for forms, exams, and
          submission portals with strict image constraints.
        </li>
        <li>
          <strong>iPhone users</strong> converting HEIC photos before sharing with Android users,
          Windows systems, or WhatsApp.
        </li>
        <li>
          <strong>Freelancers and designers</strong> standardizing formats for client deliveries and
          social assets.
        </li>
        <li>
          <strong>Small business teams</strong> preparing product images and document files for KYC,
          GST, and onboarding workflows.
        </li>
        <li>
          <strong>Photographers</strong> batch-converting and compressing files without heavy desktop
          software.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Built in India, Built for India</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Many tools are shaped by real Indian digital workflows: 200KB upload limits, passport photo
        size constraints, HEIC compatibility gaps across mixed devices, and JPG-only requirements on
        many application platforms. We built these flows because we encounter the same friction.
      </p>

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
        , a developer focused on accessible, privacy-respecting utilities for everyday digital
        problems. The platform started with common image conversion needs and grew into 60+ tools
        for conversion, compression, resizing, and PDF workflows.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Vikash is based in India and actively improves the platform through user feedback.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Our Commitment</h2>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-[#6b6760]">
        <li>Keep every tool free with no paywalls or file limits.</li>
        <li>Process files client-side with no server uploads.</li>
        <li>Support Android and iPhone users equally.</li>
        <li>Prioritize features based on real workflow needs.</li>
        <li>Maintain transparent privacy practices and no data monetization model.</li>
      </ul>

      <p className="mt-6 text-sm leading-7 text-[#6b6760]">
        Explore all 60+ tools from the{" "}
        <Link
          href="/"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          home page
        </Link>
        , or start with{" "}
        <Link
          href="/heic-to-jpg"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          HEIC to JPG
        </Link>
        ,{" "}
        <Link
          href="/compress-image"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Compress Image
        </Link>
        ,{" "}
        <Link
          href="/image-to-pdf"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Image to PDF
        </Link>
        , and{" "}
        <Link
          href="/resize-image"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Resize Image
        </Link>
        .
      </p>

      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        Have a question or suggestion? Use our{" "}
        <Link
          href="/feedback"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          feedback form
        </Link>{" "}
        or email contact@image-tools.tech.
      </p>
    </div>
  );
}