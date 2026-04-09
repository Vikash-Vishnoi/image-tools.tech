import type { Metadata } from "next";
import Link from "next/link";
import { getOgSvgPath } from "@/lib/seo";

const OG_IMAGE = getOgSvgPath("terms");

export const metadata: Metadata = {
  title: "Terms of Use — Image Tools | Usage Rules and Legal Terms",
  description:
    "Read the Image Tools terms of use covering acceptable use, output verification, intellectual property, liability limits, and governing law for our free browser-based image conversion tools.",
  keywords: [
    "image tools terms of use",
    "image tools legal terms",
    "terms and conditions image converter",
    "acceptable use policy image tool",
    "image conversion usage rules",
    "browser image utility terms"
  ],
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Use — Image Tools | Usage Rules and Legal Terms",
    description:
      "Read the Image Tools terms of use covering acceptable use, output verification, intellectual property, liability limits, and governing law for our free browser-based image conversion tools.",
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
    title: "Terms of Use — Image Tools | Usage Rules and Legal Terms",
    description:
      "Read the Image Tools terms of use covering acceptable use, output verification, intellectual property, liability limits, and governing law for our free browser-based image conversion tools.",
    images: [OG_IMAGE],
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-10 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Terms of Use</h1>
      <p className="mt-2 text-xs text-[#8b8175]">Last updated: April 6, 2026</p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">Quick Summary</h2>
      <p className="mt-4 text-sm leading-7 text-[#6b6760]">
        Use Image Tools freely for personal, educational, and business workflows. Do not use the
        platform for illegal or fraudulent activity. Always verify that output files match the
        destination portal requirements. Your files remain your property.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">1. Acceptance of Terms</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        By accessing and using Image Tools and its associated utilities, you agree to these Terms
        of Use. If you do not agree with any part of these terms, please do not use our services.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">2. Acceptable Use</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        You are granted a non-exclusive, non-transferable, revocable license to access and use Image
        Tools strictly for lawful personal, educational, and business purposes. You agree not to use
        the service for:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6b6760]">
        <li>Processing copyrighted material without proper authorization.</li>
        <li>Creating fraudulent documents or deceptive identity content.</li>
        <li>
          Attempting to reverse-engineer, scrape, or automate requests against our services in a
          manner that degrades performance for other users.
        </li>
        <li>Any activity that violates applicable law in your jurisdiction.</li>
        <li>Transmitting malicious code or files through our platform.</li>
      </ul>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        3. User Responsibility and Output Verification
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        You are solely responsible for the content you process through our tools. Furthermore, you
        are responsible for verifying that any output files meet the specific dimension, quality,
        file size, and format requirements for your intended use case — including submissions to
        government portals, employer systems, social media platforms, or any other destination.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools provides presets and guidance for convenience only. Requirements can change
        without notice. Always verify current rules directly with the destination system.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We strongly recommend reviewing output files at 100% zoom before final submission,
        especially when faces, signatures, or text readability matter.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">4. Service Availability</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools is provided on a best-effort basis. We do not guarantee uninterrupted access,
        uptime, or availability for any specific feature. We may modify, add, or remove tools and
        capabilities at any time to improve quality and reliability.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Browser support and performance vary by device, browser version, available memory, and file
        complexity. Large files or batch operations may behave differently across systems.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">5. Disclaimer of Warranty</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Image Tools is provided on an &quot;as-is&quot; and &quot;as-available&quot; basis without
        warranties of any kind, express or implied, including merchantability, fitness for a
        particular purpose, or non-infringement. We do not warrant acceptance of outputs by any
        third-party portal.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">6. Intellectual Property</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        All website content, code, design elements, text, and branding are owned by Image Tools and
        protected under applicable Indian and international intellectual property laws. You may not
        copy, adapt, scrape, republish, or reuse site material without written permission.
      </p>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        The files you process remain your property. Image Tools does not claim ownership over files
        converted, compressed, or resized through our services.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">7. Limitation of Liability</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        To the maximum extent permitted by law, Image Tools and its owner are not liable for direct,
        indirect, incidental, special, or consequential damages arising from use or inability to use
        the service, including file rejection, output quality issues, data loss, or business
        interruption.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">8. Age Requirement</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        By using Image Tools, you confirm you are at least 13 years old. If you are under 18, you
        should use these tools with parent or guardian oversight.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">9. Privacy</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        Your use of Image Tools is governed by our{" "}
        <Link
          href="/privacy-policy"
          prefetch={false}
          className="font-semibold text-[#2a251f] underline-offset-2 hover:underline"
        >
          Privacy Policy
        </Link>
        . In summary, your files are processed locally and not uploaded to our servers.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">10. Changes to These Terms</h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        We reserve the right to modify these Terms at any time. Changes take effect when posted with
        an updated Last updated date. Continued use after an update constitutes acceptance of revised
        terms.
      </p>

      <h2 className="mt-8 text-xl font-bold tracking-[-0.02em]">
        11. Governing Law and Jurisdiction
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#6b6760]">
        These Terms are governed by the laws of India, including the Information Technology Act,
        2000 and the Digital Personal Data Protection Act, 2023 where applicable. Any disputes are
        subject to the exclusive jurisdiction of courts located in India.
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
