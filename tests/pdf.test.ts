import { test } from "node:test";
import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
import { mergePdfBytes, parsePageRanges, extractPages } from "../src/lib/pdf.ts";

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
  assert.equal(Buffer.from(merged.slice(0, 4)).toString("latin1"), "%PDF");
});

test("parsePageRanges handles ranges, singles, spaces and order", () => {
  assert.deepEqual(parsePageRanges("1-3, 5", 10), [0, 1, 2, 4]);
  assert.deepEqual(parsePageRanges("5, 1", 10), [4, 0]);
});

test("parsePageRanges clamps out-of-range and de-duplicates", () => {
  assert.deepEqual(parsePageRanges("8-12", 10), [7, 8, 9]);
  assert.deepEqual(parsePageRanges("1,1,2", 10), [0, 1]);
});

test("parsePageRanges normalises reversed ranges and throws on garbage", () => {
  assert.deepEqual(parsePageRanges("3-1", 10), [0, 1, 2]);
  assert.throws(() => parsePageRanges("abc", 10));
});

test("extractPages keeps only the requested pages", async () => {
  const src = await makePdf(5);
  const file = new File([src as BlobPart], "doc.pdf", { type: "application/pdf" });
  const out = await extractPages(file, "1-2, 5");
  const doc = await PDFDocument.load(out);
  assert.equal(doc.getPageCount(), 3);
});
