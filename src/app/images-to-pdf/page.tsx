import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import ImagesToPdfTool from "@/components/ImagesToPdfTool";

export const metadata: Metadata = {
  title: "Images to PDF — free, private, in your browser | ClearTools",
  description:
    "Combine PNG and JPG images into one PDF — 100% in your browser. Nothing is uploaded to a server.",
};

export default function ImagesToPdfPage() {
  return (
    <ToolShell
      title="Images → PDF"
      description="Combine PNG and JPG images into a single PDF, in the order you choose."
    >
      <ImagesToPdfTool />
    </ToolShell>
  );
}
