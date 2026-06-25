import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import MergePdfTool from "@/components/MergePdfTool";

export const metadata: Metadata = {
  title: "Merge PDF — free, private, in your browser | ClearTools",
  description:
    "Combine multiple PDF files into one — 100% in your browser. Your PDFs are never uploaded to a server.",
};

export default function MergePdfPage() {
  return (
    <ToolShell
      title="Merge PDF"
      description="Combine several PDFs into a single file, in the order you choose."
    >
      <MergePdfTool />
    </ToolShell>
  );
}
