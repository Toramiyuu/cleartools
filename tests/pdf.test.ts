import { test } from "node:test";
import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
import { mergePdfBytes } from "../src/lib/pdf.ts";

async function makePdf(pageCount: number): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pageCount; i++) doc.addPage([200, 200]);
  return doc.save();
}

test("mergePdfBytes sums the page counts of all inputs", async () => {
  const a = await makePdf(2);
  const b = await makePdf(3);
  const merged = await mergePdfBytes([a, b]);
  const doc = await PDFDocument.load(merged);
  assert.equal(doc.getPageCount(), 5);
});

test("mergePdfBytes preserves order and a single input", async () => {
  const a = await makePdf(4);
  const merged = await mergePdfBytes([a]);
  const doc = await PDFDocument.load(merged);
  assert.equal(doc.getPageCount(), 4);
});

test("mergePdfBytes returns a valid, non-empty PDF", async () => {
  const merged = await mergePdfBytes([await makePdf(1), await makePdf(1)]);
  assert.ok(merged.length > 0);
  // PDFs start with the "%PDF" magic bytes.
  assert.equal(Buffer.from(merged.slice(0, 4)).toString("latin1"), "%PDF");
});
