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
