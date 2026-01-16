import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "../providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"), // change later to your real domain
  title: "WhisperBox",
  description:
    "WhisperBox lets people send you anonymous messages — honest, private, and real.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "WhisperBox",
    description:
      "Receive anonymous messages with WhisperBox. Speak freely. Stay private.",
    siteName: "WhisperBox",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WhisperBox",
    description:
      "Receive anonymous messages with WhisperBox. Speak freely. Stay private.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          <Navbar />
          <main className="min-h-[85vh] max-w-6xl mx-auto">{children}</main>
          <Footer />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}