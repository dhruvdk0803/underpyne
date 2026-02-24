"use client";

import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { InfrastructureConsole } from "./infrastructure-console";

export const Hero = () => {
  const { scrollY } = useScroll();
  
  // Background moves at 0.95x speed (translates down by 0.05x as user scrolls down)
  const backgroundY = useTransform(scrollY, (val) => val * 0.05);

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
      {/* Parallax Background Container */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        {/* Architectural Grid - Slightly sharper than dots */}
        <div 
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)`,
            backgroundSize: '120px 80px'
          }}
        />
        
        {/* Slow Moving Dot Matrix - Barely noticeable */}
        <motion.div 
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='8' cy='8' r='1' fill='rgba(255,255,255,0.02)'/%3E%3Ccircle cx='28' cy='22' r='1' fill='rgba(255,255,255,0.02)'/%3E%3Ccircle cx='15' cy='35' r='1' fill='rgba(255,255,255,0.02)'/%3E%3C/svg%3E")`,
            backgroundSize: '40px 40px'
          }}
          animate={{ backgroundPositionY: ["0px", "40px"] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        />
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
          className="flex flex-col items-center gap-6 mt-10 sm:flex-row"
        >
          <Button className="h-[44px] px-5 font-medium text-white transition-colors duration-150 bg-accent-highlight hover:bg-accent-core rounded-md shadow-none border-none">
            Request Infrastructure Assessment
          </Button>
          <a href="#model" className="text-sm font-medium text-primary-text hover:underline underline-offset-4 transition-all">
            Explore the Model
          </a>
        </motion.div>
        
        <div className="w-full mt-12">
          <InfrastructureConsole />
        </div>
      </div>
    </section>
  );
};