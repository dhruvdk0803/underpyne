"use client";

import { ScrollAnimation } from "../scroll-animation";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    step: "01",
    title: "Audit",
    description: "We perform a deep analysis of your current operational workflows, systems, and delivery bottlenecks.",
  },
  {
    step: "02",
    title: "Design",
    description: "A bespoke infrastructure plan is designed to address key constraints and unlock capacity.",
  },
  {
    step: "03",
    title: "Deploy",
    description: "We deploy the new systems, integrating them seamlessly with your existing tools and processes.",
  },
  {
    step: "04",
    title: "Operate",
    description: "Ongoing management and optimization to ensure the infrastructure scales with your agency's growth.",
  },
];

const Step = ({ step, title, description, progress, range }: any) => {
  const opacity = useTransform(progress, range, [0.3, 1, 0.3]);
  const color = useTransform(progress, range, ["#94A3B8", "#E2E8F0", "#94A3B8"]);
  const numberColor = useTransform(progress, range, ["rgba(44, 54, 71, 0.2)", "rgba(91, 95, 246, 0.8)", "rgba(44, 54, 71, 0.2)"]);
  const underlineScale = useTransform(progress, range, [0, 1, 0]);

  return (
    <motion.div style={{ opacity }} className="relative">
      <motion.div style={{ color: numberColor }} className="absolute -top-8 -left-2 text-8xl font-bold -z-0 transition-colors">{step}</motion.div>
      <div className="relative z-10">
        <motion.h3 style={{ color }} className="mb-4 text-2xl font-bold transition-colors">{title}</motion.h3>
        <motion.div style={{ scaleX: underlineScale }} className="h-[1px] bg-accent-highlight w-1/4 mb-4 origin-left" />
        <p className="text-muted-text">{description}</p>
      </div>
    </motion.div>
  );
};

export const HowItWorks = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start center", "end center"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" ref={targetRef} className="py-14 md:py-20 lg:py-24 bg-structured-slate">
      <div className="container px-4 mx-auto">
        <ScrollAnimation>
          <h2 className="mb-16 text-4xl font-bold text-center tracking-tighter md:text-5xl">
            How It Works
          </h2>
        </ScrollAnimation>
        <div className="relative">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <Step step="01" title="Audit" description={steps[0].description} progress={scrollYProgress} range={[0, 0.125, 0.25]} />
            <Step step="02" title="Design" description={steps[1].description} progress={scrollYProgress} range={[0.25, 0.375, 0.5]} />
            <Step step="03" title="Deploy" description={steps[2].description} progress={scrollYProgress} range={[0.5, 0.625, 0.75]} />
            <Step step="04" title="Operate" description={steps[3].description} progress={scrollYProgress} range={[0.75, 0.875, 1]} />
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-px bg-border-divider hidden lg:block">
            <motion.div style={{ scaleX: lineScaleX }} className="h-full bg-accent-highlight origin-left" />
          </div>
        </div>
      </div>
    </section>
  );
};