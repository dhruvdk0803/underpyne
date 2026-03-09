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
    <section className="relative flex items-center justify-center min-h-[75vh] md:min-h-[85vh] overflow-hidden bg-[#0A0C10] text-primary-text pt-[120px] md:pt-[180px] pb-[80px] md:pb-[100px]">
      
      {/* Premium Cinematic Infrastructure Background */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center"
        style={{ y: backgroundY, opacity }}
      >
        {/* Base deep radial gradient for vignette effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,30,46,0.4)_0%,rgba(10,12,16,1)_100%)]" />

        {/* Primary soft atmospheric light */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] md:w-[70vw] h-[60vh] bg-[radial-gradient(ellipse_at_center,rgba(58,92,204,0.12)_0%,transparent_70%)] blur-[80px]"
        />

        {/* Secondary subtle shifting light for depth */}
        <motion.div
          animate={{
            scale: [1.05, 1, 1.05],
            opacity: [0.3, 0.5, 0.3],
            x: ["-50%", "-48%", "-50%"],
            y: ["-50%", "-52%", "-50%"],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[45%] left-[50%] w-[80vw] md:w-[50vw] h-[50vh] bg-[radial-gradient(ellipse_at_center,rgba(47,74,168,0.1)_0%,transparent_60%)] blur-[100px]"
        />
        
        {/* Top edge highlight to separate from header */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(58,92,204,0.2)] to-transparent" />
      </motion.div>
      
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-[1100px] px-4 mx-auto text-center">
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
          style={{ textShadow: '0 4px 24px rgba(0,0,0,0.4)' }}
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