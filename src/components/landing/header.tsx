"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Architecture", href: "/architecture" },
    { name: "Pods", href: "/pods" },
    { name: "Practice", href: "/practice" },
    { name: "Insights", href: "/insights" },
    { name: "Partners", href: "/partners" },
    { name: "Security", href: "/security" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-infra-black/30 backdrop-blur-2xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
      <div className="container mx-auto flex items-center justify-between h-20 px-4 max-w-[1200px]">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2.5 md:gap-3 shrink-0">
          <Image 
            src="/logo-mark.png" 
            alt="Underpyne Mark" 
            width={36} 
            height={36} 
            className="w-7 h-7 md:w-8 md:h-8 object-contain shrink-0"
            priority
          />
          <div className="w-[110px] md:w-[140px] flex items-center">
            <Image 
              src="/logo.png" 
              alt="Underpyne" 
              width={200} 
              height={50} 
              className="w-full h-auto object-contain object-left"
              priority
            />
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-muted-text">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="transition-colors hover:text-primary-text">
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block shrink-0">
          <Link href="/assessment">
            <Button 
              variant="outline"
              className="h-9 px-4 text-xs font-medium text-primary-text bg-transparent border-border-divider hover:bg-structured-slate transition-colors rounded-md shadow-none"
            >
              Request Assessment
            </Button>
          </Link>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="md:hidden flex items-center shrink-0">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary-text hover:bg-structured-slate hover:text-white">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-infra-black border-l border-border-divider p-6 w-[300px] sm:w-[350px]">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-8 mt-12">
                <nav className="flex flex-col gap-6 text-base font-medium text-muted-text">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.name} 
                      href={link.href} 
                      onClick={() => setIsOpen(false)}
                      className="transition-colors hover:text-primary-text"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
                <div className="pt-6 border-t border-border-divider">
                  <Link href="/assessment" onClick={() => setIsOpen(false)}>
                    <Button 
                      className="w-full h-11 text-sm font-medium text-white bg-accent-highlight hover:bg-accent-core transition-colors rounded-md shadow-none border-none"
                    >
                      Request Assessment
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};