import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CN Square — Stationery & Art Supplies | Mong Kok, Hong Kong",
  description:
    "CN Square is a well-regarded stationery and art supply store at 503 Nathan Road, Mong Kok. Fine art supplies, school stationery, and office equipment. Open daily 10:00 AM – 10:00 PM.",
  keywords: [
    "CN Square",
    "stationery Hong Kong",
    "art supplies Mong Kok",
    "school stationery",
    "office equipment",
    "Nathan Road",
    "Mong Kok stationery shop",
  ],
  authors: [{ name: "CN Square" }],
  openGraph: {
    title: "CN Square — Stationery & Art Supplies | Mong Kok",
    description:
      "Fine art supplies, school stationery, and office equipment at 503 Nathan Road, Mong Kok. Open daily 10:00 AM – 10:00 PM.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CN Square — Stationery & Art Supplies | Mong Kok",
    description:
      "Fine art supplies, school stationery, and office equipment at 503 Nathan Road, Mong Kok.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
