# ClearTools

**Private file tools that never upload.** Fast, free utilities for PDFs and images that run entirely in your browser — your files never touch a server, because there isn't one.

The third project in the family (after PitchPilot and TutorPilot), but deliberately **no AI / no API key**: everything is deterministic code, so there's zero per-use cost, nothing to bill, and the tools work offline.

## Tools (v1)

- **Merge PDF** (`/merge-pdf`) — drop PDFs, reorder, download one merged file.
- **Images → PDF** (`/images-to-pdf`) — combine PNG/JPG images into a single PDF.
- _Coming soon:_ Split PDF, Compress Image.

All processing happens client-side via [`pdf-lib`](https://pdf-lib.js.org/) and the browser's File API. No upload, no account, no cost.

## Why this is a good no-AI project

- **Privacy is the pitch** — people are (rightly) nervous uploading contracts/IDs to random sites. "It never leaves your device" is a real differentiator.
- **Correct by construction** — deterministic code, no hallucinated output.
- **Free to run** — no server, no API key; deploys as static + serverless on Vercel for ~$0.
- **SEO-friendly** — each tool is its own route with its own metadata (`/merge-pdf`, etc.).

## Tech

- **Next.js 15** (App Router, `src/`, TypeScript) · **React 19** · **Tailwind v4**
- **`pdf-lib`** for in-browser PDF creation/merging
- Tool pages are server components (for per-page SEO) that render `"use client"` tool widgets.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # node:test unit tests for the PDF merge logic
npm run build    # production build (lint + types)
```

## Map

```
src/
  app/
    layout.tsx                 Fonts + metadata
    page.tsx                   Home: hero + tool grid + "why"
    globals.css                Tailwind v4 + clean utility palette
    merge-pdf/page.tsx         Server page (metadata) → <MergePdfTool/>
    images-to-pdf/page.tsx     Server page (metadata) → <ImagesToPdfTool/>
  components/
    Nav / Footer / PrivacyBadge / ToolShell / icons
    FileDrop.tsx               Drag-and-drop file input (client)
    MergePdfTool.tsx           Merge UI (client)
    ImagesToPdfTool.tsx        Images→PDF UI (client)
  lib/
    pdf.ts                     mergePdfBytes / mergePdfs / imagesToPdf (pdf-lib)
    download.ts                downloadBytes() — trigger a browser download
    tools.ts                   Tool registry for the home grid
tests/
    pdf.test.ts                node:test — merge sums page counts, valid PDF
```

## Roadmap

- More client-side tools (split PDF, rotate/delete pages, image resize/compress/convert).
- Light monetization once there's traffic: a "Pro" tier (batch processing, larger files) or unobtrusive support/donations — no paywall on the basics.
