import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import SplitPdfTool from "@/components/SplitPdfTool";

export const metadata: Metadata = {
  title: "Split PDF — extract pages, free & private",
  description:
    "Pull specific pages out of a PDF into a new file — 100% in your browser. Your PDF is never uploaded to a server.",
};

export default function SplitPdfPage() {
  return (
    <ToolShell
      title="Split PDF"
      description="Open a PDF and extract just the pages you need into a new file."
    >
      <SplitPdfTool />
    </ToolShell>
  );
}
