"use client";

import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { InfrastructureConsole } from "./infrastructure-console";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";

// Dynamically import Spline with SSR disabled to prevent hydration/window errors
const Spline = dynamic(() => import('@splinetool/react-spline'), { 
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-infra-black" />
});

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
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-infra-black text-primary-text">
      
      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0 opacity-90 pointer-events-none">
        <Spline scene="https://prod.spline.design/EIE5YLWR8vTLMmEZ/scene.splinecode" />
      </div>

      {/* Dark overlays to blend Spline with the dark theme and ensure text readability */}
      <div className="absolute inset-0 z-0 bg-infra-black/40 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-infra-black/10 via-infra-black/60 to-infra-black pointer-events-none" />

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
      </motion.div>

      {/* Subtle Radial Depth (No visible circle, just atmospheric depth) */}
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[rgba(58,92,204,0.08)] blur-[200px] rounded-full pointer-events-none z-0" />
      
      <div className="relative z-10 flex flex-col items-center w-full max-w-[1100px] px-4 mx-auto text-center pt-[140px]">
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate="visible"
          className="text-[12px] tracking-[0.2em] uppercase text-[#7E8794] mb-[20px] font-medium"
        >
          Scale. Deliver. Repeat.
        </motion.div>

        <motion.h1
          variants={fadeUp(0)}
          initial="hidden"
          animate="visible"
          className="text-[42px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-semibold leading-[1.05] tracking-[-0.025em] text-primary-text w-full"
        >
          Infrastructure for Scale.
        </motion.h1>
        
        <motion.p
          variants={fadeUp(0.1)}
          initial="hidden"
          animate="visible"
          className="max-w-[700px] mt-7 text-[18px] text-secondary-text"
        >
          AI-powered backend systems that increase delivery capacity without increasing headcount.
        </motion.p>
        
        <motion.div
          variants={fadeUp(0.2)}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center gap-[18px] mt-10 w-full sm:w-auto"
        >
          <Button className="w-full sm:w-auto h-auto py-[16px] px-[28px] text-[15px] font-medium text-white bg-accent-highlight hover:bg-accent-core transition-colors duration-[180ms] ease-in-out rounded-[8px] shadow-none border-none">
            Request Infrastructure Assessment
          </Button>
          <Button variant="outline" className="w-full sm:w-auto h-auto py-[16px] px-[28px] text-[15px] font-medium text-[#E2E8F0] bg-transparent border border-[#2C3647] hover:border-[#3A4659] hover:bg-[#141C2B] transition-colors duration-[180ms] ease-in-out rounded-[8px] shadow-none">
            Expand Your Capacity
          </Button>
        </motion.div>
        
        <div className="w-full mt-12">
          <InfrastructureConsole />
        </div>
      </div>
    </section>
  );
};