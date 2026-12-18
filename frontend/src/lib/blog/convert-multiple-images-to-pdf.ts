import type { BlogPost } from "./types";

export const post: BlogPost = {
    slug: "convert-multiple-images-to-pdf",
    title: "How to Combine Multiple Images Into One PDF",
    description:
      "Learn the fastest way to merge many photos into one properly ordered PDF for form submission and document sharing.",
    phase: 2,
    cluster: "Image to PDF Hub",
    targetKeywords: [
      "combine multiple images into one pdf",
      "merge photos into pdf",
      "multiple jpg to one pdf",
    ],
    hubToolPaths: ["/image-to-pdf"],
    readMinutes: 7,
        updatedAt: "2026-12-19",
    author: {
      name: "Image Tools Editorial Team",
      role: "Content Team",
      bio: "The Image Tools Editorial Team creates practical, tested guides for image conversion, compression, resizing, and submission workflows.",
      profilePath: "/about",
    },
    reviewer: {
      name: "Image Tools QA Team",
      role: "Technical Review Team",
      bio: "The Image Tools QA Team reviews each guide for technical accuracy, workflow clarity, and real-world upload reliability.",
      profilePath: "/about",
    },
    intro: [
      "Applications often need several pages in one document: both sides of an ID card, a set of mark sheets, an address proof and a photo. Uploading them as separate pictures is not always allowed, and sending ten attachments is messy. Combining them into one PDF solves both problems.",
      "This guide explains how to merge many images into a single PDF in the correct order, how to keep the file small enough to upload, and how to avoid the mistakes that make merged PDFs look unprofessional.",
    ],
    sections: [
      {
        heading: "Plan the page order first",
        paragraphs: [
          "A reviewer reads your PDF from top to bottom, so the order matters. Decide the sequence before you start: for example application form, identity proof, address proof, then certificates. Rename the files with 01, 02, 03 at the start so they sort correctly in any file picker.",
        ],
      },
      {
        heading: "Step-by-step merge",
        steps: [
          "Open the image to PDF tool and select all your images at once. You can add up to 30 per run.",
          "Check each thumbnail. Remove duplicates and anything that is not part of the final document.",
          "Use the up and down buttons to put pages in the right order.",
          "Choose A4 (or letter) so every page is the same size, or fit to image if pages vary.",
          "Create the PDF, then open it and scroll through each page to check order and orientation.",
        ],
      },
      {
        heading: "Make every page consistent",
        bullets: [
          "Crop each photo so the document fills the frame and the edges are visible.",
          "Keep lighting and brightness similar so pages look like a set.",
          "Fix sideways pages before conversion; rotating inside a PDF viewer is easy to forget.",
          "For ID cards, put front and back on the same page by combining them in one image first, if the portal allows it.",
        ],
      },
      {
        heading: "Controlling the file size",
        paragraphs: [
          "Ten full-resolution phone photos can easily make a PDF of 30 MB or more. The converter scales each picture to a sensible resolution for the page and re-compresses it, which typically cuts the size by a large margin. If you still exceed an upload limit, lower the quality setting, remove unnecessary pages or compress the source images before merging.",
        ],
        bullets: [
          "Many portals limit PDFs to between 1 and 5 MB; check yours.",
          "Email services often limit attachments to around 25 MB in total, so large merges may need compression anyway.",
        ],
      },
      {
        heading: "Check the result",
        steps: [
          "Open the PDF in a viewer and zoom to 100% on a text page.",
          "Confirm the page count matches your plan.",
          "Check file size and name before uploading.",
          "Keep the original images in case you need to rebuild with a different order or size.",
        ],
      },
      {
        heading: "Local and private",
        paragraphs: [
          "The conversion runs in your browser, so the documents you merge are not uploaded anywhere during the process.",
        ],
      },
    ],
    toolAnchors: [
      { label: "free image to PDF converter", href: "/image-to-pdf" },
      { label: "convert images to PDF online", href: "/image-to-pdf" },
      { label: "image to PDF tool", href: "/image-to-pdf" },
    ],
    relatedPosts: [
      "how-to-convert-image-to-pdf",
      "image-to-pdf-without-losing-quality",
      "jpg-vs-pdf-which-is-better",
    ],
    faq: [
      {
        question: "How many images can I combine into one PDF?",
        answer: "The tool accepts up to 30 images per run. For larger sets, create two PDFs or reduce the number of pages.",
      },
      {
        question: "How do I change the order of pages?",
        answer: "Use the up and down buttons next to each image before you create the PDF.",
      },
      {
        question: "Why is my merged PDF so large?",
        answer: "Large phone photos add up quickly. Lower the quality setting, crop unneeded areas and keep to the pages you really need.",
      },
      {
        question: "Can I merge photos and scans together?",
        answer: "Yes. Any mix of JPG, PNG, WebP, AVIF or HEIC images can go into one PDF.",
      },
    ],
  };
