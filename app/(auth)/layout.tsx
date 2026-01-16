import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { Providers } from "../providers";
import { Toaster } from "@/components/ui/sonner";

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
    "Welcome to WhisperBox — send and receive anonymous messages. Honest, private, and real.",
  openGraph: {
    title: "WhisperBox",
    description:
      "Welcome to WhisperBox — send and receive anonymous messages. Honest, private, and real.",
    siteName: "WhisperBox",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WhisperBox - Anonymous Messaging",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WhisperBox",
    description:
      "Welcome to WhisperBox — send and receive anonymous messages. Honest, private, and real.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}
      >
        <Providers>
          <main className="min-h-screen flex justify-center items-center ">
            {children}
            <Toaster />
          </main>
        </Providers>
      </body>
    </html>
  );
}
