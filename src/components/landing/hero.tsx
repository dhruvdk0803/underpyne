"use client";

import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";
import { InfrastructureConsole } from "./infrastructure-console";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export const Hero = () => {
  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-infra-black text-primary-text">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#2A313C_1px,transparent_1px),linear-gradient(to_bottom,#2A313C_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.02]"></div>
      </div>
      
      <motion.div
        className="relative z-10 flex flex-col items-center max-w-4xl px-4 mx-auto text-center pt-24"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="text-[48px] md:text-[64px] font-semibold leading-[1.1] tracking-tight text-primary-text"
        >
          Infrastructure for Scale.
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="max-w-2xl mt-6 text-[18px] text-secondary-text"
        >
          AI-powered backend systems that increase delivery capacity without increasing headcount.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center gap-6 mt-8 sm:flex-row"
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
      </motion.div>
    </section>
  );
};