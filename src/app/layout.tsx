import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const DESCRIPTION =
  "Fast, free tools for PDFs and images that run entirely in your browser. Your files never leave your device — nothing is uploaded to a server.";

export const metadata: Metadata = {
  metadataBase: new URL("https://cleartools-three.vercel.app"),
  title: {
    default: "ClearTools — Private file tools that never upload",
    template: "%s | ClearTools",
  },
  description: DESCRIPTION,
  keywords: [
    "merge pdf",
    "split pdf",
    "images to pdf",
    "private pdf tools",
    "in-browser pdf",
    "no upload pdf",
  ],
  openGraph: {
    title: "ClearTools — Private file tools that never upload",
    description: DESCRIPTION,
    url: "/",
    siteName: "ClearTools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClearTools — Private file tools that never upload",
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
