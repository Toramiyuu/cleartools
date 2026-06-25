"use client";

import { useState } from "react";
import FileDrop from "./FileDrop";
import { mergePdfs } from "@/lib/pdf";
import { downloadBytes } from "@/lib/download";

type Item = { id: string; file: File };

export default function MergePdfTool() {
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addFiles(files: File[]) {
    const pdfs = files.filter(
      (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf"),
    );
    if (!pdfs.length) {
      setError("Please choose PDF files.");
      return;
    }
    setError(null);
    setItems((prev) => [
      ...prev,
      ...pdfs.map((file, i) => ({ id: `${Date.now()}-${i}-${file.name}`, file })),
    ]);
  }

  function remove(id: string) {
    setItems((p) => p.filter((it) => it.id !== id));
  }

  function move(id: string, dir: -1 | 1) {
    setItems((p) => {
      const i = p.findIndex((it) => it.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= p.length) return p;
      const next = [...p];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  async function merge() {
    if (items.length < 2) {
      setError("Add at least two PDFs to merge.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const bytes = await mergePdfs(items.map((it) => it.file));
      downloadBytes(bytes, "merged.pdf");
    } catch {
      setError("Couldn't merge those files. Are they all valid PDFs?");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <FileDrop
        accept="application/pdf"
        onFiles={addFiles}
        title="Drop PDFs here, or click to choose"
        hint="Add two or more PDF files"
      />

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {items.length > 0 && (
        <ul className="flex flex-col gap-2">
          {items.map((it, i) => (
            <li key={it.id} className="card flex items-center gap-3 px-4 py-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-ink">
                {it.file.name}
              </span>
              <span className="shrink-0 text-xs text-muted">
                {(it.file.size / 1024).toFixed(0)} KB
              </span>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  onClick={() => move(it.id, -1)}
                  disabled={i === 0}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted enabled:hover:text-ink disabled:opacity-40"
                  aria-label="Move up"
                >
                  ↑
                </button>
                <button
                  onClick={() => move(it.id, 1)}
                  disabled={i === items.length - 1}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted enabled:hover:text-ink disabled:opacity-40"
                  aria-label="Move down"
                >
                  ↓
                </button>
                <button
                  onClick={() => remove(it.id)}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted hover:text-red-600"
                  aria-label="Remove"
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center gap-3">
        <button
          onClick={merge}
          disabled={busy || items.length < 2}
          className="btn btn-primary"
        >
          {busy
            ? "Merging…"
            : `Merge ${items.length || ""} PDF${items.length === 1 ? "" : "s"} & download`}
        </button>
        {items.length > 0 && (
          <button onClick={() => setItems([])} className="btn btn-ghost">
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
