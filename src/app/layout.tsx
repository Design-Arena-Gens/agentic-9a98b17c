import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amruthsai Studio",
  description: "Introduction video and portfolio for Amruthsai Studio.",
  metadataBase: new URL("https://agentic-9a98b17c.vercel.app"),
  openGraph: {
    title: "Amruthsai Studio",
    description: "Get to know Amruthsai Studio in our intro video.",
    url: "/",
    siteName: "Amruthsai Studio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1515603403036-bf0f9c3c353e?w=1200&q=80&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Amruthsai Studio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amruthsai Studio",
    description: "Get to know Amruthsai Studio in our intro video.",
    images: [
      "https://images.unsplash.com/photo-1515603403036-bf0f9c3c353e?w=1200&q=80&auto=format&fit=crop",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
