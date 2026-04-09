import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("feedback");

export const metadata: Metadata = {
  title: "Share Feedback — Help Us Improve Image Tools",
  description:
    "Share your feedback about Image Tools, report bugs, and suggest new converters or presets to help us improve speed, quality, and usability for everyone.",
  keywords: [
    "image tools feedback",
    "report image converter bug",
    "suggest image tool feature",
    "image tools support",
    "contact image tools",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/feedback",
  },
  openGraph: {
    title: "Share Feedback — Help Us Improve Image Tools",
    description:
      "Share your feedback about Image Tools, report bugs, and suggest new converters or presets to help us improve speed, quality, and usability for everyone.",
    type: "website",
    locale: "en_IN",
    siteName: "Image Tools",
    url: "/feedback",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Feedback · Image Tools",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Share Feedback — Help Us Improve Image Tools",
    description:
      "Share your feedback about Image Tools, report bugs, and suggest new converters or presets to help us improve speed, quality, and usability for everyone.",
    images: [OG_IMAGE],
  },
};

export default function FeedbackPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Feedback</h1>
      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        Your feedback helps us improve Image Tools for everyone. We actively review every submission
        to fix bugs, improve mobile behavior, enhance conversion reliability, and streamline
        practical upload workflows for forms and everyday tasks.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        How to Provide Helpful Feedback
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        To help us diagnose issues quickly, please include the following details in your report. The
        more specific you are, the faster we can implement a fix.
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>
          <strong>Tool Page:</strong> The URL of the tool you were using (e.g.,{" "}
          <code>/compress-image</code>).
        </li>
        <li>
          <strong>Device &amp; Browser:</strong> Your device model and browser (e.g., iPhone 14,
          Safari 17).
        </li>
        <li>
          <strong>Expected vs. Actual Result:</strong> What you expected to happen versus what
          occurred.
        </li>
        <li>
          <strong>File Details:</strong> Approximate file size, source format, and target format or
          size you were aiming for.
        </li>
        <li>
          <strong>Goal-Specific Details:</strong> Any size, format, or portal constraints you were
          targeting (e.g., &quot;under 200KB for a government form&quot;).
        </li>
        <li>
          <strong>Screenshots (Optional):</strong> A screenshot of the error or unexpected output
          helps us reproduce issues faster.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        Try This Before Submitting a Bug Report
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        If you are facing a file rejection on an upload portal, try this sequence first — it
        resolves most common issues before needing to report a bug:
      </p>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>
          Set the correct <strong>output format</strong> (e.g., JPG for most government portals).
        </li>
        <li>
          Set the required <strong>dimensions</strong> (e.g., 35×45mm for passport photos).
        </li>
        <li>
          Apply a <strong>file size target</strong> (e.g., under 50KB or under 200KB).
        </li>
        <li>
          Verify the output at <strong>full zoom</strong> before uploading to check for clarity on
          faces, text, and signatures.
        </li>
      </ol>

      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        Our primary tools for this workflow are{" "}
        <Link
          href="/image-converter"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Image Converter
        </Link>
        ,{" "}
        <Link
          href="/resize-image"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Resize Image
        </Link>
        , and{" "}
        <Link
          href="/compress-image"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Compress Image
        </Link>
        . For government form uploads specifically, try{" "}
        <Link
          href="/resize-image-to-200kb"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Resize to 200KB
        </Link>
        .
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">What We Act On</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We prioritize the following types of feedback:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>Tools that produce incorrect output dimensions, file sizes, or formats.</li>
        <li>Mobile-specific issues — crashes, UI problems, or unexpected behavior on Android or iPhone.</li>
        <li>Missing presets for common government portals, social media platforms, or document standards.</li>
        <li>Suggestions for new tool routes that would cover a common conversion gap.</li>
      </ul>

      <div className="mt-8 rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
        <h3 className="text-lg font-bold tracking-[-0.02em]">Ready to Share Your Feedback?</h3>
        <p className="mt-2 text-sm leading-7 text-[#6b6760]">
          Click the button below to open our feedback form. We appreciate you taking the time to
          help us build better tools for everyone.
        </p>
        <a
          href="https://forms.gle/TxrvRg69ZH1qeGMA9"
          className="mt-4 inline-flex items-center rounded-full border border-[#d9d2c5] bg-white px-4 py-2 text-sm font-semibold text-[#2a251f] transition hover:bg-[#f4efe6]"
          target="_blank"
          rel="noopener noreferrer"
          id="open-feedback-form"
        >
          Open Feedback Form ↗
        </a>
      </div>
    </div>
  );
}
