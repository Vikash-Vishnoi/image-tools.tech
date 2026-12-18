import type { FaqItem } from "./types";

export type ToolGuideSection = {
  heading: string;
  paragraphs: [string, ...string[]];
  bullets?: [string, ...string[]];
};

export type ToolGuide = {
  sections: ToolGuideSection[];
  faqs?: FaqItem[];
};

/**
 * Page-specific long-form copy for the tool pages that already get search impressions.
 * Everything here is unique to its page so the page does not read like its siblings.
 * Keyed by tool slug. Rendered by ToolPageShell; faqs are merged into getToolFaqs.
 */
export const TOOL_GUIDES: Record<string, ToolGuide> = {
  "heic-to-pdf": {
    sections: [
      {
        heading: "Why iPhone photos will not go straight into a PDF",
        paragraphs: [
          "Since iOS 11 an iPhone saves photos as HEIC by default. The format is efficient, but many PDF makers, office programs and upload portals do not read it, so a photo that opens fine in the Photos app suddenly cannot be added to a document. The usual workaround is a two-step job: convert every picture to JPG, then build the PDF.",
          "This page does both in one pass. It decodes the HEIC (and .heif) files on your device and places each one on its own PDF page, so you go from a camera roll selection to one file without a separate conversion step.",
        ],
      },
      {
        heading: "Turning several iPhone photos into one PDF",
        paragraphs: [
          "Select as many photos as you need, up to 30 per run. Each photo becomes a page, in the order shown in the list, and you can move pages up or down before you create the file. That order matters for forms: put the document pages in the sequence the reviewer expects.",
        ],
        bullets: [
          "Page size: choose A4 for forms and printouts, or fit to image to keep every page the exact shape of its photo.",
          "Margin: add a small margin if the portal or printer crops the page edges.",
          "Quality: keep it high for documents with small print; lower it only if you must meet a size cap.",
          "Live Photos are saved as a still frame in the PDF, not as a moving image.",
        ],
      },
      {
        heading: "Keeping the PDF small enough to upload",
        paragraphs: [
          "A modern iPhone photo has around 12 million pixels, far more than a page needs. The converter scales each image to a print-appropriate resolution before it is embedded, so a PDF of ten photos is typically much smaller than ten original files added together.",
          "If a portal still rejects the result, lower the quality in steps, remove pages you do not need, or photograph documents closer so there is less empty background to store. For text documents the Notes or Files scanner gives cleaner, smaller pages than a normal camera photo.",
        ],
      },
      {
        heading: "Notes for older phones",
        paragraphs: [
          "HEIC decoding runs in your browser, which is demanding on large batches. On an older phone, convert ten to fifteen photos at a time and combine the PDFs afterwards if necessary. Nothing is uploaded at any point, so a dropped connection will not interrupt the conversion.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I convert HEIC to PDF on my iPhone without installing an app?",
        answer:
          "Yes. Open this page in Safari or Chrome, choose your HEIC photos, pick a page size and create the PDF. The file is saved to your device and nothing is uploaded.",
      },
      {
        question: "Can I put many HEIC photos into a single PDF?",
        answer:
          "Yes, up to 30 images per run. Each becomes a page in the order listed, and you can reorder them before creating the PDF.",
      },
      {
        question: "What happens to a Live Photo?",
        answer:
          "Only a still frame is used for the PDF page. The short video part of a Live Photo is not included.",
      },
      {
        question: "Why is my HEIC to PDF file still too large?",
        answer:
          "Lower the quality setting, remove unneeded pages or choose A4 instead of fit to image. Photos are already scaled for print, so the remaining size mostly depends on the number of pages and the amount of detail in them.",
      },
    ],
  },

  "resize-2x2-photo": {
    sections: [
      {
        heading: "What 2x2 inches means in pixels",
        paragraphs: [
          "A 2x2 inch photo is a square of 51 x 51 mm. At the usual print density of 300 pixels per inch that is 600 x 600 pixels, which is the size this page's preset produces. The same 600 x 600 pixel square is the minimum for many online photo uploads, so one file often serves both printing and submission.",
        ],
        bullets: [
          "Print at 2x2 inches: 600 x 600 pixels at 300 DPI.",
          "Lower resolution (for example 400 x 400) looks soft when printed at this size.",
          "Larger squares such as 1000 x 1000 pixels are fine for upload but must still meet the file size cap.",
        ],
      },
      {
        heading: "US passport and visa photo rules in brief",
        paragraphs: [
          "The 2x2 inch format is the standard for US passport and many visa applications, and the digital upload rules are strict. The US State Department's current guidance asks for a JPEG square between 600 x 600 and 1200 x 1200 pixels, a file under about 240 KB, a plain white or off-white background and a head that fills roughly 50 to 69 percent of the frame. Rules change, so confirm them on the official page before you submit.",
          "A correctly sized file can still be rejected for the photo itself: shadows on the face or background, glasses glare, a tilted head, filters, or a photo taken of a printed picture.",
        ],
      },
      {
        heading: "Getting a compliant 2x2 file step by step",
        paragraphs: [
          "Take the photo against a plain light wall in even daylight, with the camera at eye level. Then crop so the head is centred with equal space on both sides, and let the tool produce the square.",
        ],
        bullets: [
          "Crop to a square before resizing so the face is not stretched.",
          "Resize to 600 x 600, or to the square size the portal specifies.",
          "If the file is over the size cap, use the target size option; it will output a JPEG.",
          "Zoom to 100% and check the edges of the face and hair for blocky patches.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the pixel size of a 2x2 inch photo?",
        answer:
          "600 x 600 pixels at 300 DPI. Some online systems accept anything from 600 x 600 up to 1200 x 1200 pixels.",
      },
      {
        question: "What file size should a 2x2 passport photo be?",
        answer:
          "Digital submissions often cap the file at around 240 KB as a JPEG. Check the current rules for your application, then use the target size option to land just under the limit.",
      },
      {
        question: "Can I make a 2x2 passport photo with my phone?",
        answer:
          "Yes, if you use a plain background, even light and a straight-on view. Then crop to a square and resize here. Whether a self-taken photo is accepted depends on the specific service.",
      },
      {
        question: "Will resizing to 2x2 stretch my photo?",
        answer:
          "It will if the original is not square. Crop to a square first so the face keeps its natural proportions.",
      },
    ],
  },

  "resize-png": {
    sections: [
      {
        heading: "Resizing a PNG by pixels or by file size",
        paragraphs: [
          "PNG is lossless, so unlike JPG there is no quality slider that trades detail for size. A PNG gets smaller mainly when it has fewer pixels. If you enter a new width and height without a size target, this tool keeps the file a PNG, transparency included, and simply scales the image.",
          "If you need a specific size in kilobytes, switch on the target size option. PNG cannot be squeezed to an exact number by quality, so in that mode the result is saved as a JPEG, which means transparent areas become solid.",
        ],
      },
      {
        heading: "Choosing the right size",
        paragraphs: [
          "Decide where the image will be used before picking the dimensions. Screens show an image at a fixed pixel width, so anything larger is wasted data.",
        ],
        bullets: [
          "Website content images: about twice the display width keeps them sharp on high-density screens.",
          "App icons and logos: keep the original canvas shape and scale proportionally so edges stay clean.",
          "Social and profile images: use the dedicated presets, which already match the platform's dimensions.",
          "Scaling down is safe; scaling a small PNG up makes it blurry, so start from the largest original you have.",
        ],
      },
      {
        heading: "When a PNG is the wrong format",
        paragraphs: [
          "A photograph saved as PNG is often five to ten times larger than the same photo as JPG or WebP. If your PNG is a photo and the size is the problem, convert it with the PNG to JPG or PNG to WebP tool instead of fighting the size with dimensions alone. Keep PNG for screenshots, text, logos and anything with transparency.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does resizing a PNG reduce its quality?",
        answer:
          "Making it smaller keeps it sharp, because PNG is lossless and the scaling uses high-quality resampling. Making a PNG larger cannot add detail, so it will look softer.",
      },
      {
        question: "Why does my PNG become a JPG when I set a size in KB?",
        answer:
          "PNG has no quality setting, so a kilobyte target cannot be met reliably. The target size mode outputs JPEG instead. Leave it off to keep a true PNG.",
      },
      {
        question: "Is transparency preserved when I resize?",
        answer:
          "Yes, when you resize by pixels without a size target. If you use the target size option, the output is a JPEG and transparent areas are filled.",
      },
      {
        question: "How do I make a PNG smaller without changing its dimensions?",
        answer:
          "PNG files shrink little without losing detail. For photos, convert to JPG or WebP. For graphics, reduce dimensions or colours.",
      },
    ],
  },

  "pdf-to-png": {
    sections: [
      {
        heading: "When PNG is the right choice for PDF pages",
        paragraphs: [
          "PNG is lossless, so the text, lines and logos on a PDF page stay crisp with no compression halos around letters. That makes it the better choice than JPG for contracts, forms, invoices, slides and anything you plan to zoom into or mark up. The trade-off is file size: a full page can be several hundred kilobytes to a few megabytes.",
        ],
      },
      {
        heading: "How the conversion works",
        paragraphs: [
          "Each page of your PDF is drawn in your browser and saved as its own PNG. A one-page PDF gives you a single image to download. A longer PDF gives you a ZIP containing one PNG per page, named in order, so nothing needs to be saved one page at a time.",
          "Because the pages are rendered on your device, the PDF is not uploaded anywhere. That matters for IDs, bank statements and signed contracts.",
        ],
        bullets: [
          "Pick PNG for sharp text and screenshots of documents.",
          "Pick JPG if you need small files for email or upload caps.",
          "Pick WebP when the destination supports it and you want a smaller lossless-looking result.",
        ],
      },
      {
        heading: "Tips for large or scanned PDFs",
        paragraphs: [
          "Scanned PDFs are really pictures already, so each page can be large. If the ZIP is too big to share, convert to JPG instead or extract only the pages you need. Password-protected PDFs must be unlocked first. For very long documents, split the PDF into parts so a phone does not run out of memory while rendering.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I convert a PDF to PNG for free?",
        answer:
          "Open this page, choose your PDF and convert. One page returns a PNG; several pages return a ZIP with one PNG per page. It is free and needs no sign-up.",
      },
      {
        question: "Is my PDF uploaded when I convert it?",
        answer:
          "No. The pages are rendered in your browser, so the file stays on your device.",
      },
      {
        question: "Why are my PNG pages so large?",
        answer:
          "PNG is lossless and full pages contain a lot of pixels. Use PDF to JPG when you need smaller files, or extract only the pages you need.",
      },
      {
        question: "Can I convert only some pages of a PDF?",
        answer:
          "Convert the document, then use just the pages you want from the ZIP. For very long files, splitting the PDF first is faster on a phone.",
      },
    ],
  },

  "png-to-webp": {
    sections: [
      {
        heading: "Why switch from PNG to WebP",
        paragraphs: [
          "WebP keeps what people like about PNG, including transparency, but it usually produces much smaller files. For graphics and screenshots the saving is often substantial, and for photographs saved as PNG it is dramatic. Smaller images load faster, which helps both visitors and page speed scores.",
        ],
      },
      {
        heading: "What changes when you convert",
        paragraphs: [
          "PNG stores every pixel exactly. The WebP written here is lossy at the quality you choose, so the file is far smaller at a difference that is usually invisible at normal viewing size. Transparent backgrounds and soft edges are kept. If an image must stay pixel-perfect, such as a tiny icon or a pixel-art sprite, keep the PNG.",
        ],
        bullets: [
          "Quality 80 to 90 is a good starting point for most graphics and photos.",
          "Lower the quality in steps until the file is small enough; stop when you see blocking.",
          "Always keep the original PNG if you may edit the image again.",
        ],
      },
      {
        heading: "Before you publish WebP",
        paragraphs: [
          "All current major browsers display WebP, but some older apps, email clients and upload forms still reject it. If a destination fails, convert the same image to JPG or keep the PNG. On a website, serve WebP with a PNG or JPG fallback if you need to support very old browsers.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does PNG to WebP keep the transparent background?",
        answer: "Yes. WebP supports transparency, so cut-out logos and graphics keep their see-through areas.",
      },
      {
        question: "How much smaller is WebP than PNG?",
        answer:
          "It depends on the image. Flat graphics often shrink noticeably, and photographs saved as PNG can drop by a large margin. Try a few quality values and compare.",
      },
      {
        question: "Is the conversion lossless?",
        answer:
          "No. The output is a lossy WebP at the quality you choose. Keep the original PNG if you need an exact copy.",
      },
      {
        question: "Will every website accept WebP?",
        answer:
          "Most modern ones do, but some upload forms and older software only accept JPG or PNG. Check the form's rules and convert to JPG if needed.",
      },
    ],
  },

  "png-to-jpg": {
    sections: [
      {
        heading: "What happens to transparency",
        paragraphs: [
          "JPG cannot store transparency. When you convert a PNG with a transparent background, those areas are filled with solid white, which suits documents, signatures and photos but can look wrong for a logo that will sit on a coloured page. If you need the see-through background, keep the PNG or use WebP.",
        ],
      },
      {
        heading: "When PNG to JPG is the right move",
        paragraphs: [
          "Most upload forms, email attachments and older apps accept JPG without any fuss, and JPG is almost always smaller for photos. Converting is the quickest way to get under a size cap or past a validator that rejects PNG.",
        ],
        bullets: [
          "Photos saved as PNG by screenshots or editors are the best candidates; they often shrink dramatically.",
          "Scanned documents and ID photos that must be under a few hundred kilobytes.",
          "Images shared on messaging apps where JPG is the safe common format.",
          "Avoid it for screenshots with small text, where PNG stays sharper.",
        ],
      },
      {
        heading: "Choosing the quality setting",
        paragraphs: [
          "Quality 80 to 90 is nearly indistinguishable from the PNG for photographs and is a sensible default. If the file is still too large for a form, lower it in steps, or resize the image first with the resize tool, which reduces size more gently than heavy compression.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will my PNG lose quality when converted to JPG?",
        answer:
          "JPG is lossy, but at a quality of 80 to 90 the difference is rarely visible in photos. Text and sharp edges can show slight blurring at low quality.",
      },
      {
        question: "What happens to a transparent PNG background?",
        answer: "It becomes white, because JPG does not support transparency.",
      },
      {
        question: "Why is my JPG larger than expected?",
        answer:
          "High quality settings and very large dimensions both increase size. Lower the quality a little or resize the image first.",
      },
      {
        question: "Can I convert several PNG files at once?",
        answer: "Yes. Add several files and download the converted JPGs together.",
      },
    ],
  },

  "resize-webp": {
    sections: [
      {
        heading: "Resizing WebP without changing the format",
        paragraphs: [
          "Enter a new width and height, or pick a preset, and the image is scaled in your browser and saved as WebP again, so you keep the small file size and any transparency. This is the right mode for website images that already use WebP and just need to fit a new layout.",
          "If you set a target size in kilobytes, the output is saved as JPEG so the size can be matched reliably. Leave the option off to stay in WebP.",
        ],
      },
      {
        heading: "Sizes that suit common uses",
        paragraphs: [
          "Match the size to where the image will appear rather than resizing by eye.",
        ],
        bullets: [
          "Blog and content images: 1200 to 1600 pixels wide covers most layouts and sharp screens.",
          "Thumbnails and cards: 400 to 600 pixels wide is usually enough.",
          "Full-width hero images: 1920 pixels wide is the practical upper end.",
          "Always resize down from the largest original rather than scaling an already small file up.",
        ],
      },
      {
        heading: "If a form rejects your WebP",
        paragraphs: [
          "Some portals, older email clients and desktop tools do not accept WebP even though browsers do. If that happens after you resize, convert the result with WebP to JPG or WebP to PNG, or use the target size option, which outputs a JPEG directly.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does resizing a WebP image reduce quality?",
        answer:
          "Scaling down keeps it sharp with high-quality resampling. Scaling up cannot add detail and will look soft.",
      },
      {
        question: "Does the resized WebP keep transparency?",
        answer:
          "Yes, when you resize by pixels without a size target. A target size in KB outputs a JPEG, which has no transparency.",
      },
      {
        question: "What size should I resize a WebP to for a website?",
        answer:
          "Use about twice the display width for sharp results on high-density screens, for example 1600 pixels for an 800-pixel column.",
      },
      {
        question: "Can I resize many WebP files at once?",
        answer: "Yes. Add several files, apply the same dimensions and download the results.",
      },
    ],
  },

  "resize-instagram-post": {
    sections: [
      {
        heading: "The 1080 x 1080 square and its alternatives",
        paragraphs: [
          "This preset resizes your image to 1080 x 1080 pixels, the standard square feed post. Instagram also supports portrait posts at 4:5, commonly 1080 x 1350 pixels, which take up more screen space in the feed. Landscape images are shown at a shorter height, so a square or portrait crop usually makes better use of the screen.",
        ],
      },
      {
        heading: "Cropping before you resize",
        paragraphs: [
          "Resizing a rectangular photo to a square without cropping stretches it. Crop first so the subject stays in proportion, keeping faces and text away from the edges, then apply the preset. Posts are also previewed as a square crop on your profile grid, so keep the important part of the picture centred.",
        ],
        bullets: [
          "Leave a margin around text so it is not clipped in the grid preview.",
          "Start from the highest-resolution original; Instagram recompresses uploads.",
          "Use JPG for photos and PNG for graphics with sharp text.",
        ],
      },
      {
        heading: "Why uploads sometimes look soft",
        paragraphs: [
          "Instagram recompresses every upload, so an image that is already heavily compressed gets worse. Upload a clean 1080-pixel-wide image saved at a high quality, avoid screenshots of screenshots, and do not exceed what the platform needs, since oversized files are simply scaled down and compressed again.",
        ],
      },
    ],
    faqs: [
      {
        question: "What size should an Instagram post be?",
        answer:
          "1080 x 1080 pixels for a square post, or 1080 x 1350 for a 4:5 portrait post. This page's preset produces the square.",
      },
      {
        question: "Will resizing stretch my photo?",
        answer:
          "It can if the photo is not square. Crop to a square first so the proportions stay natural.",
      },
      {
        question: "Why does my image look blurry on Instagram?",
        answer:
          "Instagram recompresses uploads. Use a sharp, high-quality image at 1080 pixels wide and avoid re-saving it many times.",
      },
      {
        question: "Is the image uploaded to your server?",
        answer: "No. Resizing happens in your browser and the file stays on your device.",
      },
    ],
  },

  "resize-facebook-cover": {
    sections: [
      {
        heading: "How Facebook shows a cover photo",
        paragraphs: [
          "A Facebook page or profile cover is displayed as a wide banner. On desktop it appears at roughly 820 x 312 pixels, which is the size this preset creates. On phones the banner is cropped differently and shows a taller, narrower area, so the sides of your image can be cut off. Keep logos, faces and text near the centre.",
        ],
      },
      {
        heading: "Designing a cover that survives cropping",
        paragraphs: [
          "Treat the middle of the image as the safe area and let the outer edges be background only. Since the crop varies by device, test the result on a phone and a laptop before you commit.",
        ],
        bullets: [
          "Keep important text inside the central region.",
          "Use a source image that is at least as large as the target; stretching a small image makes it blurry.",
          "Choose a wide image, around 2.6:1; tall photos lose a lot when cropped.",
          "Profile pictures overlap the lower-left corner on desktop, so avoid placing details there.",
        ],
      },
      {
        heading: "File format and quality",
        paragraphs: [
          "Photos work best as JPG. Graphics or covers with sharp text can look cleaner as PNG, though the file is larger. Facebook recompresses uploads, so start from a clean, high-quality image rather than a screenshot.",
        ],
      },
    ],
    faqs: [
      {
        question: "What size is a Facebook cover photo?",
        answer:
          "About 820 x 312 pixels on desktop. Mobile crops it to a different shape, so keep key content in the centre.",
      },
      {
        question: "Why is my Facebook cover cropped on mobile?",
        answer:
          "Phones display a taller area than desktop, so the sides of the banner are trimmed. Place text and faces near the centre.",
      },
      {
        question: "Should I upload JPG or PNG?",
        answer:
          "JPG for photos, PNG for graphics with sharp text. Facebook recompresses either way.",
      },
      {
        question: "Does the tool upload my cover image?",
        answer: "No. It is resized in your browser and stays on your device.",
      },
    ],
  },

  "resize-signature-upload": {
    sections: [
      {
        heading: "What the 400 x 150 pixel preset is for",
        paragraphs: [
          "Many forms ask for a signature as a short, wide image. This preset resizes your picture to 400 x 150 pixels, a size that fits a typical signature box and keeps the file small. If your form states different dimensions, enter them manually instead; the numbers on the form always win.",
        ],
      },
      {
        heading: "Preparing a clean signature photo",
        paragraphs: [
          "The result is only as good as the source. A signature on a white background shrinks to a tiny file; a grey, shadowy photo does not.",
        ],
        bullets: [
          "Sign with a dark pen on plain white paper, no lines.",
          "Photograph in daylight from directly above, without a shadow from your phone.",
          "Crop tightly so the signature fills the frame with a thin white margin.",
          "Match the aspect ratio (about 8:3 for this preset) before resizing, so it is not stretched.",
        ],
      },
      {
        heading: "Meeting a kilobyte limit",
        paragraphs: [
          "Signature fields often cap the file at 20 to 50 KB. At 400 x 150 pixels a clean signature is usually well below that, but if you need to hit a limit exactly, turn on the target size option and enter a figure a little under the cap. The output is a JPEG. Open the result at full size and check that thin strokes are continuous before you upload.",
        ],
      },
    ],
    faqs: [
      {
        question: "What size should a signature image be?",
        answer:
          "It depends on the form. 400 x 150 pixels is a common size for signature boxes, and many forms cap the file between 20 and 50 KB.",
      },
      {
        question: "How do I get my signature under 20 KB?",
        answer:
          "Use a clean photo on a white background, crop tightly, resize to the form's dimensions and use the target size option.",
      },
      {
        question: "Why does my signature look broken after resizing?",
        answer:
          "The image may be too small or too heavily compressed. Start from a sharper photo and raise the target size slightly.",
      },
      {
        question: "Is my signature uploaded anywhere?",
        answer: "No. Everything happens in your browser.",
      },
    ],
  },

  "resize-youtube-thumbnail": {
    sections: [
      {
        heading: "The 1280 x 720 standard",
        paragraphs: [
          "YouTube thumbnails use a 16:9 ratio, and 1280 x 720 pixels is the recommended size. YouTube accepts JPG, PNG and GIF thumbnails up to 2 MB, and the image should be at least 640 pixels wide. This preset resizes your picture to the standard so it fills the frame without black bars.",
        ],
      },
      {
        heading: "Making the thumbnail readable at small sizes",
        paragraphs: [
          "Most viewers see your thumbnail small, on a phone or in a sidebar, so what looks fine at full size can turn to mush. Design for the smallest view.",
        ],
        bullets: [
          "Use few words, in large, high-contrast letters.",
          "Keep faces large and expressive; avoid tiny details.",
          "Leave the bottom-right corner clear, where YouTube overlays the video length.",
          "Crop to 16:9 first so nothing important is trimmed or stretched.",
        ],
      },
      {
        heading: "Staying under the 2 MB limit",
        paragraphs: [
          "A 1280 x 720 JPG is normally far below 2 MB. If a PNG with lots of detail is too large, switch to JPG or use the target size option to land under the cap. Check the final image at full size before you upload it as a custom thumbnail.",
        ],
      },
    ],
    faqs: [
      {
        question: "What size is a YouTube thumbnail?",
        answer:
          "1280 x 720 pixels, 16:9, at least 640 pixels wide, as JPG, PNG or GIF under 2 MB.",
      },
      {
        question: "Why is my thumbnail rejected as too large?",
        answer:
          "It is over 2 MB. Save it as JPG, or use the target size option to reduce it.",
      },
      {
        question: "How do I stop black bars on my thumbnail?",
        answer:
          "Crop your image to 16:9 before resizing so it fills the frame exactly.",
      },
      {
        question: "Can I resize on my phone?",
        answer: "Yes. The tool works in mobile browsers and nothing is uploaded.",
      },
    ],
  },

  "resize-passport-photo": {
    sections: [
      {
        heading: "What 35 x 45 mm means in pixels",
        paragraphs: [
          "The preset on this page resizes your photo to 413 x 531 pixels, which is 35 x 45 mm at 300 pixels per inch. This is the common passport photo size used in India and many other countries. Some services use other formats, such as the 2x2 inch square, so always use the exact dimensions your application states.",
        ],
      },
      {
        heading: "Taking a photo that will be accepted",
        paragraphs: [
          "A perfectly sized file still fails if the photo does not meet the guidelines. Reviewers and automatic checks usually look at the same few things.",
        ],
        bullets: [
          "Plain light background, no shadows or patterns.",
          "Face centred, front-facing, eyes open and a neutral expression.",
          "No glare on glasses, no hat unless it is allowed for religious reasons, and no filters.",
          "A recent, sharp photo, not a photo of a printed picture.",
        ],
      },
      {
        heading: "Cropping and file size",
        paragraphs: [
          "Crop to the 7:9 ratio of the photo first so the head is centred with some space above, then apply the preset. Most online forms also limit the file to somewhere between 20 and 200 KB. A 413 x 531 JPG is usually well under 200 KB; if you need a smaller file, use the target size option and check the face at full zoom.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the passport photo size in pixels?",
        answer: "35 x 45 mm is 413 x 531 pixels at 300 DPI. Use the pixel size your form states if it differs.",
      },
      {
        question: "How do I make a passport photo from a selfie?",
        answer:
          "Use a plain background and even light, crop to the 35 x 45 ratio and resize. Check that the service accepts self-taken photos.",
      },
      {
        question: "What file size is allowed for a passport photo upload?",
        answer:
          "It varies, often between 20 and 200 KB. Use the target size option to land just under your limit.",
      },
      {
        question: "Will my photo be uploaded to a server?",
        answer: "No. The photo is resized in your browser.",
      },
    ],
  },

  "resize-aadhar-photo": {
    sections: [
      {
        heading: "The 35 x 35 mm Aadhaar preset",
        paragraphs: [
          "This preset resizes your photo to a square of 413 x 413 pixels, which is 35 x 35 mm at 300 DPI. Aadhaar-related services have their own rules, and different forms may state different dimensions, so treat the preset as a starting point and use the exact numbers on the page you are uploading to.",
        ],
      },
      {
        heading: "Getting a clean square crop",
        paragraphs: [
          "A square preset stretches a normal portrait photo unless you crop first. Crop so the head and shoulders fill the frame with the face centred, then resize.",
        ],
        bullets: [
          "Keep the face clear and unfiltered, with even light and no strong shadows.",
          "Do not enlarge a low-resolution selfie; start from the sharpest photo you have.",
          "Use JPG; convert HEIC photos from iPhones first.",
        ],
      },
      {
        heading: "Staying within size limits",
        paragraphs: [
          "Portals often cap the photo at tens to a few hundred kilobytes. Resizing already removes most of the weight; if you need more, use the target size option and aim a little below the limit, then open the result at 100% zoom to check the eyes and face edges. Aadhaar photos are sensitive, and everything here runs in your browser without uploading the file.",
        ],
      },
    ],
    faqs: [
      {
        question: "What size should an Aadhaar photo be?",
        answer:
          "It depends on the service. 35 x 35 mm, or 413 x 413 pixels at 300 DPI, is the preset here. Follow the dimensions stated on the page you upload to.",
      },
      {
        question: "Why is my Aadhaar photo rejected?",
        answer:
          "Common causes are the wrong dimensions or format, a file over the size cap, or a blurred or filtered face. Check each of these.",
      },
      {
        question: "How do I get the file under the size limit?",
        answer:
          "Resize first, then use the target size option with a figure slightly below the limit.",
      },
      {
        question: "Is it safe to use this for identity photos?",
        answer:
          "The photo is processed in your browser and is not uploaded to a server.",
      },
    ],
  },

  "jpg-to-webp": {
    sections: [
      {
        heading: "What you gain by converting JPG to WebP",
        paragraphs: [
          "WebP files are commonly 25 to 35 percent smaller than JPG at similar visible quality. For a site with many images that adds up to faster loading and lower bandwidth, which also helps page speed scores. WebP additionally supports transparency, though a JPG source has none to keep.",
        ],
      },
      {
        heading: "Choosing a quality setting",
        paragraphs: [
          "Converting one lossy file to another lossy file loses a little more detail, so do not go lower than you need. For web photos a quality of 75 to 85 normally looks the same as the JPG at a smaller size.",
        ],
        bullets: [
          "Start at 80, compare at 100% zoom, then lower in small steps.",
          "If the original JPG was already heavily compressed, use a higher quality so artifacts are not exaggerated.",
          "Keep the source JPGs; you can always re-export with different settings.",
        ],
      },
      {
        heading: "When to keep the JPG",
        paragraphs: [
          "JPG still wins for compatibility. Email, many upload forms, printing services and older software may not accept WebP. Use WebP for images on your own website and keep JPG for anything people will download, share or submit to a portal.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is WebP better than JPG?",
        answer:
          "For websites, usually yes: it is smaller at similar quality. For compatibility with forms and older software, JPG is safer.",
      },
      {
        question: "Will converting JPG to WebP reduce quality?",
        answer:
          "Slightly, because both are lossy. At quality 75 to 85 the difference is rarely visible.",
      },
      {
        question: "Can I convert many JPG files at once?",
        answer: "Yes. Add several files and download all the WebP results.",
      },
      {
        question: "Do all browsers display WebP?",
        answer:
          "All current major browsers do. Some older apps and upload forms do not, so check where the file will be used.",
      },
    ],
  },
};
