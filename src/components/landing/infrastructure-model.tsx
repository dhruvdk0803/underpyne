"use client";

import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const lineVariants: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 1, ease: "easeOut" } },
};

const nodeVariants: Variants = {
  hidden: { scale: 0 },
  visible: { scale: 1, transition: { duration: 0.5 } },
};

const Tag = ({ label }: { label: string }) => (
  <div className="text-xs text-muted-text/70 px-2 py-1 bg-infra-black/50 rounded-sm border border-border-divider/50">
    {label}
  </div>
);

export const InfrastructureModel = () => {
  return (
    <section id="model" className="relative py-[72px] md:py-[90px] lg:py-[120px] bg-infra-black border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center -z-10">
        <div className="w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(91,95,246,0.06)_0%,transparent_60%)]"></div>
      </div>

      <div className="container px-4 mx-auto text-center max-w-[1200px]">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          className="mb-20 text-4xl font-semibold tracking-tight text-center text-primary-text md:text-5xl lg:text-[48px] max-w-[820px] mx-auto"
        >
          The Infrastructure Model
        </motion.h2>

        <motion.div
          className="relative flex flex-col items-center h-[450px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="absolute top-0 bottom-0 w-full max-w-[600px] mx-auto">
            <div className="absolute top-0 bottom-0 left-0 w-px bg-[rgba(44,54,71,0.4)]"></div>
            <div className="absolute top-0 bottom-0 right-0 w-px bg-[rgba(44,54,71,0.4)]"></div>
          </div>

          <motion.div
            variants={lineVariants}
            style={{ top: 75, height: 243 }}
            className="absolute w-px origin-top bg-border-divider"
          >
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 w-1 h-8 bg-accent-highlight rounded-full"
              style={{ boxShadow: '0 0 12px rgba(91, 95, 246, 0.8)' }}
              animate={{ y: [0, 211] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
                delay: 2,
              }}
            />
          </motion.div>

          <motion.div variants={itemVariants} className="absolute top-0 z-10">
            <div className="w-full max-w-[220px] p-4 text-center border rounded-md border-border-divider bg-structured-slate shadow-vertical">
              <span className="font-semibold text-primary-text">Client Growth</span>
            </div>
          </motion.div>

          <motion.div variants={nodeVariants} className="absolute top-[75px] z-20">
            <div className="w-2 h-2 border rounded-full border-accent-highlight bg-infra-black" style={{ boxShadow: '0 0 10px rgba(91,95,246,0.12)' }}></div>
          </motion.div>

          <motion.div variants={itemVariants} className="absolute top-[113px] z-10">
            <div className="relative w-full max-w-[480px] p-6 text-center border rounded-lg border-[rgba(91,95,246,0.6)] bg-layer-bg shadow-vertical overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/5 to-transparent opacity-50"></div>
              <div className="relative z-10">
                <span className="font-bold text-accent-highlight">Underpyne Infrastructure Layer</span>
                <div className="w-full h-px my-4 bg-border-divider"></div>
                <div className="flex items-center justify-center gap-2">
                  <Tag label="Automation" />
                  <Tag label="Backend Systems" />
                  <Tag label="Operational Intelligence" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={nodeVariants} className="absolute top-[280px] z-20">
            <div className="w-2 h-2 border rounded-full border-accent-highlight bg-infra-black" style={{ boxShadow: '0 0 10px rgba(91,95,246,0.12)' }}></div>
          </motion.div>

          <motion.div variants={itemVariants} className="absolute top-[318px] z-10">
            <div className="w-full max-w-[240px] p-4 text-center border rounded-md border-border-divider bg-structured-slate shadow-vertical">
              <span className="font-semibold text-primary-text">Internal Agency Team</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ delay: 0.8 }}
          className="max-w-2xl mx-auto mt-8 text-lg text-muted-text"
        >
          Our model inserts a scalable infrastructure layer between your team and your clients, absorbing complexity and enabling growth without proportional increases in internal workload.
        </motion.p>
      </div>
    </section>
  );
};