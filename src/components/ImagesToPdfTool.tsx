"use client";

import { useState } from "react";
import FileDrop from "./FileDrop";
import { imagesToPdf } from "@/lib/pdf";
import { downloadBytes } from "@/lib/download";

type Item = { id: string; file: File; url: string };

export default function ImagesToPdfTool() {
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addFiles(files: File[]) {
    const imgs = files.filter(
      (f) =>
        f.type === "image/png" ||
        f.type === "image/jpeg" ||
        /\.(png|jpe?g)$/i.test(f.name),
    );
    if (!imgs.length) {
      setError("Please choose PNG or JPG images.");
      return;
    }
    setError(null);
    setItems((prev) => [
      ...prev,
      ...imgs.map((file, i) => ({
        id: `${Date.now()}-${i}-${file.name}`,
        file,
        url: URL.createObjectURL(file),
      })),
    ]);
  }

  function remove(id: string) {
    setItems((p) => {
      const it = p.find((x) => x.id === id);
      if (it) URL.revokeObjectURL(it.url);
      return p.filter((x) => x.id !== id);
    });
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

  async function build() {
    if (!items.length) {
      setError("Add at least one image.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const bytes = await imagesToPdf(items.map((it) => it.file));
      downloadBytes(bytes, "images.pdf");
    } catch {
      setError("Couldn't build the PDF. Please use PNG or JPG images.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <FileDrop
        accept="image/png,image/jpeg"
        onFiles={addFiles}
        title="Drop images here, or click to choose"
        hint="PNG or JPG · combined into one PDF, in order"
      />

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {items.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.id} className="card overflow-hidden">
              <div className="relative aspect-[4/3] bg-surface-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={it.url}
                  alt={it.file.name}
                  className="h-full w-full object-contain"
                />
                <span className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white">
                  {i + 1}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="min-w-0 flex-1 truncate text-xs text-ink">
                  {it.file.name}
                </span>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => move(it.id, -1)}
                    disabled={i === 0}
                    className="rounded border border-border px-1.5 py-0.5 text-xs text-muted enabled:hover:text-ink disabled:opacity-40"
                    aria-label="Move earlier"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => move(it.id, 1)}
                    disabled={i === items.length - 1}
                    className="rounded border border-border px-1.5 py-0.5 text-xs text-muted enabled:hover:text-ink disabled:opacity-40"
                    aria-label="Move later"
                  >
                    →
                  </button>
                  <button
                    onClick={() => remove(it.id)}
                    className="rounded border border-border px-1.5 py-0.5 text-xs text-muted hover:text-red-600"
                    aria-label="Remove"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center gap-3">
        <button
          onClick={build}
          disabled={busy || !items.length}
          className="btn btn-primary"
        >
          {busy ? "Building…" : "Create PDF & download"}
        </button>
        {items.length > 0 && (
          <button
            onClick={() => {
              items.forEach((it) => URL.revokeObjectURL(it.url));
              setItems([]);
            }}
            className="btn btn-ghost"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
