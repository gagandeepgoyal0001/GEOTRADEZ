import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/layout/CommandPalette";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Crafting Table — Create. Sell. Discover. Build the Future.",
  description:
    "The world's first AI-powered creator marketplace combining ecommerce, creativity, collaboration, and intelligent tools into one ecosystem.",
  keywords: [
    "AI marketplace",
    "creator economy",
    "digital products",
    "AI tools",
    "creative collaboration",
    "ecommerce",
  ],
  openGraph: {
    title: "Crafting Table",
    description:
      "Create. Sell. Discover. Build the Future. The AI-powered creator marketplace.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
        <CommandPalette />
      </body>
    </html>
  );
}
