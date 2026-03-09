"use client";

import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import Link from "next/link";

export const Hero = () => {
  const { scrollY } = useScroll();
  
  // Background moves at 0.95x speed (translates down by 0.05x as user scrolls down)
  const backgroundY = useTransform(scrollY, (val) => val * 0.05);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable effect on mobile devices
    if (window.innerWidth < 768) return;

    const updateMousePosition = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      // Calculate mouse position relative to the grid container
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      containerRef.current.style.setProperty("--mouse-x", `${x}px`);
      containerRef.current.style.setProperty("--mouse-y", `${y}px`);
    };

    window.addEventListener("mousemove", updateMousePosition);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
    };
  }, []);

  const fadeUp = (delay: number) => ({
    hidden: { opacity: 0, y: 12 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, delay, ease: "easeOut" as const } 
    }
  });

  return (
    <section className="relative flex items-center justify-center min-h-[75vh] md:min-h-[85vh] overflow-hidden bg-infra-black text-primary-text pt-[120px] md:pt-[180px] pb-[80px] md:pb-[100px]">
      
      {/* Parallax Background Container (Grid) */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        {/* Grid Container with Center Fade Mask */}
        <div
          ref={containerRef}
          className="absolute inset-0 w-full h-full"
          style={{
            // Fades out the grid in the center where the text is
            maskImage: 'radial-gradient(ellipse 800px 500px at 50% 50%, rgba(0,0,0,0.1) 0%, rgba(0,0,0,1) 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 800px 500px at 50% 50%, rgba(0,0,0,0.1) 0%, rgba(0,0,0,1) 100%)',
          }}
        >
          {/* Base Faint Grid */}
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
              backgroundPosition: 'center center'
            }}
          />

          {/* Cursor Highlight Grid */}
          <div
            className="absolute inset-0 w-full h-full hidden md:block"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
              backgroundPosition: 'center center',
              // Masks this brighter grid to only show in a circle around the cursor
              maskImage: `radial-gradient(300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), black, transparent)`,
              WebkitMaskImage: `radial-gradient(300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), black, transparent)`,
            }}
          />
        </div>

        {/* 2. Highlight Grid Center */}
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ background: 'radial-gradient(circle at center, rgba(255,255,255,0.04), transparent 60%)' }}
        />

        {/* 3. Subtle Data Flow Animation */}
        <div 
          className="absolute inset-0 w-[120%] -left-[10%] h-full pointer-events-none opacity-[0.05] animate-grid-flow"
          style={{
            backgroundImage: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.8) 15%, transparent 30%, transparent 60%, rgba(255,255,255,0.8) 75%, transparent 90%)',
            backgroundSize: '100% 100%'
          }}
        />
      </motion.div>

      {/* 1. Radial Infrastructure Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(78,110,242,0.15) 0%, rgba(78,110,242,0.05) 40%, transparent 70%)',
          filter: 'blur(60px)'
        }}
      />
      
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-[1100px] px-4 mx-auto text-center">
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate="visible"
          className="text-[12px] tracking-[0.2em] uppercase text-[#7E8794] mb-[20px] font-medium"
        >
          Scale. Deliver. Repeat.
        </motion.div>

        {/* 4. Improve Headline Depth */}
        <motion.h1
          variants={fadeUp(0)}
          initial="hidden"
          animate="visible"
          className="text-[42px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-semibold leading-[1.05] tracking-[-0.025em] text-primary-text w-full mt-0 mb-[24px]"
          style={{ textShadow: '0 0 30px rgba(78,110,242,0.15)' }}
        >
          Infrastructure for Scale.
        </motion.h1>
        
        <motion.p
          variants={fadeUp(0.1)}
          initial="hidden"
          animate="visible"
          className="max-w-[700px] text-[18px] text-secondary-text mb-[32px]"
        >
          AI-powered backend systems that increase delivery capacity without increasing headcount.
        </motion.p>
        
        <motion.div
          variants={fadeUp(0.2)}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center justify-center gap-[16px] mb-[36px] w-full sm:w-auto"
        >
          <Link href="/assessment" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto h-auto py-[16px] px-[28px] text-[15px] font-medium text-white bg-accent-highlight hover:bg-accent-core transition-colors duration-[180ms] ease-in-out rounded-[8px] shadow-none border-none">
              Request Infrastructure Assessment
            </Button>
          </Link>
          <Link href="/contact" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto h-auto py-[16px] px-[28px] text-[15px] font-medium text-[#E2E8F0] bg-transparent border border-[#2C3647] hover:border-[#3A4659] hover:bg-[#141C2B] transition-colors duration-[180ms] ease-in-out rounded-[8px] shadow-none">
              Expand Your Capacity
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};