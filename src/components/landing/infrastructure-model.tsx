"use client";

import { motion, Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.1,
    },
  },
};

const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const Tag = ({ label }: { label: string }) => (
  <div className="text-xs text-[#A3ACB9] px-2.5 py-1 bg-[#0F172A] rounded-[4px] border border-border-divider">
    {label}
  </div>
);

const CascadingArrows = () => (
  <div className="flex flex-col items-center -space-y-2.5 py-6">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        animate={{ opacity: [0.1, 0.8, 0.1], y: [0, 2, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          delay: i * 0.2,
          ease: "easeInOut",
        }}
      >
        <ChevronDown className="w-6 h-6 text-muted-text" strokeWidth={1.5} />
      </motion.div>
    ))}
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
          transition={{ duration: 0.8 }}
          className="mb-[72px] text-[32px] md:text-[48px] font-semibold tracking-tight text-center text-primary-text"
        >
          The Infrastructure Model
        </motion.h2>

        <motion.div
          className="relative flex flex-col items-center w-full max-w-[800px] mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="flex flex-col items-center w-full">
            {/* Top Node */}
            <motion.div variants={fadeVariants} className="relative z-10 w-full max-w-[260px]">
              <div className="p-4 border rounded-[8px] border-border-divider bg-structured-slate text-center shadow-none">
                <span className="text-[15px] font-semibold text-primary-text">Client Growth</span>
              </div>
            </motion.div>

            {/* Flow Indicator 1 */}
            <motion.div variants={fadeVariants}>
              <CascadingArrows />
            </motion.div>

            {/* Middle Node (Infrastructure) */}
            <motion.div variants={fadeVariants} className="relative z-10 w-full max-w-[520px]">
              <div className="p-6 border rounded-[8px] border-border-divider bg-layer-bg text-center shadow-none">
                <span className="text-[16px] font-bold text-primary-text">Underpyne Infrastructure Layer</span>
                <div className="w-full h-px my-5 bg-border-divider"></div>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <Tag label="Automation" />
                  <Tag label="Backend Systems" />
                  <Tag label="Operational Intelligence" />
                </div>
              </div>
            </motion.div>

            {/* Flow Indicator 2 */}
            <motion.div variants={fadeVariants}>
              <CascadingArrows />
            </motion.div>

            {/* Bottom Node */}
            <motion.div variants={fadeVariants} className="relative z-10 w-full max-w-[260px]">
              <div className="p-4 border rounded-[8px] border-border-divider bg-structured-slate text-center shadow-none">
                <span className="text-[15px] font-semibold text-primary-text">Internal Agency Team</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-[700px] mx-auto text-center text-[16px] text-secondary-text mt-[48px] leading-relaxed"
        >
          Our model inserts a scalable infrastructure layer between your team and your clients, absorbing complexity and enabling growth without proportional increases in internal workload.
        </motion.p>
      </div>
    </section>
  );
};