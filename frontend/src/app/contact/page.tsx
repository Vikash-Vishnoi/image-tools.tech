import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("contact");

export const metadata: Metadata = {
  title: "Contact Image Tools — Support, Feedback, and Partnerships",
  description:
    "Contact the Image Tools team for support, bug reports, feature requests, or partnerships. Email contact@image-tools.tech or use our feedback form. Based in India.",
  keywords: [
    "contact image tools",
    "image tools support",
    "report image tool bug",
    "feature request image tools",
    "image tools partnership"
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Image Tools — Support, Feedback, and Partnerships",
    description:
      "Contact the Image Tools team for support, bug reports, feature requests, or partnerships. Email contact@image-tools.tech or use our feedback form. Based in India.",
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
    title: "Contact Image Tools — Support, Feedback, and Partnerships",
    description:
      "Contact the Image Tools team for support, bug reports, feature requests, or partnerships. Email contact@image-tools.tech or use our feedback form. Based in India.",
    images: [OG_IMAGE],
  },
};

const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Image Tools",
  url: "https://image-tools.tech/contact",
  description: "Contact page for Image Tools - free browser-based image conversion utilities",
  mainEntity: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "contact@image-tools.tech",
    availableLanguage: ["English", "Hindi"],
    areaServed: "IN",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />

      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Contact Us</h1>
      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        We are a small team based in India building free, privacy-first image tools for everyday
        workflows. Whether you have a technical issue, a feature request, or a partnership inquiry,
        we are happy to help.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Choose the Right Channel</h2>

      <div className="mt-4 rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
        <h3 className="text-lg font-bold tracking-[-0.02em]">
          Bugs, conversion issues, and feature requests
        </h3>
        <p className="mt-2 text-sm leading-7 text-[#6b6760]">
          The fastest way to get help is through our feedback form. Reports there are tracked and
          reviewed directly by the development team.
        </p>
        <Link
          href="/feedback"
          className="mt-4 inline-flex items-center rounded-full border border-[#d9d2c5] bg-white px-4 py-2 text-sm font-semibold text-[#2a251f] transition hover:bg-[#f4efe6]"
        >
          Open Feedback Form
        </Link>
      </div>

      <div className="mt-6 rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
        <h3 className="text-lg font-bold tracking-[-0.02em]">General support and inquiries</h3>
        <p className="mt-2 text-sm leading-7 text-[#6b6760]">
          Email us at contact@image-tools.tech. We respond to most inquiries within 48 hours on
          working days.
        </p>
        <a
          href="mailto:contact@image-tools.tech"
          className="mt-4 inline-flex items-center rounded-full border border-[#d9d2c5] bg-white px-4 py-2 text-sm font-semibold text-[#2a251f] transition hover:bg-[#f4efe6]"
        >
          contact@image-tools.tech
        </a>
      </div>

      <div className="mt-6 rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
        <h3 className="text-lg font-bold tracking-[-0.02em]">
          Partnerships, media, and press
        </h3>
        <p className="mt-2 text-sm leading-7 text-[#6b6760]">
          For collaboration proposals, media opportunities, or press requests, email
          contact@image-tools.tech with Partnership or Press in the subject line.
        </p>
      </div>

      <div className="mt-6 rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
        <h3 className="text-lg font-bold tracking-[-0.02em]">Connect on LinkedIn</h3>
        <p className="mt-2 text-sm leading-7 text-[#6b6760]">
          Follow updates and connect with founder Vikash Vishnoi.
        </p>
        <a
          href="https://www.linkedin.com/in/Vikash-Vishnoi"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center rounded-full border border-[#d9d2c5] bg-white px-4 py-2 text-sm font-semibold text-[#2a251f] transition hover:bg-[#f4efe6]"
        >
          Vikash Vishnoi on LinkedIn
        </a>
      </div>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Common Questions</h2>

      <h3 className="mt-4 text-base font-bold tracking-[-0.01em]">
        Is Image Tools completely free?
      </h3>
      <p className="mt-2 text-sm leading-7 text-[#6b6760]">
        Yes. Every tool is free with no signup, no premium tier, and no watermarking.
      </p>

      <h3 className="mt-4 text-base font-bold tracking-[-0.01em]">Do you upload my files?</h3>
      <p className="mt-2 text-sm leading-7 text-[#6b6760]">
        No. Processing runs locally in your browser. Files do not pass through our servers. See our{" "}
        <Link
          href="/privacy-policy"
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Privacy Policy
        </Link>{" "}
        for details.
      </p>

      <h3 className="mt-4 text-base font-bold tracking-[-0.01em]">
        My portal rejected the file. What should I do?
      </h3>
      <p className="mt-2 text-sm leading-7 text-[#6b6760]">
        Share the portal name, error message, and your device/browser details through the feedback
        form. We use these reports to improve compatibility.
      </p>

      <h3 className="mt-4 text-base font-bold tracking-[-0.01em]">
        Can I use Image Tools for commercial work?
      </h3>
      <p className="mt-2 text-sm leading-7 text-[#6b6760]">
        Yes. Image Tools can be used for personal, educational, and business tasks. See the{" "}
        <Link
          href="/terms"
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Terms of Use
        </Link>{" "}
        for full legal terms.
      </p>

      <h3 className="mt-4 text-base font-bold tracking-[-0.01em]">Do you offer an API?</h3>
      <p className="mt-2 text-sm leading-7 text-[#6b6760]">
        Not currently. If you need API or integration access, email us with your use case.
      </p>

      <h3 className="mt-4 text-base font-bold tracking-[-0.01em]">How do I suggest a new tool?</h3>
      <p className="mt-2 text-sm leading-7 text-[#6b6760]">
        Use the feedback form and describe your recurring workflow. We prioritize requests that show
        repeated user demand.
      </p>

      <div className="mt-8 rounded-lg border border-[#d9d2c5] bg-[#fdfbf8] p-5">
        <h2 className="text-lg font-bold tracking-[-0.02em]">Based In</h2>
        <p className="mt-2 text-sm leading-7 text-[#6b6760]">
          Image Tools is operated from India and governed by the laws of India.
        </p>
        <p className="mt-2 text-sm leading-7 text-[#6b6760]">
          You may also review our{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Privacy Policy
          </Link>
          ,{" "}
          <Link
            href="/terms"
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Terms of Use
          </Link>
          , and{" "}
          <Link
            href="/disclaimer"
            className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
          >
            Disclaimer
          </Link>
          .
        </p>
        </div>
    </div>
  );
}
