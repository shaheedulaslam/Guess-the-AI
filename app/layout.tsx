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
  title: "Guess the AI | Can You Tell AI From Reality?",
  description: "Test your perception in this fast-paced game. Can you distinguish between AI-generated art and real photography?",
  keywords: ["AI vs Real", "Guess the AI", "Generative Art Game", "AI Perception Test"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col selection:bg-primary/30 selection:text-primary">
        {children}
      </body>
    </html>
  );
}
