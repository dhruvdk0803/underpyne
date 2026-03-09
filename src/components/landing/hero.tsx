"use client";

import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import Link from "next/link";

export const Hero = () => {
  const { scrollY } = useScroll();
  
  // Subtle parallax for the background elements
  const backgroundY = useTransform(scrollY, (val) => val * 0.15);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const fadeUp = (delay: number): Variants => ({
    hidden: { opacity: 0, y: 16 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const } 
    }
  });

  return (
    <section className="relative flex items-center justify-center min-h-[75vh] md:min-h-[85vh] overflow-hidden bg-[#05070A] text-primary-text pt-[120px] md:pt-[180px] pb-[80px] md:pb-[100px]">
      
      {/* Premium Cinematic Infrastructure Background */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center"
        style={{ y: backgroundY, opacity }}
      >
        {/* 1. Base Noise Texture (Crucial for the premium matte SaaS look) */}
        <div 
          className="absolute inset-0 opacity-[0.04] mix-blend-screen z-10"
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
          }}
        />

        {/* 2. Top Center Light Leak (Simulates a light source from above) */}
        <motion.div
          animate={{ 
            opacity: [0.4, 0.6, 0.4], 
            scale: [1, 1.05, 1] 
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[80vw] md:w-[60vw] h-[50vh] bg-[radial-gradient(ellipse_at_top,rgba(58,92,204,0.25)_0%,transparent_70%)] blur-[60px]"
        />

        {/* 3. Bottom Right Deep Ambient Glow (Adds asymmetrical depth) */}
        <motion.div
          animate={{ 
            opacity: [0.2, 0.3, 0.2], 
            x: ["0%", "-5%", "0%"] 
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-10%] w-[70vw] md:w-[50vw] h-[60vh] bg-[radial-gradient(ellipse_at_bottom_right,rgba(47,74,168,0.2)_0%,transparent_60%)] blur-[80px]"
        />

        {/* 4. Center Core Highlight (Very faint white glow directly behind text) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_60%)] blur-[40px]" />
        
        {/* 5. Top Edge Screen Reflection */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(58,92,204,0.3)] to-transparent opacity-50" />
      </motion.div>
      
      <div className="relative z-20 flex flex-col items-center justify-center w-full max-w-[1100px] px-4 mx-auto text-center">
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate="visible"
          className="text-[12px] tracking-[0.2em] uppercase text-[#7E8794] mb-[24px] font-medium"
        >
          Scale. Deliver. Repeat.
        </motion.div>

        <motion.h1
          variants={fadeUp(0.1)}
          initial="hidden"
          animate="visible"
          className="text-[42px] sm:text-[48px] md:text-[64px] lg:text-[76px] font-semibold leading-[1.05] tracking-[-0.02em] text-primary-text w-full mt-0 mb-[24px]"
          style={{ textShadow: '0 4px 32px rgba(0,0,0,0.6)' }}
        >
          Infrastructure for Scale.
        </motion.h1>
        
        <motion.p
          variants={fadeUp(0.2)}
          initial="hidden"
          animate="visible"
          className="max-w-[700px] text-[18px] md:text-[20px] text-[#AAB2BF] mb-[40px] leading-relaxed"
        >
          AI-powered backend systems that increase delivery capacity without increasing headcount.
        </motion.p>
        
        <motion.div
          variants={fadeUp(0.3)}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-[16px] w-full sm:w-auto"
        >
          <Link href="/assessment" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto h-[52px] px-[32px] text-[15px] font-medium text-white bg-accent-highlight hover:bg-accent-core transition-colors duration-200 rounded-[6px] shadow-none border-none">
              Request Infrastructure Assessment
            </Button>
          </Link>
          <Link href="/contact" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto h-[52px] px-[32px] text-[15px] font-medium text-[#E6EAF0] bg-transparent border border-[#2C3647] hover:border-[#4B5563] hover:bg-[#151A22] transition-colors duration-200 rounded-[6px] shadow-none">
              Expand Your Capacity
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};