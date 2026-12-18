import type { BlogPost } from "./types";

export const post: BlogPost = {
    slug: "resize-photo-for-online-application",
    title: "How to Resize Photo for Online Application Form in India",
    description:
      "Step-by-step method to prepare photos for online application forms with the right dimensions, size limits, and format.",
    phase: 2,
    cluster: "Resize Image and Passport Hub",
    targetKeywords: [
      "how to resize photo for online application form india",
      "online form photo resize",
      "photo upload size limit",
    ],
    hubToolPaths: ["/resize-image", "/resize-image-to-200kb"],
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
      "Online application forms for jobs, exams, scholarships and certificates all ask for a photograph, and nearly every one has different requirements. One wants 200 x 230 pixels, another asks for a passport-style square, a third only says 'under 50 KB'. The skill that matters is not memorising numbers but knowing how to turn any set of rules into a correct file.",
      "This guide walks through a process that works for any form in India or elsewhere: read the rules, crop properly, set the pixel size, adjust the file size and check the result.",
    ],
    sections: [
      {
        heading: "Step 1: Collect the rules",
        paragraphs: [
          "Open the page that has the upload field and look for the instruction text, the sample photo and any footnotes. Copy the exact numbers into a note.",
        ],
        bullets: [
          "Dimensions in pixels, or in cm or mm. If cm or mm, convert at 300 pixels per inch: 1 cm is about 118 pixels.",
          "Maximum (and minimum) file size in KB.",
          "Allowed formats and any note about the background colour.",
          "Whether the photo needs to show the full face, shoulders, or a signature next to it.",
        ],
      },
      {
        heading: "Step 2: Take a photo that is easy to resize",
        paragraphs: [
          "A good source file saves time. Use daylight from a window, keep the camera at eye level and stand in front of a plain wall. Fill the frame with the subject; photos taken from far away and cropped lose detail. Do not use beauty modes, which many forms reject outright.",
        ],
      },
      {
        heading: "Step 3: Crop, then resize",
        steps: [
          "Crop to the ratio the form needs, keeping the face centred with a little space above the head.",
          "Open the resize tool and enter the width and height in pixels. Keep the aspect ratio locked if the form only states one side.",
          "Download the result. If it is a HEIC file from an iPhone, convert it to JPG first.",
        ],
      },
      {
        heading: "Step 4: Meet the file size",
        paragraphs: [
          "Most forms in India ask for photos between 20 KB and 200 KB. If your resized image is above the limit, use the target size tool and enter a figure a little under the maximum. If it is below a stated minimum, keep a higher quality setting or slightly larger dimensions rather than adding noise or padding.",
        ],
      },
      {
        heading: "Typical sizes you will see",
        bullets: [
          "Passport-style photo: often around 200 x 230 pixels, or 35 x 45 mm in print.",
          "Square profile photos: commonly 600 x 600 pixels.",
          "Signature fields: wide and short, often under 50 KB.",
          "Always follow the form's numbers over any list in an article, including this one.",
        ],
      },
      {
        heading: "Step 5: Check before you upload",
        steps: [
          "Look at the file properties: dimensions, size and extension.",
          "Zoom to 100% and look at the eyes and the edges of the face.",
          "Upload the exported file, not the screenshot or a shared copy from a chat app, which re-compresses it.",
          "Keep the file for reuse in other applications.",
        ],
      },
    ],
    toolAnchors: [
      { label: "resize image for online forms", href: "/resize-image" },
      { label: "fit photo under required kb", href: "/resize-image-to-200kb" },
      { label: "compress resized photo", href: "/compress-image" },
    ],
    relatedPosts: [
      "passport-photo-size-requirements-india",
      "aadhaar-photo-size-requirements",
      "compress-image-for-government-form",
    ],
    faq: [
      {
        question: "What is the best way to resize a photo for a form?",
        answer: "Crop to the right ratio, resize to the pixel dimensions the form asks for, then compress only if the file is still above the limit.",
      },
      {
        question: "What if the form gives the size in centimetres?",
        answer: "Multiply by about 118 pixels per centimetre for a sharp result. A 3.5 x 4.5 cm photo is roughly 413 x 531 pixels.",
      },
      {
        question: "Why does the upload fail with the correct size?",
        answer: "Check the format and the background requirement too. HEIC files and photos with coloured backgrounds are common causes.",
      },
      {
        question: "Can I use the same photo for several applications?",
        answer: "Often yes, if the size and background rules match. Keep the approved file and re-run the resize step for forms with different limits.",
      },
    ],
  };
