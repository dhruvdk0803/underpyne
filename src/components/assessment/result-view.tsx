"use client";

import { motion } from "framer-motion";

interface ResultViewProps {
  efficiencyScore: number;
}

export const ResultView = ({ efficiencyScore }: ResultViewProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="md:border md:border-[#2C3647] bg-[#151A22] md:rounded-[4px] p-6 md:p-12 text-center md:shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
    >
      <div className="w-12 h-12 border border-[#4B5563] bg-[#0E1116] rounded-[4px] flex items-center justify-center mx-auto mb-6">
        <div className="w-2 h-2 bg-[#E6EAF0] rounded-sm" />
      </div>

      <h3 className="text-[20px] font-semibold text-[#E6EAF0] mb-8">
        Preliminary Operational Insight
      </h3>

      <div className="max-w-[480px] mx-auto space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
        <p>
          Based on your inputs, your agency may be operating at approximately <span className="text-[#E6EAF0] font-mono font-medium">{efficiencyScore}%</span> delivery efficiency.
        </p>
        <p>
          This suggests available operational capacity within your current structure.
        </p>
        <p>
          A full infrastructure review will be conducted manually.
        </p>
        <p>
          If alignment exists, a strategy discussion will be scheduled.
        </p>
      </div>

      <div className="mt-10 pt-6 border-t border-[#2C3647]">
        <span className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider">
          This assessment is reviewed selectively.
        </span>
      </div>
    </motion.div>
  );
};