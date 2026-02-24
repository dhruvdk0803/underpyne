import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Underpyne - Infrastructure for Scale",
  description: "AI-powered backend systems that increase delivery capacity without increasing headcount.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          geistSans.variable,
          "antialiased font-sans bg-infra-black text-primary-text relative min-h-screen"
        )}
      >
        {/* Global Structural Grid Motif (2% opacity) */}
        <div className="pointer-events-none fixed inset-0 z-0 w-full h-full bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}