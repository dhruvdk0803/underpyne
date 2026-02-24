"use client";

import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const lineVariants: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const Tag = ({ label }: { label: string }) => (
  <div className="text-xs text-muted-text px-2 py-1 bg-infra-black rounded-sm border border-border-divider">
    {label}
  </div>
);

export const InfrastructureModel = () => {
  return (
    <section id="model" className="relative py-24 bg-infra-black border-t border-section-divider overflow-hidden">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          className="mb-16 text-[32px] font-semibold tracking-tight text-left text-primary-text"
        >
          Architecture Overview
        </motion.h2>

        <motion.div
          className="relative flex flex-col items-start h-[450px] pl-8 md:pl-32"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Vertical Connector Line */}
          <motion.div
            variants={lineVariants}
            style={{ top: 40, height: 300, left: 32 }}
            className="absolute w-px origin-top bg-border-divider md:left-[128px]"
          />

          {/* Top Node */}
          <motion.div variants={itemVariants} className="relative z-10 flex items-center gap-6 mb-16">
            <div className="w-3 h-3 rounded-full bg-border-divider absolute -left-[5px]"></div>
            <div className="w-full max-w-[240px] p-4 border rounded-md border-border-divider bg-structured-slate shadow-none">
              <span className="text-sm font-semibold text-primary-text">Client Growth</span>
            </div>
            <div className="hidden md:block text-sm text-muted-text max-w-[200px]">
              External demand and project volume.
            </div>
          </motion.div>

          {/* Middle Node (Infrastructure) */}
          <motion.div variants={itemVariants} className="relative z-10 flex items-center gap-6 mb-16">
            <div className="w-3 h-3 rounded-full bg-accent-highlight absolute -left-[5px]"></div>
            <div className="relative w-full max-w-[480px] p-6 border rounded-md border-border-divider bg-layer-bg shadow-none">
              <div className="relative z-10">
                <span className="text-sm font-bold text-primary-text">Underpyne Infrastructure Layer</span>
                <div className="w-full h-px my-4 bg-border-divider"></div>
                <div className="flex flex-wrap items-center gap-2">
                  <Tag label="Automation" />
                  <Tag label="Backend Systems" />
                  <Tag label="Operational Intelligence" />
                </div>
              </div>
            </div>
            <div className="hidden md:block text-sm text-muted-text max-w-[200px]">
              Absorbs complexity and automates coordination.
            </div>
          </motion.div>

          {/* Bottom Node */}
          <motion.div variants={itemVariants} className="relative z-10 flex items-center gap-6">
            <div className="w-3 h-3 rounded-full bg-border-divider absolute -left-[5px]"></div>
            <div className="w-full max-w-[240px] p-4 border rounded-md border-border-divider bg-structured-slate shadow-none">
              <span className="text-sm font-semibold text-primary-text">Internal Agency Team</span>
            </div>
            <div className="hidden md:block text-sm text-muted-text max-w-[200px]">
              Protected capacity. Focuses on high-value delivery.
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};