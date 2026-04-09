import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("terms");

export const metadata: Metadata = {
  title: "Terms of Use — Image Tools Free Online Utilities",
  description:
    "Read the terms for using Image Tools, including acceptable use, output responsibility, service limitations, intellectual property, and governing law for our free browser-based image utilities.",
  keywords: [
    "image tools terms of use",
    "terms and conditions image converter",
    "acceptable use policy image tool",
    "free image tool terms",
    "browser image utility terms",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Use — Image Tools Free Online Utilities",
    description:
      "Read the terms for using Image Tools, including acceptable use, output responsibility, service limitations, intellectual property, and governing law for our free browser-based image utilities.",
    type: "website",
    locale: "en_IN",
    siteName: "Image Tools",
    url: "/terms",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Terms of Use · Image Tools",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use — Image Tools Free Online Utilities",
    description:
      "Read the terms for using Image Tools, including acceptable use, output responsibility, service limitations, intellectual property, and governing law for our free browser-based image utilities.",
    images: [OG_IMAGE],
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Terms of Use</h1>
      <p className="mt-2 text-xs text-[#8b8175]">Last updated: April 6, 2026</p>

      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        Welcome to Image Tools. By accessing and using our website and its associated tools, you
        agree to comply with and be bound by the following terms and conditions. If you do not agree
        with any part of these terms, please do not use our services.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">1. Acceptable Use</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        You are granted a non-exclusive, non-transferable, revocable license to access and use Image
        Tools strictly for lawful personal, educational, and business purposes. You agree not to use
        the service for any fraudulent, abusive, or unlawful activities, including but not limited
        to:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>Processing copyrighted material without appropriate authorization.</li>
        <li>
          Attempting to reverse-engineer, scrape, or automate requests against our services in a
          manner that degrades performance for other users.
        </li>
        <li>Using our tools in connection with fraudulent document creation or submission.</li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        2. User Responsibility and Output Verification
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        You are solely responsible for the content you process through our tools. Furthermore, you
        are responsible for verifying that any output files meet the specific dimension, quality,
        file size, and format requirements for your intended use case — including submissions to
        government portals, employer systems, social media platforms, or any other destination.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools provides tools and presets as a general convenience. Portal requirements change
        frequently and without notice. Always verify current requirements directly with the
        destination system before submitting any file.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        3. Service Limitations and Disclaimer of Warranty
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools is provided on an &quot;as-is&quot; and &quot;as-available&quot; basis without
        warranties of any kind, either express or implied. We do not warrant that the service will
        be uninterrupted, error-free, or completely compatible with all browsers and devices. We may
        update, modify, or discontinue tools and features at any time without notice to improve
        reliability and quality.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Browser support and processing performance may vary depending on your device, browser
        version, available memory, and network conditions. Large files or batch operations may
        perform differently across devices.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">4. Intellectual Property</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        All content, code, and design on this website — including but not limited to HTML, CSS,
        JavaScript, visual design elements, text, and tooling logic — are the property of Image
        Tools and are protected by applicable copyright and intellectual property laws. You may not
        duplicate, copy, adapt, or reuse any portion of this website without express written
        permission.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        The files you process through our tools remain your property. We make no claim over any
        images or documents you convert, compress, resize, or otherwise process using our services.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">5. Limitation of Liability</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        To the maximum extent permitted by applicable law, Image Tools and its owner shall not be
        liable for any direct, indirect, incidental, special, or consequential damages arising from
        your use of or inability to use the service. This includes but is not limited to file
        rejection, unexpected output quality, data loss, business interruption, or reliance on
        information provided by our tools.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">6. Privacy Policy</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Your use of Image Tools is also governed by our{" "}
        <Link
          href="/privacy-policy"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Privacy Policy
        </Link>
        , which is incorporated into these Terms by reference. By using Image Tools, you agree to
        the data practices described in that policy.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">7. Changes to These Terms</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We reserve the right to modify these Terms of Use at any time. Changes will be reflected by
        updating the &quot;Last updated&quot; date at the top of this page. Continued use of Image
        Tools after any modification constitutes your acceptance of the revised terms. We encourage
        you to review this page periodically.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">8. Governing Law</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        These Terms of Use are governed by and construed in accordance with the laws of India. Any
        disputes arising under or in connection with these terms shall be subject to the exclusive
        jurisdiction of the courts located in India.
      </p>

      <p className="mt-8 text-sm leading-7 text-[#6b6760]">
        If you have any questions about these terms, please use our{" "}
        <Link
          href="/feedback"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          feedback form
        </Link>
        . You may also review our{" "}
        <Link
          href="/disclaimer"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Disclaimer
        </Link>{" "}
        and{" "}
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
