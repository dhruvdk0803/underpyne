"use client";

import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { InfrastructureConsole } from "./infrastructure-console";
import { useEffect, useRef } from "react";

export const Hero = () => {
  const { scrollY } = useScroll();
  
  // Background moves at 0.95x speed (translates down by 0.05x as user scrolls down)
  const backgroundY = useTransform(scrollY, (val) => val * 0.05);

  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable effect on mobile devices
    if (window.innerWidth < 768) return;

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Normalize mouse position from -1 to 1
      mouseX = (e.clientX / innerWidth) * 2 - 1;
      mouseY = (e.clientY / innerHeight) * 2 - 1;

      // Max movement: 8px horizontal, 6px vertical (opposite direction)
      targetX = mouseX * -8;
      targetY = mouseY * -6;

      // Max rotation: 2deg X, 3deg Y
      targetRotX = mouseY * -2; // Tilt up/down
      targetRotY = mouseX * 3;  // Tilt left/right
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;

    const render = () => {
      // Smooth lerp (0.1)
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      currentRotX += (targetRotX - currentRotX) * 0.1;
      currentRotY += (targetRotY - currentRotY) * 0.1;

      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotateX(${currentRotX}deg) rotateY(${currentRotY}deg)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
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
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-infra-black text-primary-text [perspective:1000px]">
      {/* Parallax Background Container */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ y: backgroundY, transformStyle: "preserve-3d" }}
      >
        {/* Interactive Grid Layer */}
        <div
          ref={gridRef}
          className="absolute -inset-[10%] w-[120%] h-[120%] origin-center"
          style={{
            transformStyle: "preserve-3d",
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            backgroundPosition: 'center center'
          }}
        >
          {/* Dots Layer */}
          <div 
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `radial-gradient(circle at center, rgba(255,255,255,0.025) 1.5px, transparent 1.5px)`,
              backgroundSize: '60px 60px',
              backgroundPosition: 'center center'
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