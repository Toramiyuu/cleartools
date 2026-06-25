export type Tool = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: "live" | "soon";
};

export const TOOLS: Tool[] = [
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    tagline: "Combine PDFs into one file",
    description:
      "Drop in your PDFs, arrange them in any order, and download a single merged file — without uploading anything.",
    status: "live",
  },
  {
    slug: "images-to-pdf",
    name: "Images → PDF",
    tagline: "Turn images into a PDF",
    description:
      "Combine PNGs and JPGs into one tidy PDF, in the order you choose. Everything stays on your device.",
    status: "live",
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    tagline: "Extract the pages you need",
    description:
      "Open a PDF and pull out just the pages you want — e.g. 1-3, 5, 8 — into a new file. Nothing is uploaded.",
    status: "live",
  },
  {
    slug: "compress-image",
    name: "Compress Image",
    tagline: "Shrink images in your browser",
    description:
      "Reduce image file size with a quality slider — no quality guesswork, no upload. Coming soon.",
    status: "soon",
  },
];

export const LIVE_TOOLS = TOOLS.filter((t) => t.status === "live");
