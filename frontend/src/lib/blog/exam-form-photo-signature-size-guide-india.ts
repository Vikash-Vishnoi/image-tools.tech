import type { BlogPost } from "./types";

export const post: BlogPost = {
  slug: "exam-form-photo-signature-size-guide-india",
  title: "Exam Form Photo and Signature Size Guide for India (SSC, Banking, State Portals)",
  description:
    "A practical India-focused workflow to prepare passport-style photo and signature files for exam portals with strict size, dimension, and format rules.",
  phase: 2,
  cluster: "Resize Image and Passport Hub",
  targetKeywords: [
    "exam form photo size india",
    "ssc photo and signature upload size",
    "banking exam signature size",
  ],
  hubToolPaths: [
    "/resize-image",
    "/resize-signature-upload",
    "/resize-image-to-200kb",
  ],
  readMinutes: 9,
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
      "Competitive exam forms, from SSC and railway recruitment to banking and state commission portals, almost always ask for a passport-style photograph and a signature, and the rules differ between boards and even between notifications from the same board. Candidates lose valuable time (and sometimes the application window) retrying uploads that fail for avoidable reasons.",
      "This guide gives you a workflow to prepare both files correctly for any exam portal. It does not list a figure for each exam, because those change between notifications; instead it shows how to read the rules, convert them into a file and verify it before you submit.",
    ],
    sections: [
      {
        heading: "What exam portals usually ask for",
        paragraphs: [
          "Check the 'instructions' or 'how to apply' section of the official notification, which lists the exact requirements for the current cycle. You will typically find some combination of the following.",
        ],
        bullets: [
          "A recent colour photograph with a plain light background, front-facing, no cap or dark glasses.",
          "A signature written on white paper with a dark pen, not typed or in capitals if the form says so.",
          "File format JPG or JPEG, with a stated size window such as 20 to 50 KB for photos and a smaller one for signatures.",
          "Sometimes pixel dimensions, for example roughly 200 x 230 for a photo and 140 x 60 for a signature. Treat these as examples and use the numbers in your notification.",
        ],
      },
      {
        heading: "Prepare the photo",
        steps: [
          "Take the photo in daylight against a plain wall, face centred, shoulders square to the camera.",
          "Convert from HEIC to JPG if you used an iPhone.",
          "Crop to the ratio the form asks for and resize to the stated pixels.",
          "Compress with the target size tool to land just under the maximum. If the form also has a minimum, check you did not go below it.",
          "Zoom to 100% to confirm the face is sharp and the background is clean.",
        ],
      },
      {
        heading: "Prepare the signature",
        steps: [
          "Sign on plain white paper using a black or blue pen and photograph it in even light.",
          "Crop tightly around the signature with a small white margin.",
          "Resize to the width and height stated, keeping the signature proportionate and not stretched.",
          "Compress to the signature limit, which is often 20 KB or lower. A clean white background makes this easy.",
          "Check that thin strokes are continuous and not broken into dots.",
        ],
      },
      {
        heading: "One file for each field, kept separately",
        paragraphs: [
          "Save the photo and the signature as separate files with obvious names, such as photo.jpg and signature.jpg. Uploading the wrong file into the wrong field is a surprisingly common reason for rejection at the verification stage, which can come weeks after you applied.",
        ],
      },
      {
        heading: "Common reasons for rejection",
        bullets: [
          "Photo not recent, or taken with filters.",
          "File over the size limit or below the minimum.",
          "Signature in capital letters when the form asks for normal writing.",
          "Blurry file because it was compressed too hard instead of resized.",
          "Using a screenshot instead of the original photo file.",
        ],
      },
      {
        heading: "Keep a reusable set",
        paragraphs: [
          "Once you have approved files, keep them in one folder. Many recruitment cycles use similar specs, so you can reuse them or redo only the size step. The tools linked here run in your browser, so your photo and signature are not uploaded while you prepare them.",
        ],
      },
    ],
  toolAnchors: [
    {
      label: "resize passport-style photo for exam forms",
      href: "/resize-passport-photo",
    },
    {
      label: "resize signature upload image under strict limits",
      href: "/resize-signature-upload",
    },
    {
      label: "resize image to 200KB for government and exam portals",
      href: "/resize-image-to-200kb",
    },
  ],
  relatedPosts: [
    "passport-photo-size-requirements-india",
    "aadhaar-photo-size-requirements",
    "resize-photo-for-online-application",
    "resize-signature-under-20kb-50kb-100kb",
  ],
    faq: [
      {
        question: "What size should the photo and signature be for exam forms?",
        answer: "It differs by exam and by year. Use the pixel dimensions and size limits stated in the current notification, and follow the steps in this guide to produce files that match.",
      },
      {
        question: "Which tool should I use for the signature?",
        answer: "Use the signature resize tool with a target size, after cropping the signature tightly on a white background.",
      },
      {
        question: "Can I reuse my photo for multiple exams?",
        answer: "Often yes if the rules match. Re-check the size limits and background requirements for each form.",
      },
      {
        question: "What if my photo is rejected after upload?",
        answer: "Check the reason shown, then verify dimensions, format, size and background. Re-export from the original photo instead of recompressing the rejected file.",
      },
    ],
  };
