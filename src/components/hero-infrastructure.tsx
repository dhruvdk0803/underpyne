"use client";

import InfrastructureGrid from "@/components/ui/infrastructure-grid";
import DataFlow from "@/components/ui/data-flow";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HeroInfrastructure() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-[#0B1220]">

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
                x: Math.random() * 1400,
                y: Math.random() * 800,
              }}
              animate={{
                y: [null, Math.random() * 800],
                x: [null, Math.random() * 1400],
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
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220] via-transparent to-[#0B1220]" />

      {/* HERO CONTENT */}
      <div className="relative z-10 max-w-4xl text-center px-6">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-semibold text-white"
        >
          Infrastructure for Scale
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-neutral-400 text-lg max-w-2xl mx-auto"
        >
          AI-powered backend systems that increase delivery capacity
          without increasing headcount.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex justify-center gap-4"
        >
          <Link href="/assessment">
            <button className="px-6 py-3 rounded-md bg-white text-black font-medium hover:opacity-90 transition">
              Request Infrastructure Assessment
            </button>
          </Link>

          <Link href="/architecture">
            <button className="px-6 py-3 rounded-md border border-white/20 text-white hover:bg-white/5 transition">
              Explore the Model
            </button>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}