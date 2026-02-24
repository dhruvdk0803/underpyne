"use client";

import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";
import { InfrastructureConsole } from "./infrastructure-console";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const Hero = () => {
  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-infra-black text-primary-text">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#2C3647_1px,transparent_1px),linear-gradient(to_bottom,#2C3647_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.05]"></div>
      </div>
      
      <motion.div
        className="relative z-10 flex flex-col items-center max-w-5xl px-4 mx-auto text-center pt-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="mb-4 text-sm font-bold tracking-widest uppercase text-muted-text"
        >
          Scale. Deliver. Repeat.
        </motion.p>
        <motion.h1
          variants={itemVariants}
          className="max-w-[900px] text-5xl font-extrabold md:text-7xl lg:text-8xl tracking-tighter text-primary-text"
        >
          Infrastructure for Scale.
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="max-w-2xl mt-6 text-lg md:text-xl text-muted-text"
        >
          AI-powered backend systems that increase delivery capacity without increasing headcount.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="flex flex-col gap-4 mt-10 sm:flex-row"
        >
          <Button size="lg" className="relative font-semibold text-white transition-all duration-200 bg-cta-gradient px-8 py-6 shadow-[0_0_15px_0_rgba(91,95,246,0.12)] hover:shadow-[0_0_25px_5px_rgba(91,95,246,0.18)] hover:scale-[1.02]">
            <div className="absolute top-0 left-0 w-full h-full border-t border-white/8 rounded-lg"></div>
            Request Infrastructure Assessment
          </Button>
          <Button size="lg" variant="outline" className="font-semibold border-border-divider bg-transparent hover:bg-structured-slate/50 px-8 py-6">
            Explore the Model
          </Button>
        </motion.div>
        <InfrastructureConsole />
      </motion.div>
    </section>
  );
};