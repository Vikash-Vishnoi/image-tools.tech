import type { BlogPost } from "./types";

export const post: BlogPost = {
    slug: "passport-photo-size-requirements-india",
    title: "Passport Photo Size Requirements in India (Latest Practical Guide)",
    description:
      "Exact passport photo dimensions in India, plus practical guidance to resize and prepare files correctly for online forms.",
    phase: 1,
    cluster: "Resize Image and Passport Hub",
    targetKeywords: [
      "passport photo requirements india",
      "passport photo dimensions india",
      "passport size photo online",
    ],
    hubToolPaths: ["/resize-passport-photo", "/resize-image"],
    readMinutes: 8,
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
      "Passport photos for India are requested in more than one size depending on the service, whether it is a passport application, a visa for another country, an OCI form or a state or exam portal. Quoting a single number as if it applied everywhere leads to rejected uploads, so the safest approach is to understand the usual formats and know how to convert each into pixels and kilobytes.",
      "This guide covers the common print sizes, how they translate to pixels, the composition rules photo reviewers look for, and a simple process to produce a compliant JPG on a phone or computer. Always confirm the exact figures on the page or instruction sheet of the service you are applying to.",
    ],
    sections: [
      {
        heading: "Common passport photo sizes",
        paragraphs: [
          "You will most often see two print formats. One is the 35 x 45 mm format used in many countries. The other is the 2 x 2 inch (51 x 51 mm) square format used for several visa and online application systems. Some Indian services use their own dimensions for online upload, so read the instruction on the form.",
        ],
        bullets: [
          "35 x 45 mm at 300 DPI is about 413 x 531 pixels.",
          "2 x 2 inch at 300 DPI is 600 x 600 pixels.",
          "Many online portals state a pixel size and a file size limit instead of a print size; follow those as given.",
        ],
      },
      {
        heading: "Composition rules reviewers check",
        paragraphs: [
          "A correctly sized file can still be rejected by a human or an automatic check if the photo itself is not acceptable. The usual expectations are listed below, but check the service guidelines for specifics.",
        ],
        bullets: [
          "Plain light background with no patterns or shadows.",
          "Face fully visible and front-facing, eyes open, neutral expression.",
          "Head centred and filling most of the frame, with some space above the hair.",
          "No glare on glasses, no hats or head coverings unless allowed for religious reasons, and no heavy filters.",
          "A recent, sharp photo; a screenshot or photo of a printed photo is often refused.",
        ],
      },
      {
        heading: "Step-by-step: make a passport photo file",
        steps: [
          "Take the photo against a plain wall in daylight, with the camera at eye level and a metre or two away.",
          "If it is a HEIC file from an iPhone, convert it to JPG.",
          "Crop to the required ratio so the head is centred. Do not stretch.",
          "Resize to the pixel dimensions requested, for example 413 x 531 or 600 x 600.",
          "Check the file size. If it is above the limit, compress in small steps until it is just under.",
          "Zoom to 100% and check the face and hair edges for blocky patches.",
        ],
      },
      {
        heading: "Size limits and how to stay under them",
        paragraphs: [
          "File-size limits for passport-style uploads are often between 20 KB and 200 KB, and sometimes also have a minimum. A 600 x 600 JPG at a sensible quality is commonly 50 to 150 KB, so a limit of 200 KB is easy to meet by resizing first. For tighter limits, lower the quality gradually; most faces survive down to about 60 to 70 quality.",
        ],
      },
      {
        heading: "Print and online use are different",
        paragraphs: [
          "If you also need printed copies, keep the high-resolution original and print from that. Do not print from the small upload copy, which has far fewer pixels and will look soft on paper.",
        ],
      },
    ],
    toolAnchors: [
      { label: "passport photo resizer", href: "/resize-passport-photo" },
      { label: "resize image for forms", href: "/resize-image" },
      { label: "compress final passport photo", href: "/compress-image" },
    ],
    relatedPosts: [
      "aadhaar-photo-size-requirements",
      "resize-photo-for-online-application",
      "compress-image-for-government-form",
    ],
    faq: [
      {
        question: "What is the passport photo size in pixels?",
        answer: "It depends on the service. 35 x 45 mm at 300 DPI is about 413 x 531 pixels, and 2 x 2 inches is 600 x 600 pixels. Use the pixel size on the form if one is given.",
      },
      {
        question: "Can I make a passport photo with my phone?",
        answer: "Yes, if you use a plain background, good light and a straight-on view, then crop and resize to the required size. Check that the specific service accepts self-taken photos.",
      },
      {
        question: "What file format is used for passport photo upload?",
        answer: "Most portals accept JPG or JPEG. Convert HEIC or PNG files to JPG before uploading.",
      },
      {
        question: "Why was my photo rejected when the size was correct?",
        answer: "Common reasons are shadows, glare, filters, a tilted head or a blurry face. Retake the photo under even light and avoid editing apps.",
      },
    ],
  };
