import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("privacy-policy");

export const metadata: Metadata = {
  title: "Privacy Policy — Image Tools | How We Handle Your Data",
  description:
    "Image Tools processes files locally in your browser. We never upload, store, or share your images. Read our full privacy policy including analytics, cookies, and rights under Indian data protection law.",
  keywords: [
    "image tools privacy policy",
    "how image tools handles data",
    "no upload image tool",
    "browser processing privacy",
    "dpdp act privacy",
    "image converter data policy"
  ],
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy — Image Tools | How We Handle Your Data",
    description:
      "Image Tools processes files locally in your browser. We never upload, store, or share your images. Read our full privacy policy including analytics, cookies, and rights under Indian data protection law.",
    type: "website",
    locale: "en_IN",
    siteName: "Image Tools",
    url: "/privacy-policy",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Privacy Policy · Image Tools",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — Image Tools | How We Handle Your Data",
    description:
      "Image Tools processes files locally in your browser. We never upload, store, or share your images. Read our full privacy policy including analytics, cookies, and rights under Indian data protection law.",
    images: [OG_IMAGE],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#8b8175]">Last updated: April 6, 2026</p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">The Short Version</h2>
      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        Your files never leave your device. Image Tools processes images and PDF workflows locally
        in your browser. We do not upload or store your files. We collect anonymous usage analytics
        to improve reliability. We do not sell data, show ads, or require personal information.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        Core Principle: Your Files Stay on Your Device
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        All image processing — conversion, compression, resizing, and PDF operations — runs
        directly in your web browser using browser APIs. Your files are <strong>never uploaded</strong>{" "}
        to our servers at any point during a tool session. This is not a preference setting — it is
        a fundamental architectural decision. There is no file-handling server in the path between
        you and your output.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        When you close or leave a tool page, any in-memory data related to your files is discarded
        automatically by the browser. We have no technical capability to access or retain your
        images.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        What Data We Collect - and What We Do Not
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We do not require an account or personal details to use our tools.
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>
          <strong>We do not collect:</strong> your images, documents, name, email address, or precise
          personal identifiers.
        </li>
        <li>
          <strong>We do not store:</strong> any files you process through conversion, compression,
          resize, or PDF tools.
        </li>
        <li>
          <strong>We do collect:</strong> anonymous aggregated usage metrics such as page visits,
          session counts, and broad performance indicators.
        </li>
        <li>
          <strong>We do not sell data:</strong> we do not run ad-based tracking or data monetization
          pipelines.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Analytics</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We use <strong>Google Analytics</strong> to understand feature usage, detect performance
        regressions, and prioritize improvements. Analytics data includes page views, session
        patterns, and general geographic region (country or city level).
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We do not enable Google Ads, remarketing, or interest-based advertising features. We do not
        share analytics data for ad-targeting purposes.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        You can opt out of Google Analytics tracking at any time using the{" "}
        <a
          href="https://tools.google.com/dlpage/gaoptout"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Google Analytics Opt-out Browser Add-on
        </a>
        .
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Cookies and Local Storage</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We do not use cookies for advertising or user profiling. Google Analytics may set its own
        cookies for anonymous session measurement, governed by{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Google&apos;s Privacy Policy
        </a>
        .
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Some tools may use browser <code>localStorage</code> or <code>sessionStorage</code> to
        temporarily hold local preferences such as the last selected output format. This data stays
        on your device and can be cleared from browser site storage at any time.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Third-Party Services</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We use the following third-party services, each governed by its own privacy policy:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>
          <strong>Google Analytics</strong> — Anonymous usage metrics. Governed by{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Google&apos;s Privacy Policy
          </a>
          .
        </li>
        <li>
          <strong>Google Forms</strong> — Used for our optional feedback form. Any information you
          submit through the form is subject to Google&apos;s terms. Submission is never required to
          use any tool.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        Your Rights Under Indian Data Protection Law
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools is operated from India and follows the principles of the Digital Personal Data
        Protection Act, 2023 (DPDP Act), including purpose limitation, data minimization, and
        transparency. Because we do not collect personal file content, most user processing occurs
        entirely outside our server infrastructure.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        If you believe personal data was collected unintentionally or you have a privacy concern,
        contact us at contact@image-tools.tech and we aim to respond within 72 hours.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Children&apos;s Privacy</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools does not knowingly collect any personal information from children under 13. Our
        tools are general-purpose utilities with no registration or data submission required.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Policy Updates</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We may update this Privacy Policy to reflect product, legal, or regulatory changes. When we
        do, the Last updated date at the top of this page changes. Continued use of Image Tools
        after an update constitutes acceptance of the revised policy.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Contact</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        If you have questions or concerns about this Privacy Policy or how your data is handled,
        please reach out through our{" "}
        <Link
          href="/feedback"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          feedback form
        </Link>
        . You can also review our{" "}
        <Link
          href="/terms"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Terms of Use
        </Link>{" "}
        and{" "}
        <Link
          href="/disclaimer"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Disclaimer
        </Link>
        .
      </p>
    </div>
  );
}
