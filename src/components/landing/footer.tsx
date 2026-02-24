"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export const Footer = () => {
  return (
    <footer className="relative bg-structured-slate border-t border-border-divider overflow-hidden">
      <div className="container relative z-10 px-4 mx-auto">
        <div className="grid gap-12 py-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3 className="text-xl font-bold tracking-tighter text-primary-text">UNDERPYNE</h3>
            <p className="mt-2 text-muted-text">Infrastructure for Scale.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-4">
            <div>
              <h4 className="font-semibold text-primary-text">Model</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">Capabilities</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">Process</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">Snapshot</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary-text">Company</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">About</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">Careers</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text transition-colors">Contact</a></li>
              </ul>
            </div>
            <div className="col-span-2">
              <h4 className="font-semibold text-primary-text">Stay Updated</h4>
              <p className="mt-2 text-sm text-muted-text">Get insights on scaling agency operations.</p>
              <div className="flex gap-2 mt-4">
                <Input type="email" placeholder="Enter your email" className="bg-infra-black border-border-divider h-10 focus-visible:ring-accent-highlight" />
                <Button size="sm" className="font-semibold text-white bg-accent-highlight hover:bg-accent-core transition-colors h-10">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between py-6 border-t sm:flex-row border-border-divider">
          <p className="text-sm text-muted-text">&copy; {new Date().getFullYear()} Underpyne. All rights reserved.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <a href="#" className="text-sm text-muted-text hover:text-primary-text transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-muted-text hover:text-primary-text transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Massive Background Text */}
      <div className="relative flex justify-center w-full mt-8 pointer-events-none select-none">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full text-center"
        >
          <h1 className="text-[16vw] font-black leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-t from-white/[0.1] to-white/[0.02]">
            UNDERPYNE
          </h1>
        </motion.div>
      </div>
    </footer>
  );
};