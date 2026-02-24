"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

export const Footer = () => {
  return (
    <footer className="bg-structured-slate border-t border-section-divider overflow-hidden flex flex-col relative">
      <div className="container px-4 mx-auto max-w-[1100px] relative z-10">
        <div className="grid gap-12 py-16 md:grid-cols-12">
          <div className="md:col-span-4 flex flex-col items-start">
            <a href="#" className="inline-block h-12 md:h-14">
              <Image 
                src="/logo.png" 
                alt="Underpyne" 
                width={600} 
                height={160} 
                className="h-12 md:h-14 w-auto object-contain scale-[3] md:scale-[4.5] origin-left -ml-4 md:-ml-8 translate-y-[4px] md:translate-y-[8px]"
              />
            </a>
            <p className="text-sm text-muted-text mt-2 md:mt-3">Infrastructure for Scale.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-4">
            <div>
              <h4 className="text-sm font-semibold text-primary-text">Model</h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">Capabilities</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">Process</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">Snapshot</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-primary-text">Company</h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">About</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">Careers</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">Contact</a></li>
              </ul>
            </div>
            <div className="col-span-2">
              <h4 className="text-sm font-semibold text-primary-text">Stay Updated</h4>
              <p className="mt-2 text-sm text-muted-text">Get insights on scaling agency operations.</p>
              <div className="flex gap-2 mt-4">
                <Input type="email" placeholder="Enter your email" className="h-10 bg-infra-black border-border-divider rounded-md text-sm shadow-none" />
                <Button className="h-10 px-4 text-sm font-medium text-white bg-accent-highlight hover:bg-accent-core transition-colors rounded-md shadow-none">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between py-6 border-t sm:flex-row border-section-divider">
          <p className="text-sm text-muted-text">&copy; {new Date().getFullYear()} Underpyne. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="text-sm text-muted-text hover:text-primary-text transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-muted-text hover:text-primary-text transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Massive Faded Watermark */}
      <div className="w-full flex justify-center mt-8 pointer-events-none select-none">
        <span className="text-[16vw] font-bold leading-[0.75] tracking-tighter bg-gradient-to-b from-transparent to-primary-text/10 bg-clip-text text-transparent">
          UNDERPYNE
        </span>
      </div>
    </footer>
  );
};