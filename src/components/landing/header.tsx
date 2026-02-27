"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-infra-black/30 backdrop-blur-2xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
      <div className="container mx-auto flex items-center justify-between h-20 px-4 max-w-[1200px]">
        <Link href="/" className="flex items-center h-full">
          <Image 
            src="/logo.png" 
            alt="Underpyne" 
            width={600} 
            height={160} 
            className="h-12 md:h-14 w-auto object-contain scale-[3] md:scale-[4.5] origin-left -ml-4 md:-ml-8 translate-y-[4px] md:translate-y-[8px]"
            priority
          />
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-text">
          <Link href="/architecture" className="transition-colors hover:text-primary-text">Architecture</Link>
          <Link href="/pods" className="transition-colors hover:text-primary-text">Pods</Link>
          <Link href="/#capabilities" className="transition-colors hover:text-primary-text">Capabilities</Link>
          <Link href="/#model" className="transition-colors hover:text-primary-text">Model</Link>
          <Link href="/#process" className="transition-colors hover:text-primary-text">Process</Link>
        </nav>
        <Link href="/assessment">
          <Button 
            variant="outline"
            className="h-9 px-4 text-xs font-medium text-primary-text bg-transparent border-border-divider hover:bg-structured-slate transition-colors rounded-md shadow-none"
          >
            Request Assessment
          </Button>
        </Link>
      </div>
    </header>
  );
};