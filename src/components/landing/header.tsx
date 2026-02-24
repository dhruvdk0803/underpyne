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
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
        scrolled ? "bg-infra-black/80 backdrop-blur-sm" : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex items-center justify-between h-20 px-4">
        <a href="#" className="text-xl font-bold tracking-tighter text-primary-text">
          UNDERPYNE
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-text">
          <a href="#capabilities" className="hover:text-primary-text transition-colors">Capabilities</a>
          <a href="#model" className="hover:text-primary-text transition-colors">Model</a>
          <a href="#process" className="hover:text-primary-text transition-colors">Process</a>
          <a href="#snapshot" className="hover:text-primary-text transition-colors">Snapshot</a>
        </nav>
        <Button size="sm" className="font-semibold text-white bg-cta-gradient hover:opacity-90 transition-opacity">
          Request Assessment
        </Button>
      </div>
    </header>
  );
};