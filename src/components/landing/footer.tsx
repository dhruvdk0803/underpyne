"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export const Footer = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error("Form submission error", error);
    }
  };

  return (
    <footer className="bg-structured-slate border-t border-section-divider overflow-hidden flex flex-col relative">
      <div className="container px-4 mx-auto max-w-[1100px] relative z-10">
        <div className="grid gap-12 py-16 md:grid-cols-12">
          <div className="md:col-span-4 flex flex-col items-start">
            <Link href="/" className="text-2xl font-semibold tracking-tight text-primary-text mb-2">
              Underpyne
            </Link>
            <p className="text-sm text-muted-text">Infrastructure for Scale.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-4">
            <div>
              <h4 className="text-sm font-semibold text-primary-text">Model</h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li><Link href="/architecture" className="text-muted-text hover:text-primary-text transition-colors">Architecture</Link></li>
                <li><Link href="/pods" className="text-muted-text hover:text-primary-text transition-colors">Pods</Link></li>
                <li><Link href="/practice" className="text-muted-text hover:text-primary-text transition-colors">Practice</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-primary-text">Company</h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li><Link href="/about" className="text-muted-text hover:text-primary-text transition-colors">About</Link></li>
                <li><Link href="/insights" className="text-muted-text hover:text-primary-text transition-colors">Insights</Link></li>
                <li><Link href="/partners" className="text-muted-text hover:text-primary-text transition-colors">Partners</Link></li>
                <li><Link href="/security" className="text-muted-text hover:text-primary-text transition-colors">Security</Link></li>
                <li><Link href="/contact" className="text-muted-text hover:text-primary-text transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div className="col-span-2">
              <h4 className="text-sm font-semibold text-primary-text">Stay Updated</h4>
              <p className="mt-2 text-sm text-muted-text">Get insights on scaling agency operations.</p>
              
              {isSubmitted ? (
                <p className="mt-4 text-sm text-primary-text font-medium">
                  Thank you. Your message has been received. Our team will review your request and respond shortly.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="flex gap-2 mt-4">
                  {/* Web3Forms Hidden Fields */}
                  <input type="hidden" name="access_key" value="1610bec9-a47c-4f1c-a4c5-6b1df6eb28c7" />
                  <input type="checkbox" name="botcheck" style={{ display: 'none' }} />
                  <input type="hidden" name="page_source" value="footer-newsletter" />
                  <input type="hidden" name="name" value="Newsletter Subscriber" />
                  <input type="hidden" name="message" value="Newsletter Subscription" />

                  <Input type="email" name="email" required placeholder="Enter your email" className="h-10 bg-infra-black border-border-divider rounded-md text-sm shadow-none" />
                  <Button type="submit" className="h-10 px-4 text-sm font-medium text-white bg-accent-highlight hover:bg-accent-core transition-colors rounded-md shadow-none">
                    Subscribe
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between py-6 border-t sm:flex-row border-section-divider">
          <p className="text-sm text-muted-text">&copy; {new Date().getFullYear()} Underpyne. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 sm:mt-0">
            <Link href="/privacy" className="text-sm text-muted-text hover:text-primary-text transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-sm text-muted-text hover:text-primary-text transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="text-sm text-muted-text hover:text-primary-text transition-colors">Cookie Policy</Link>
            <Link href="/disclaimer" className="text-sm text-muted-text hover:text-primary-text transition-colors">Website Disclaimer</Link>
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