import type { BlogPost } from "./types";

export const post: BlogPost = {
    slug: "aadhaar-photo-size-requirements",
    title: "Aadhaar Card Photo Size Specifications for Online Upload",
    description:
      "A clear reference for Aadhaar photo dimensions, file size handling, and practical steps to avoid upload rejection.",
    phase: 1,
    cluster: "Resize Image and Passport Hub",
    targetKeywords: [
      "aadhaar card photo size specifications",
      "aadhaar photo dimensions",
      "aadhaar photo upload size",
    ],
    hubToolPaths: ["/resize-aadhar-photo", "/resize-image-to-200kb"],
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
      "Aadhaar-related services ask for a photo or document upload in several places: online demographic or address updates, enrolment paperwork, and linked services such as bank KYC or PAN-Aadhaar forms. Each of them has its own limits, and the only numbers that count are the ones printed on the page you are uploading to, not a figure copied from a blog.",
      "This guide does not claim one official Aadhaar photo size. Instead it gives you a repeatable method that works whatever the exact limits turn out to be: read the rules, match dimensions first, then file size, then format, and keep the face sharp. Follow it once and you should not need to upload the same photo five times.",
    ],
    sections: [
      {
        heading: "Why Aadhaar uploads get rejected",
        paragraphs: [
          "Most rejections are not about the photo being bad. They come from a mismatch between the file and a rule the form checks automatically. The upload box does not tell you which rule failed, so people keep trying the same file.",
        ],
        bullets: [
          "Wrong dimensions or aspect ratio, for example a wide phone photo where a square or portrait crop is expected.",
          "File larger than the maximum, or smaller than a stated minimum (some portals reject files that are too small as well).",
          "Wrong format. iPhone photos are often HEIC, which many portals do not accept even though the file name looks normal.",
          "A photo of a printed photo, glare, or a blurred face after heavy compression.",
        ],
      },
      {
        heading: "Read the limits before you touch the file",
        paragraphs: [
          "Open the upload page first and note every rule it states. Take a screenshot of the instructions so you can check them again after you export.",
        ],
        steps: [
          "Write down the maximum file size (KB or MB) and any minimum size.",
          "Note the dimensions or aspect ratio, in pixels, centimetres or inches.",
          "Note the accepted formats (usually JPG or JPEG, sometimes PNG or PDF).",
          "Check whether the photo must be recent, front-facing or on a plain background.",
        ],
      },
      {
        heading: "Converting centimetres and inches into pixels",
        paragraphs: [
          "Portals sometimes quote a print size, but an upload box measures pixels. A simple rule is to multiply the physical size by 300 for a sharp result. One centimetre is roughly 118 pixels and one inch is 300 pixels at that density.",
        ],
        bullets: [
          "35 x 45 mm is about 413 x 531 pixels.",
          "2 x 2 inch is 600 x 600 pixels.",
          "If a portal gives only a maximum, you do not have to hit it exactly; staying a little below is safer than going over.",
        ],
      },
      {
        heading: "Step-by-step: prepare the photo",
        steps: [
          "If the photo came from an iPhone, convert it from HEIC to JPG first so the rest of the process works on a common format.",
          "Crop so the face is centred with a little room above the head. Do not stretch the picture to fit; crop instead.",
          "Resize to the exact pixel dimensions the form asks for.",
          "Check the file size. Only if it is above the limit, compress it, and stop as soon as you are under.",
          "Open the final file at 100% zoom and look at the eyes, hairline and edges of the face. If it looks blocky, go back and use a slightly higher quality.",
          "Save the result with a clear name so you can reuse it for the next service.",
        ],
      },
      {
        heading: "Keeping the face clear while shrinking the file",
        paragraphs: [
          "File size depends mostly on the number of pixels. If a 4000-pixel phone photo is 3 MB, cutting it to 600 pixels wide will usually bring it under 200 KB without touching quality at all. That is why resizing first and compressing second keeps faces cleaner than the other way round.",
          "When you do need to compress, a JPEG quality of roughly 70 to 85 is normally invisible at passport-photo sizes. Below about 50 you start to see blocky patches on skin and around hair.",
        ],
        bullets: [
          "Do not upscale a small selfie to reach a larger size; it only makes it blurry.",
          "Avoid beauty filters and heavy smoothing, which can also make a portal or a human reviewer reject the picture.",
          "Keep natural lighting and colour. Strong shadows across the face are a common reason for manual rejection.",
        ],
      },
      {
        heading: "A word on privacy",
        paragraphs: [
          "An Aadhaar photo is personal data. The tools linked below run inside your browser, so the picture is processed on your device and is not sent to a server. If you use any other converter, check whether it uploads files before you use it for identity documents.",
        ],
      },
    ],
    toolAnchors: [
      { label: "Aadhaar photo size tool", href: "/resize-aadhar-photo" },
      { label: "resize image to 200KB", href: "/resize-image-to-200kb" },
      { label: "compress image for Aadhaar upload", href: "/compress-image" },
    ],
    relatedPosts: [
      "passport-photo-size-requirements-india",
      "resize-photo-for-online-application",
      "how-to-compress-image-under-200kb",
    ],
    faq: [
      {
        question: "What size should an Aadhaar photo be?",
        answer: "There is no single size that fits every Aadhaar service. Read the limits on the specific upload page and match its dimensions, maximum file size and format. This guide shows how to convert any stated size into pixels and file size.",
      },
      {
        question: "Should I resize or compress first?",
        answer: "Resize first. Reducing the pixel dimensions removes most of the file size without hurting quality. Compress only if the file is still over the limit afterwards.",
      },
      {
        question: "Why is my Aadhaar photo rejected even though the size is under the limit?",
        answer: "The most common reasons are the wrong format (HEIC instead of JPG), the wrong aspect ratio, or a blurry or heavily filtered face. Check dimensions and format as well as file size.",
      },
      {
        question: "Is it safe to resize an Aadhaar photo online?",
        answer: "It is safe when the tool works inside your browser and does not upload the file. The tools on this site process images on your device. Avoid sites that ask you to upload identity photos to a server.",
      },
    ],
  };
