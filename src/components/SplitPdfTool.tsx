"use client";

import { useState } from "react";
import FileDrop from "./FileDrop";
import { extractPages, getPageCount } from "@/lib/pdf";
import { downloadBytes } from "@/lib/download";

export default function SplitPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<number | null>(null);
  const [ranges, setRanges] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFiles(files: File[]) {
    const pdf = files.find(
      (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf"),
    );
    if (!pdf) {
      setError("Please choose a PDF file.");
      return;
    }
    setError(null);
    try {
      const count = await getPageCount(pdf);
      setFile(pdf);
      setPages(count);
      setRanges(`1-${count}`);
    } catch {
      setError("Couldn't read that PDF.");
    }
  }

  function reset() {
    setFile(null);
    setPages(null);
    setRanges("");
    setError(null);
  }

  async function run() {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const bytes = await extractPages(file, ranges);
      const base = file.name.replace(/\.pdf$/i, "");
      downloadBytes(bytes, `${base}-pages.pdf`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't extract those pages.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {!file ? (
        <FileDrop
          accept="application/pdf"
          multiple={false}
          onFiles={onFiles}
          title="Drop a PDF here, or click to choose"
          hint="One PDF — then pick which pages to keep"
        />
      ) : (
        <div className="card flex items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink">{file.name}</p>
            <p className="text-xs text-muted">
              {pages} page{pages === 1 ? "" : "s"}
            </p>
          </div>
          <button onClick={reset} className="btn btn-ghost">
            Choose another
          </button>
        </div>
      )}

      {file && (
        <div>
          <label htmlFor="ranges" className="mb-2 block text-sm font-medium text-ink">
            Pages to keep
          </label>
          <input
            id="ranges"
            value={ranges}
            onChange={(e) => setRanges(e.target.value)}
            placeholder="e.g. 1-3, 5, 8-10"
            className="w-full rounded-lg border border-border-strong bg-surface px-3 py-2 text-sm text-ink outline-none transition focus:border-accent"
          />
          <p className="mt-1.5 text-xs text-muted">
            Ranges and single pages, separated by commas. The order you type is the
            order they appear.
          </p>
        </div>
      )}

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {file && (
        <div>
          <button
            onClick={run}
            disabled={busy || !ranges.trim()}
            className="btn btn-primary"
          >
            {busy ? "Extracting…" : "Extract pages & download"}
          </button>
        </div>
      )}
    </div>
  );
}
