"use client";

import { useState, useEffect } from "react";
import InfrastructureGrid from "@/components/ui/infrastructure-grid";
import DataFlow from "@/components/ui/data-flow";
import { motion } from "framer-motion";
import Link from "next/link";
import { InfrastructureConsole } from "@/components/landing/infrastructure-console";

export default function HeroInfrastructure() {
  const [mounted, setMounted] = useState(false);

  // Only render particles on the client to prevent hydration mismatches
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B1220] pt-[140px] pb-[80px]">

      {/* GRID LAYER */}
      <InfrastructureGrid />

      {/* DATA FLOW */}
      <DataFlow />

      {/* NETWORK PARTICLES */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[2px] h-[2px] bg-white rounded-full opacity-40"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, Math.random() * window.innerHeight],
                x: [null, Math.random() * window.innerWidth],
              }}
              transition={{
                duration: 10 + Math.random() * 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>
      )}

      {/* GRADIENT MASK */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220] via-transparent to-infra-black pointer-events-none" />

      {/* HERO CONTENT */}
      <div className="relative z-10 w-full max-w-[1100px] px-6 mx-auto text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-[12px] tracking-[0.2em] uppercase text-[#7E8794] mb-[20px] font-medium"
        >
          Scale. Deliver. Repeat.
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[42px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-semibold leading-[1.05] tracking-[-0.025em] text-white"
        >
          Infrastructure for Scale
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-[#A3ACB9] text-[18px] max-w-[700px] mx-auto leading-relaxed"
        >
          AI-powered backend systems that increase delivery capacity
          without increasing headcount.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/assessment" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-6 py-3.5 rounded-[6px] bg-white text-black font-medium hover:bg-gray-200 transition-colors">
              Request Infrastructure Assessment
            </button>
          </Link>

          <Link href="/architecture" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-6 py-3.5 rounded-[6px] border border-white/20 text-white hover:bg-white/5 transition-colors">
              Explore the Model
            </button>
          </Link>
        </motion.div>

        <div className="w-full mt-16">
          <InfrastructureConsole />
        </div>

      </div>
    </section>
  );
}