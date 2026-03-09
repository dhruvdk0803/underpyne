import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { FloatingDiagnosticBar } from "@/components/floating-diagnostic-bar";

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
        {children}
        <FloatingDiagnosticBar />
      </body>
    </html>
  );
}