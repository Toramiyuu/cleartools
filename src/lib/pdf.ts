import { PDFDocument } from "pdf-lib";

/**
 * Merge several PDFs (as raw bytes) into one, in order.
 * Pure pdf-lib — runs identically in the browser and in Node (so it's testable).
 */
export async function mergePdfBytes(
  buffers: (ArrayBuffer | Uint8Array)[],
): Promise<Uint8Array> {
  const out = await PDFDocument.create();
  for (const buf of buffers) {
    const src = await PDFDocument.load(buf);
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach((p) => out.addPage(p));
  }
  return out.save();
}

/** Merge a list of PDF Files (browser) into one PDF's bytes. */
export async function mergePdfs(files: File[]): Promise<Uint8Array> {
  const buffers = await Promise.all(files.map((f) => f.arrayBuffer()));
  return mergePdfBytes(buffers);
}

/**
 * Combine images (PNG/JPG Files) into a single PDF — one image per page,
 * each page sized to its image. Runs entirely in the browser.
 */
export async function imagesToPdf(files: File[]): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const isPng =
      file.type.includes("png") || file.name.toLowerCase().endsWith(".png");
    const img = isPng ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
    const page = doc.addPage([img.width, img.height]);
    page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
  }
  return doc.save();
}

/**
 * Parse a page-selection string like "1-3, 5, 8-10" into a list of 0-based
 * page indices, clamped to `total`, de-duplicated, in the order given.
 * Throws on input it can't understand. Pure — unit-testable.
 */
export function parsePageRanges(input: string, total: number): number[] {
  const out: number[] = [];
  const seen = new Set<number>();
  const add = (oneBased: number) => {
    const idx = oneBased - 1;
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx);
      out.push(idx);
    }
  };

  for (const part of input.split(",")) {
    const p = part.trim();
    if (!p) continue;
    const range = p.match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) {
      let a = parseInt(range[1], 10);
      let b = parseInt(range[2], 10);
      if (a > b) [a, b] = [b, a];
      for (let n = a; n <= b; n++) add(n);
    } else if (/^\d+$/.test(p)) {
      add(parseInt(p, 10));
    } else {
      throw new Error(`Couldn't understand "${p}". Use pages like 1-3, 5, 8.`);
    }
  }
  return out;
}

/** Read a PDF File's page count (browser). */
export async function getPageCount(file: File): Promise<number> {
  const doc = await PDFDocument.load(await file.arrayBuffer());
  return doc.getPageCount();
}

/** Extract the given page selection from a PDF File into a new PDF's bytes. */
export async function extractPages(
  file: File,
  ranges: string,
): Promise<Uint8Array> {
  const src = await PDFDocument.load(await file.arrayBuffer());
  const indices = parsePageRanges(ranges, src.getPageCount());
  if (!indices.length) {
    throw new Error("No valid pages selected for this document.");
  }
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, indices);
  copied.forEach((p) => out.addPage(p));
  return out.save();
}
