import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("privacy-policy");

export const metadata: Metadata = {
  title: "Privacy Policy — How Image Tools Protects Your Data",
  description:
    "Learn how Image Tools protects your data with browser-first processing, minimal analytics, no cookie tracking, and transparent privacy practices for free image utilities.",
  keywords: [
    "image tools privacy policy",
    "no upload image tool",
    "browser processing privacy",
    "data privacy image converter",
    "no data collection image tool",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy — How Image Tools Protects Your Data",
    description:
      "Learn how Image Tools protects your data with browser-first processing, minimal analytics, no cookie tracking, and transparent privacy practices for free image utilities.",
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
    title: "Privacy Policy — How Image Tools Protects Your Data",
    description:
      "Learn how Image Tools protects your data with browser-first processing, minimal analytics, no cookie tracking, and transparent privacy practices for free image utilities.",
    images: [OG_IMAGE],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#8b8175]">Last updated: April 6, 2026</p>

      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        At Image Tools, your privacy is fundamental to how we build and operate our services. We
        have designed this platform from the ground up to be privacy-first: we do not collect,
        store, or transmit your personal images. This policy explains exactly what data we handle
        and how.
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
        What Data We Collect (and What We Don't)
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We do not require you to create an account or provide any personal information to use our
        tools. Here is an exact breakdown:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>
          <strong>We do not collect:</strong> Your images, personal details, name, email address, or
          IP address.
        </li>
        <li>
          <strong>We do not store:</strong> Any files you process. Nothing is retained on our
          infrastructure after a session ends.
        </li>
        <li>
          <strong>We do collect:</strong> Anonymous, aggregated usage data — such as which tool
          pages were visited, approximate session count, and general performance metrics (page load
          speed, error rates). This data cannot identify you individually.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Analytics</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We use <strong>Google Analytics</strong> to gather the anonymous usage data mentioned above.
        This helps us understand which tools are most useful, identify bugs, and improve
        performance. Google Analytics collects anonymized data such as page views, session duration,
        and general geographic region. We do not enable Google Ads or remarketing features through
        this integration.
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
        We do <strong>not</strong> use cookies for tracking, advertising, or user profiling
        purposes. Google Analytics may set its own cookies for session identification — these are
        governed by{" "}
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
        temporarily hold user preferences (such as last-selected output format). This data is
        stored only on your device and is never transmitted to us.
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

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Children&apos;s Privacy</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools does not knowingly collect any personal information from children under 13. Our
        tools are general-purpose utilities with no registration or data submission required.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Policy Updates</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We may update this Privacy Policy from time to time to reflect changes in our practices or
        for legal and regulatory reasons. When we do, the &quot;Last updated&quot; date at the top
        of this page will change. Continued use of Image Tools after any update constitutes your
        acceptance of the revised policy.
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
