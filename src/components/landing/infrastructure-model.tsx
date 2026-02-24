"use client";

import { motion, Variants } from "framer-motion";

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
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Tag = ({ label }: { label: string }) => (
  <div className="text-[12px] text-[#A3ACB9] px-3 py-2 bg-[#0E1116] rounded-[4px] border border-[#2A313C] font-mono text-center truncate">
    {label}
  </div>
);

const DataFlow = () => (
  <div className="flex flex-col items-center py-2">
    <div className="w-px h-16 bg-gradient-to-b from-[#2A313C] via-[#3A5CCC] to-[#3A5CCC] relative overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 w-full h-4 bg-white opacity-40"
        animate={{ y: [-20, 64] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      />
    </div>
    <div className="w-2 h-2 border-b-2 border-r-2 border-[#3A5CCC] transform rotate-45 mt-[-5px]" />
  </div>
);

export const InfrastructureModel = () => {
  return (
    <section id="model" className="relative py-24 bg-infra-black border-t border-section-divider overflow-hidden">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-[72px]"
        >
          <div className="text-[12px] uppercase text-[#7E8794] tracking-[0.15em] mb-4">
            System Architecture
          </div>
          <h2 className="text-[32px] md:text-[40px] font-semibold tracking-tight text-primary-text">
            The Infrastructure Model
          </h2>
        </motion.div>

        <motion.div
          className="relative flex flex-col items-center w-full max-w-[800px] mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="flex flex-col items-center w-full">
            
            {/* Top Node */}
            <motion.div variants={fadeVariants} className="relative z-10 w-full max-w-[320px]">
              <div className="p-5 border rounded-[6px] border-[#2A313C] bg-[#151A22] text-left shadow-none relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#7E8794]" />
                <div className="text-[11px] font-mono text-[#7E8794] mb-2">NODE_01 // EXTERNAL</div>
                <span className="text-[16px] font-semibold text-primary-text">Client Acquisition & Growth</span>
              </div>
            </motion.div>

            {/* Flow Indicator 1 */}
            <motion.div variants={fadeVariants}>
              <DataFlow />
            </motion.div>

            {/* Middle Node (Infrastructure) */}
            <motion.div variants={fadeVariants} className="relative z-10 w-full max-w-[560px]">
              <div className="p-8 border rounded-[6px] border-[#2A313C] bg-[#1C222C] text-left shadow-none relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-[#2F4AA8]" />
                
                <div className="flex justify-between items-center mb-6">
                  <div className="text-[11px] font-mono text-[#7E8794]">NODE_02 // CORE_INFRASTRUCTURE</div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#3A5CCC] animate-pulse" />
                    <div className="text-[10px] font-mono text-[#3A5CCC] tracking-wider">ACTIVE</div>
                  </div>
                </div>

                <span className="text-[20px] font-semibold text-primary-text block mb-6">Underpyne Infrastructure Layer</span>
                
                <div className="grid grid-cols-2 gap-3">
                  <Tag label="Automation Engine" />
                  <Tag label="Backend Systems" />
                  <Tag label="Data Pipelines" />
                  <Tag label="AI Orchestration" />
                </div>
              </div>
            </motion.div>

            {/* Flow Indicator 2 */}
            <motion.div variants={fadeVariants}>
              <DataFlow />
            </motion.div>

            {/* Bottom Node */}
            <motion.div variants={fadeVariants} className="relative z-10 w-full max-w-[320px]">
              <div className="p-5 border rounded-[6px] border-[#2A313C] bg-[#151A22] text-left shadow-none relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#7E8794]" />
                <div className="text-[11px] font-mono text-[#7E8794] mb-2">NODE_03 // INTERNAL</div>
                <span className="text-[16px] font-semibold text-primary-text">Internal Agency Team</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-[700px] mx-auto text-center text-[16px] text-secondary-text mt-[64px] leading-relaxed"
        >
          Our model inserts a scalable infrastructure layer between your team and your clients, absorbing complexity and enabling growth without proportional increases in internal workload.
        </motion.p>
      </div>
    </section>
  );
};