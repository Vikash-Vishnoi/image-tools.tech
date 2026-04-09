import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("disclaimer");

export const metadata: Metadata = {
  title: "Disclaimer — Image Tools Output Responsibility & Limits",
  description:
    "Read the Image Tools disclaimer about output accuracy, platform acceptance, third-party services, and your responsibility to verify file requirements before submission.",
  keywords: [
    "image tools disclaimer",
    "output accuracy disclaimer",
    "no guarantee image converter",
    "file upload disclaimer",
    "browser tool limitations",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/disclaimer",
  },
  openGraph: {
    title: "Disclaimer — Image Tools Output Responsibility & Limits",
    description:
      "Read the Image Tools disclaimer about output accuracy, platform acceptance, third-party services, and your responsibility to verify file requirements before submission.",
    type: "website",
    locale: "en_IN",
    siteName: "Image Tools",
    url: "/disclaimer",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Disclaimer · Image Tools",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Disclaimer — Image Tools Output Responsibility & Limits",
    description:
      "Read the Image Tools disclaimer about output accuracy, platform acceptance, third-party services, and your responsibility to verify file requirements before submission.",
    images: [OG_IMAGE],
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Disclaimer</h1>
      <p className="mt-2 text-xs text-[#8b8175]">Last updated: April 6, 2026</p>

      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        Image Tools provides a suite of free, browser-based utilities to convert, compress, resize,
        and transform image files. These tools are offered for general informational and productivity
        purposes only and come with no warranty, express or implied.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        By using our tools, you acknowledge and agree that you are solely responsible for reviewing
        the output for quality, accuracy, and compliance with the requirements of any government
        portal, job application, social media platform, or other third-party service.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">No Guarantee of Acceptance</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        While our tools are designed to meet common specifications for popular platforms and
        government portals, we do not and cannot guarantee that output files will be accepted by any
        external system. Upload rules, compression limits, dimension requirements, and validation
        checks are subject to change at any time at the discretion of the third-party platform
        — without notice to us or to you.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Before submitting any file to a portal or application system, always verify the exact
        specifications required — including dimensions, file size, format, and DPI — as published
        by that platform at the time of submission.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        Content and Tool Accuracy
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        The tools, presets, and guidance published on this website are provided for convenience and
        general information. They reflect commonly used specifications at the time of writing, but
        we do not guarantee that any preset or suggested value is currently accurate for any
        specific portal or system. The information on this site does not constitute legal,
        regulatory, or professional compliance advice.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image processing results may vary depending on your browser version, device capabilities,
        source image quality, and network conditions. It is your responsibility to verify that any
        output file meets all necessary specifications before use.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Third-Party Services</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools may contain links to or integrations with third-party services, including but
        not limited to external feedback forms and analytics platforms. We are not responsible for
        the content, privacy practices, or policies of these external services. Use of any
        third-party service is at your own discretion and subject to that service&apos;s own terms
        and privacy policy.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Limitation of Liability</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools, its owners, and its affiliates shall not be liable for any direct, indirect,
        incidental, or consequential damages arising from the use or inability to use our services,
        including but not limited to file rejection by upload portals, data loss, output quality
        issues, or business interruption. You use our tools entirely at your own risk.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        This limitation of liability applies to the fullest extent permitted by applicable law,
        regardless of the legal theory under which such damages are claimed.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Governing Law and Jurisdiction</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        This disclaimer and any disputes arising from your use of Image Tools shall be governed by
        the laws of India, without regard to conflict of law provisions. By using this website, you
        agree to the exclusive jurisdiction of courts located in India for resolution of any disputes
        related to this disclaimer or the services provided.
      </p>

      <p className="mt-8 text-sm leading-7 text-[#6b6760]">
        If you have any questions about this disclaimer, please use our{" "}
        <Link
          href="/feedback"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          feedback form
        </Link>
        . You may also review our{" "}
        <Link
          href="/privacy-policy"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link
          href="/terms"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Terms of Use
        </Link>
        .
      </p>
    </div>
  );
}
