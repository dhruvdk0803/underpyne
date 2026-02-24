"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const headlineWords = "Infrastructure for Scale.".split(" ");

const headlineWordVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const wordVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { ease: "easeOut", duration: 0.5 } },
};

const LightStreak = ({ delay, duration }: { delay: number, duration: number }) => (
  <div
    className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent animate-drift-slow"
    style={{
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
    }}
  />
);

export const Hero = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={targetRef} className="relative flex items-center justify-center min-h-screen overflow-hidden bg-infra-black text-primary-text">
      <div className="absolute inset-0 z-0">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#2C3647_1px,transparent_1px),linear-gradient(to_bottom,#2C3647_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.05]"
        ></motion.div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[80%] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,95,246,0.08),transparent_40%)] blur-[120px]"></div>
        <LightStreak delay={0} duration={20} />
        <LightStreak delay={5} duration={18} />
        <LightStreak delay={12} duration={22} />
      </div>
      
      <motion.div
        style={{ opacity, scale }}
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
          className="max-w-[900px] text-5xl font-extrabold md:text-7xl lg:text-8xl tracking-tighter text-primary-text"
        >
          <motion.span
            className="inline-block text-gradient"
            variants={headlineWordVariants}
            initial="hidden"
            animate="visible"
          >
            {headlineWords.map((word, index) => (
              <motion.span
                key={index}
                variants={wordVariant}
                className="inline-block mr-4 md:mr-6"
              >
                {word}
              </motion.span>
            ))}
          </motion.span>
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
        <motion.div variants={itemVariants} className="w-full max-w-md mt-12">
          <Input
            type="text"
            placeholder="Ask how we increase delivery capacity"
            className="w-full text-center bg-structured-slate border-border-divider h-12 placeholder:text-muted-text focus:ring-accent-core focus:ring-1"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};