import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog";

const OG_IMAGE = "/og/blog/index.png";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://image-tools.tech";
const NORMALIZED_SITE_URL = SITE_URL.replace(/\/$/, "");
const TWITTER_CREATOR = process.env.NEXT_PUBLIC_TWITTER_CREATOR ?? "@imagetoolstech";
const BLOG_TITLE = "Image Conversion Guides — Compress, HEIC, PDF & Resize India | Image Tools Blog";
const BLOG_DESCRIPTION =
  "Free step-by-step guides for compressing images under 200KB, converting HEIC to JPG, resizing passport photos, and preparing files for Indian government portals. Works on Android and iPhone.";
const BLOG_UPDATED_AT = "2026-03-29";

const POPULAR_TOOLS = [
  { label: "HEIC to JPG", href: "/heic-to-jpg" },
  { label: "Compress Image", href: "/compress-image" },
  { label: "Resize Image", href: "/resize-image" },
  { label: "Image to PDF", href: "/image-to-pdf" },
] as const;

const BLOG_FAQ_ITEMS = [
  {
    question: "Which guide should I start with for passport photo uploads in India?",
    answer:
      "Start with Resize and passport-focused guides first, then follow the linked tool workflow for exact dimensions and final file-size checks.",
  },
  {
    question: "How do I compress an image under 200KB for Indian government portals?",
    answer:
      "Open the under-200KB guide, resize to required dimensions first, then reduce size in controlled steps and verify clarity before final upload.",
  },
  {
    question: "Which article helps with SSC, banking, and exam form photo requirements?",
    answer:
      "Use the exam form photo and signature size guide for India. It covers practical checks for common portal constraints and retries.",
  },
  {
    question: "Can I follow these workflows on Android and iPhone without an app?",
    answer:
      "Yes. Every guide is written for browser-based use on Android and iPhone, including HEIC conversion, compression, resize, and PDF workflows.",
  },
  {
    question: "What should I verify before uploading any final image or PDF file?",
    answer:
      "Confirm format, dimensions, and final size after export, then preview at 100% zoom to verify facial detail, text readability, and signature clarity.",
  },
  {
    question: "Is there a guide for converting iPhone HEIC photos to JPG for WhatsApp and portals?",
    answer:
      "Yes. The HEIC cluster includes practical conversion guides for iPhone-origin files and follow-up steps if portal compatibility issues remain.",
  },
  {
    question: "Do blog guides link directly to tools so I can apply steps immediately?",
    answer:
      "Yes. Each post includes direct tool links so you can move from instructions to execution without searching for the correct route.",
  },
];

const BLOG_BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${NORMALIZED_SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: `${NORMALIZED_SITE_URL}/blog`,
    },
  ],
};

const BLOG_COLLECTION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Image Tools Blog",
  description: BLOG_DESCRIPTION,
  url: `${NORMALIZED_SITE_URL}/blog`,
  inLanguage: "en-IN",
  dateModified: BLOG_UPDATED_AT,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: BLOG_POSTS.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${NORMALIZED_SITE_URL}/blog/${post.slug}`,
      name: post.title,
    })),
  },
};

const BLOG_FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: BLOG_FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const BLOG_CLUSTER_ORDER = [
  "Compress Image Hub",
  "HEIC to JPG Hub",
  "Resize Image and Passport Hub",
  "Image to PDF Hub",
  "JPG and PNG Hub",
] as const;

function getClusterLabel(cluster: string): string {
  return cluster.replace(/\s+Hub$/i, "");
}

function getClusterAnchorId(cluster: string): string {
  return `cluster-${cluster
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

function formatReadableDate(dateValue: string): string {
  const parsed = new Date(`${dateValue}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return dateValue;
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    type: "website",
    locale: "en_IN",
    siteName: "Image Tools",
    url: "/blog",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Image Tools Blog",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    creator: TWITTER_CREATOR,
    images: [OG_IMAGE],
  },
};

export default function BlogIndexPage() {
  const clusterSet = new Set(BLOG_POSTS.map((post) => post.cluster));
  const orderedClusters = [
    ...BLOG_CLUSTER_ORDER.filter((cluster) => clusterSet.has(cluster)),
    ...[...clusterSet].filter(
      (cluster) => !BLOG_CLUSTER_ORDER.includes(cluster as (typeof BLOG_CLUSTER_ORDER)[number]),
    ),
  ];

  const postsByCluster = orderedClusters
    .map((cluster) => ({
      cluster,
      posts: BLOG_POSTS.filter((post) => post.cluster === cluster),
    }))
    .filter((group) => group.posts.length > 0);

  return (
    <div className="mx-auto w-full max-w-[1360px] px-4 pb-14 pt-10 sm:px-6 lg:px-8">
      <script
        id="schema-blog-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BLOG_BREADCRUMB_JSON_LD) }}
      />
      <script
        id="schema-blog-collection"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BLOG_COLLECTION_JSON_LD) }}
      />
      <script
        id="schema-blog-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BLOG_FAQ_JSON_LD) }}
      />

      <section className="rounded-3xl border border-[#d4cfc4] bg-[#fffdf9] p-6 sm:p-8">
        <nav
          aria-label="breadcrumb"
          className="mb-4 rounded-2xl border border-[#d4cfc4] bg-white px-4 py-2.5 text-xs text-[#6b6760]"
        >
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" prefetch className="hover:text-[#1c1a14] hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-[#1c1a14]">Blog</li>
          </ol>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#6b6760]">
          Content Hub
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
          Image Conversion Guides - Compress, Resize, Convert and PDF Tutorials for India
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#6b6760] sm:text-base">
          Find practical guides for real upload and conversion tasks across HEIC, compress,
          resize, JPG, PNG, and PDF workflows. Each post is written to help you finish with fewer
          retries on portals, forms, and day-to-day sharing workflows.
        </p>

        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#6b6760]">
          Updated <time dateTime={BLOG_UPDATED_AT}>29 March 2026</time>
        </p>

        <div className="mt-6 rounded-2xl border border-[#d4cfc4] bg-white p-5">
          <h2 className="text-lg font-extrabold tracking-[-0.02em] text-[#1c1a14]">Start here</h2>
          <p className="mt-2 text-sm leading-7 text-[#6b6760] sm:text-base">
            Start with the guide that matches your exact problem. Each article walks you through a
            specific upload or conversion task - from compressing images for government portals
            under 200KB, to converting iPhone HEIC photos for WhatsApp, to resizing passport photos
            for Aadhaar, SSC, and banking applications. Every guide links directly to the free tool
            that solves the problem.
          </p>

          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6b6760]">
              Popular tools
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {POPULAR_TOOLS.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  prefetch={false}
                  className="inline-flex rounded-full border border-[#d4cfc4] bg-[#fffdf9] px-3 py-1.5 text-[11px] font-semibold text-[#6b6760] transition hover:border-[#e8672a] hover:text-[#1c1a14]"
                >
                  {tool.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">Category filter</h2>
        <p className="mt-3 text-sm leading-7 text-[#6b6760] sm:text-base">
          Jump directly to the topic cluster that matches your task.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="#cluster-all"
            className="inline-flex rounded-full border border-[#d4cfc4] bg-[#fffdf9] px-3 py-1.5 text-[11px] font-semibold text-[#6b6760] transition hover:border-[#e8672a] hover:text-[#1c1a14]"
          >
            All
          </a>
          {postsByCluster.map((group) => (
            <a
              key={group.cluster}
              href={`#${getClusterAnchorId(group.cluster)}`}
              className="inline-flex rounded-full border border-[#d4cfc4] bg-[#fffdf9] px-3 py-1.5 text-[11px] font-semibold text-[#6b6760] transition hover:border-[#e8672a] hover:text-[#1c1a14]"
            >
              {getClusterLabel(group.cluster)}
            </a>
          ))}
        </div>
      </section>

      <section
        id="cluster-all"
        className="mt-8 rounded-3xl border border-[#d4cfc4] bg-white p-5 shadow-[0_10px_26px_rgba(28,26,20,0.06)] sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold tracking-[-0.02em] text-[#1c1a14]">All blog posts</h2>
          <span className="rounded-full border border-[#d4cfc4] bg-[#f7f3ec] px-3 py-1 text-xs font-semibold text-[#6b6760]">
            {BLOG_POSTS.length} posts
          </span>
        </div>

        <div className="mt-5 space-y-6">
          {postsByCluster.map((group) => (
            <div
              key={group.cluster}
              id={getClusterAnchorId(group.cluster)}
              className="rounded-2xl border border-[#d4cfc4] bg-[#fffdf9] p-4 sm:p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.08em] text-[#6b6760]">
                  {getClusterLabel(group.cluster)}
                </h3>
                <span className="rounded-full border border-[#d4cfc4] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#6b6760]">
                  {group.posts.length} posts
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {group.posts.map((post) => {
                  const authorProfilePath = post.author.profilePath ?? "/about";
                  const formattedUpdatedAt = formatReadableDate(post.updatedAt);

                  return (
                    <article
                      key={post.slug}
                      className="group rounded-2xl border border-[#d4cfc4] bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#e8672a] hover:shadow-[0_8px_24px_rgba(28,26,20,0.08)]"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[#b8ddc9] bg-[#e8f5ee] px-2.5 py-1 text-[11px] font-semibold text-[var(--forest-ink)]">
                          {post.readMinutes} min read
                        </span>
                        <span className="rounded-full border border-[#edcfbe] bg-[#fff3ed] px-2.5 py-1 text-[11px] font-semibold text-[#a34a24]">
                          {getClusterLabel(post.cluster)}
                        </span>
                      </div>

                      <h4 className="mt-3 text-base font-bold leading-6 text-[#1c1a14] transition group-hover:text-[#c75322]">
                        <Link href={`/blog/${post.slug}`} prefetch>
                          {post.title}
                        </Link>
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-[#6b6760]">{post.description}</p>

                      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6760]">
                        By{" "}
                        <Link
                          href={authorProfilePath}
                          prefetch={false}
                          className="text-[#1c1a14] underline-offset-2 hover:underline"
                        >
                          {post.author.name}
                        </Link>{" "}
                        · Updated <time dateTime={post.updatedAt}>{formattedUpdatedAt}</time>
                      </p>

                      <div className="mt-3 border-t border-[#e8e1d6] pt-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6b6760]">
                          Primary target
                        </p>
                        <div className="mt-1 flex items-center justify-between gap-3">
                          <p className="text-xs font-semibold text-[#1c1a14]">{post.targetKeywords[0]}</p>
                          <Link
                            href={`/blog/${post.slug}`}
                            prefetch
                            className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#a34a24] hover:underline"
                          >
                            Read guide
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-[#d4cfc4] bg-white p-6 sm:p-7">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#1c1a14]">Blog FAQs</h2>
        <div className="mt-4 space-y-4">
          {BLOG_FAQ_ITEMS.map((item) => (
            <div key={item.question} className="rounded-2xl border border-[#d4cfc4] bg-[#fffdf9] p-4">
              <h3 className="text-base font-bold text-[#1c1a14]">{item.question}</h3>
              <p className="mt-2 text-sm leading-7 text-[#6b6760]">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
