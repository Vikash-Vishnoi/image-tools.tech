import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("contact");

export const metadata: Metadata = {
  title: "Contact Us — Image Tools Support and Inquiries",
  description:
    "Get in touch with the Image Tools team for support, partnership inquiries, or other questions. We are here to help you with our free image utilities.",
  keywords: [
    "contact image tools",
    "image tools support",
    "image converter help",
    "image tools partnership",
    "image tools inquiry",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us — Image Tools Support and Inquiries",
    description:
      "Get in touch with the Image Tools team for support, partnership inquiries, or other questions. We are here to help you with our free image utilities.",
    type: "website",
    locale: "en_IN",
    siteName: "Image Tools",
    url: "/contact",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Contact Image Tools",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us — Image Tools Support and Inquiries",
    description:
      "Get in touch with the Image Tools team for support, partnership inquiries, or other questions. We are here to help you with our free image utilities.",
    images: [OG_IMAGE],
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Contact Us</h1>
      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        We are here to help. Whether you have a question about our tools, a
        partnership proposal, or need support, you can reach us through the
        channels below. For technical issues or feature requests, please use our
        dedicated feedback form.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
          <h2 className="text-lg font-bold tracking-[-0.02em]">
            General Inquiries
          </h2>
          <p className="mt-2 text-sm leading-7 text-[#6b6760]">
            For general questions, media inquiries, or partnership proposals,
            please email us. We do our best to respond within 48 hours.
          </p>
          <a
            href="mailto:contact@img-tools.tech"
            className="mt-4 inline-flex items-center rounded-full border border-[#d9d2c5] bg-white px-4 py-2 text-sm font-semibold text-[#2a251f] transition hover:bg-[#f4efe6]"
          >
            contact@img-tools.tech
          </a>
        </div>

        <div className="rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
          <h2 className="text-lg font-bold tracking-[-0.02em]">
            LinkedIn
          </h2>
          <p className="mt-2 text-sm leading-7 text-[#6b6760]">
            Connect with us on LinkedIn for the latest news and updates.
          </p>
          <a
            href="https://www.linkedin.com/in/Vikash-Vishnoi"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center rounded-full border border-[#d9d2c5] bg-white px-4 py-2 text-sm font-semibold text-[#2a251f] transition hover:bg-[#f4efe6]"
          >
            Vikash-Vishnoi
          </a>
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
          <h2 className="text-lg font-bold tracking-[-0.02em]">
            Feedback & Bug Reports
          </h2>
          <p className="mt-2 text-sm leading-7 text-[#6b6760]">
            The best way to report a bug, suggest a feature, or provide feedback
            is through our official form. This ensures your submission is tracked
            and reviewed by our development team.
          </p>
          <Link
            href="/feedback"
            className="mt-4 inline-flex items-center rounded-full border border-[#d9d2c5] bg-white px-4 py-2 text-sm font-semibold text-[#2a251f] transition hover:bg-[#f4efe6]"
          >
            Open Feedback Form
          </Link>
        </div>

      <div className="mt-8 rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
        <h2 className="text-lg font-bold tracking-[-0.02em]">Our Commitment</h2>
        <p className="mt-2 text-sm leading-7 text-[#6b6760]">
          At Image Tools, we are committed to providing high-quality, free, and
          privacy-focused utilities. Your feedback and inquiries are important to
          us as we continue to improve and expand our offerings.
        </p>
      </div>
    </div>
  );
}
