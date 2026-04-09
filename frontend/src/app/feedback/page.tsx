import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("feedback");

export const metadata: Metadata = {
  title: "Feedback & Support — Image Tools | Report a Bug or Suggest a Feature",
  description:
    "Share feedback, report bugs, or suggest new tools for Image Tools. We review every submission and use your input to improve conversion quality, mobile behavior, and portal compatibility.",
  keywords: [
    "feedback image tools",
    "image tools support",
    "report image converter bug",
    "suggest image tool feature",
    "image tools troubleshooting"
  ],
  alternates: {
    canonical: "/feedback",
  },
  openGraph: {
    title: "Feedback & Support — Image Tools | Report a Bug or Suggest a Feature",
    description:
      "Share feedback, report bugs, or suggest new tools for Image Tools. We review every submission and use your input to improve conversion quality, mobile behavior, and portal compatibility.",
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
    title: "Feedback & Support — Image Tools | Report a Bug or Suggest a Feature",
    description:
      "Share feedback, report bugs, or suggest new tools for Image Tools. We review every submission and use your input to improve conversion quality, mobile behavior, and portal compatibility.",
    images: [OG_IMAGE],
  },
};

export default function FeedbackPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Feedback &amp; Support</h1>
      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        Your feedback directly shapes how Image Tools improves. Every submission is personally
        reviewed. If something is not working the way you need it to, tell us.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        Common Issues - Try These First
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Before submitting a bug report, these steps resolve most conversion and upload issues:
      </p>

      <h3 className="mt-4 text-base font-bold tracking-[-0.01em]">
        File rejected by a government portal?
      </h3>
      <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>Set output format to JPG because many portals accept JPG only.</li>
        <li>Set exact dimensions from the portal help page.</li>
        <li>
          Use{" "}
          <Link
            href="/resize-image-to-200kb"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Resize to 200KB
          </Link>{" "}
          or{" "}
          <Link
            href="/compress-image"
            prefetch={false}
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Compress Image
          </Link>{" "}
          to meet the size cap.
        </li>
        <li>
          Open the final output at 100% zoom and confirm text, face, and signature clarity before
          upload.
        </li>
      </ol>

      <h3 className="mt-4 text-base font-bold tracking-[-0.01em]">
        HEIC photo not opening on Windows or Android?
      </h3>
      <p className="mt-2 text-sm leading-7 text-[#6b6760]">
        Use{" "}
        <Link
          href="/heic-to-jpg"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          HEIC to JPG
        </Link>{" "}
        to convert iPhone photos to a universally compatible format.
      </p>

      <h3 className="mt-4 text-base font-bold tracking-[-0.01em]">
        Compressed image looks blurry?
      </h3>
      <p className="mt-2 text-sm leading-7 text-[#6b6760]">
        Reduce compression in smaller steps. Start around 80% quality and lower gradually only if
        the file is still too large.
      </p>

      <h3 className="mt-4 text-base font-bold tracking-[-0.01em]">PDF too large to upload?</h3>
      <p className="mt-2 text-sm leading-7 text-[#6b6760]">
        Compress source images first, then rebuild your PDF. A practical flow is Image Converter
        to Resize Image to Compress Image to Image to PDF.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        How to Submit Useful Feedback
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        The more detail you include, the faster we can reproduce and fix an issue.
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>
          <strong>Tool page:</strong> Share the exact URL you used, such as /compress-image.
        </li>
        <li>
          <strong>Device and browser:</strong> Example: Samsung Galaxy S23 with Chrome 123, or
          iPhone 15 with Safari 17.
        </li>
        <li>
          <strong>Expected vs actual:</strong> Share exact steps and what went wrong.
        </li>
        <li>
          <strong>File details:</strong> Approximate size, source format, and output target.
        </li>
        <li>
          <strong>Portal or use case:</strong> Mention destination portal or app if relevant.
        </li>
        <li>
          <strong>Screenshot:</strong> A screenshot of the error or output problem helps us diagnose
          quickly.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">What We Prioritize</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We review all feedback and prioritize:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>Incorrect output dimensions, file sizes, or formats.</li>
        <li>Mobile issues on Android and iPhone.</li>
        <li>Missing presets for government and job portals.</li>
        <li>New conversion routes with repeated user demand.</li>
        <li>Performance issues on slower phones or unstable networks.</li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Suggest a New Tool</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        If there is a recurring conversion task you cannot find on Image Tools, share it. Many
        additions come directly from repeated feedback patterns.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        Recent Improvements Based on Feedback
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We actively ship improvements from user reports. If you submitted feedback and noticed an
        update, your report likely helped drive that fix.
      </p>

      <div className="mt-8 rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
        <h3 className="text-lg font-bold tracking-[-0.02em]">Open Feedback Form</h3>
        <p className="mt-2 text-sm leading-7 text-[#6b6760]">
          We aim to respond to bug reports and support questions within 48 hours on working days.
          For partnership or general inquiries, email contact@image-tools.tech.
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
