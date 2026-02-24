"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-infra-black/90 backdrop-blur-md border-b border-section-divider" : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4 max-w-[1200px]">
        <a href="#" className="text-lg font-bold tracking-tight text-primary-text">
          UNDERPYNE
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-text">
          <a href="#capabilities" className="transition-colors hover:text-primary-text">Capabilities</a>
          <a href="#model" className="transition-colors hover:text-primary-text">Model</a>
          <a href="#process" className="transition-colors hover:text-primary-text">Process</a>
          <a href="#snapshot" className="transition-colors hover:text-primary-text">Snapshot</a>
        </nav>
        <Button 
          className="h-9 px-4 text-sm font-medium text-primary-text bg-structured-slate border border-border-divider hover:bg-layer-bg transition-colors rounded-md shadow-none"
        >
          Request Assessment
        </Button>
      </div>
    </header>
  );
};