import type { BlogPost } from "./types";

export const post: BlogPost = {
    slug: "how-to-convert-image-to-pdf",
    title: "How to Convert Image to PDF on Mobile and Desktop",
    description:
      "A practical guide to convert JPG, PNG, and WebP files into PDF format for form uploads, sharing, and records.",
    phase: 1,
    cluster: "Image to PDF Hub",
    targetKeywords: ["how to convert image to pdf", "image to pdf online"],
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
      "Many forms, offices and banks ask for a PDF when all you have is a photo or a scan. Converting is simple once you know the options: page size, orientation, margins and quality all affect how the final document looks and how large the file is.",
      "This guide shows how to turn one or more images into a PDF on a phone or computer, which settings to choose for official documents, and how to keep the file size within an upload limit.",
    ],
    sections: [
      {
        heading: "Before you start: prepare the images",
        paragraphs: [
          "A PDF is only as good as the pictures inside it. Take a minute to make each image clear and correctly rotated.",
        ],
        bullets: [
          "Photograph documents flat, in daylight, from directly above.",
          "Crop away table edges and background so the page fills the frame.",
          "Convert HEIC photos to JPG if your tool does not read them.",
          "Check orientation so pages are not sideways.",
        ],
      },
      {
        heading: "Step-by-step conversion",
        steps: [
          "Open the image to PDF tool and add your image or images. You can select several at once.",
          "Check the order and move pages up or down if needed.",
          "Choose a page size. A4 is the standard for documents in India; Letter is common in the US. 'Fit to image' keeps each page the same shape as its picture.",
          "Set a margin if you do not want the picture to touch the page edge.",
          "Pick a quality level. High is best for text-heavy pages; lower values give a smaller file.",
          "Create the PDF and download it. Open it and scroll through before you use it.",
        ],
      },
      {
        heading: "Choosing page size and margin",
        paragraphs: [
          "A4 is 210 x 297 mm. If you pick A4, each image is scaled to fit inside the page while keeping its proportions, so a wide photo leaves empty space above and below. If that looks wasteful, choose fit to image, which makes each page exactly the shape of the picture.",
        ],
      },
      {
        heading: "Keeping the file size reasonable",
        paragraphs: [
          "Portals often limit PDFs to 1 or 2 MB. Large phone photos create very large PDFs, so the tool scales images to a sensible resolution for the page and compresses them. If you still need a smaller file, lower the quality in steps, or crop out margins you do not need.",
        ],
        bullets: [
          "For text documents, 150 DPI equivalent (around 1240 x 1754 pixels for A4) is readable.",
          "For photographs you will print, keep quality high.",
          "Aim below the portal's limit to leave a safety margin.",
        ],
      },
      {
        heading: "Privacy",
        paragraphs: [
          "The conversion happens in your browser. Your photos are not uploaded to a server, so it is suitable for ID cards, mark sheets and signed forms.",
        ],
      },
    ],
    toolAnchors: [
      { label: "free image to PDF converter", href: "/image-to-pdf" },
      { label: "convert images to PDF online", href: "/image-to-pdf" },
      { label: "image to PDF tool", href: "/image-to-pdf" },
    ],
    relatedPosts: [
      "image-to-pdf-without-losing-quality",
      "convert-multiple-images-to-pdf",
      "jpg-vs-pdf-which-is-better",
    ],
    faq: [
      {
        question: "How do I convert a photo to PDF on my phone?",
        answer: "Open the image to PDF tool in your phone browser, choose the photo, pick A4 or fit to image, create the PDF and download it.",
      },
      {
        question: "Will converting to PDF reduce quality?",
        answer: "The images are re-encoded at a high-quality setting, so text stays readable. You can lower quality if you need a smaller file.",
      },
      {
        question: "What page size should I choose?",
        answer: "Use A4 for most Indian documents, and fit to image when you want each page to match its picture exactly.",
      },
      {
        question: "How do I keep the PDF under 1 MB?",
        answer: "Crop away unneeded margins, choose a lower quality setting and limit the number of pages if possible.",
      },
    ],
  };
