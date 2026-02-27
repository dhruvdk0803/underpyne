"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { StepProps } from "./types";

export const OperationsStep = ({ formData, setFormData, onNext, onPrev }: StepProps) => {
  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="flex-grow flex flex-col"
    >
      <div className="space-y-8 flex-grow">
        <div className="space-y-3">
          <label className="text-[14px] text-[#E6EAF0] font-medium">Do you use automation?</label>
          <div className="grid grid-cols-3 gap-3">
            {["Yes", "Partial", "No"].map((opt) => (
              <button
                key={opt}
                onClick={() => setFormData({ ...formData, automationUsage: opt })}
                className={`h-12 border rounded-[4px] text-[13px] font-medium transition-colors ${
                  formData.automationUsage === opt
                    ? "bg-[#2C3647] border-[#4B5563] text-white"
                    : "bg-[#0E1116] border-[#2C3647] text-[#AAB2BF] hover:border-[#4B5563]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[14px] text-[#E6EAF0] font-medium">Do you have internal development resources?</label>
          <div className="grid grid-cols-3 gap-3">
            {["Yes", "Limited", "No"].map((opt) => (
              <button
                key={opt}
                onClick={() => setFormData({ ...formData, devResources: opt })}
                className={`h-12 border rounded-[4px] text-[13px] font-medium transition-colors ${
                  formData.devResources === opt
                    ? "bg-[#2C3647] border-[#4B5563] text-white"
                    : "bg-[#0E1116] border-[#2C3647] text-[#AAB2BF] hover:border-[#4B5563]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[14px] text-[#E6EAF0] font-medium">Primary operational bottleneck:</label>
          <div className="flex flex-col gap-2">
            {[
              "Hiring",
              "Workflow inefficiency",
              "Client delivery delays",
              "Technical limitations",
              "Reporting complexity"
            ].map((opt) => (
              <button
                key={opt}
                onClick={() => setFormData({ ...formData, bottleneck: opt })}
                className={`h-12 px-4 border rounded-[4px] text-[13px] font-medium text-left transition-colors ${
                  formData.bottleneck === opt
                    ? "bg-[#2C3647] border-[#4B5563] text-white"
                    : "bg-[#0E1116] border-[#2C3647] text-[#AAB2BF] hover:border-[#4B5563]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-[#2C3647] flex items-center justify-between">
        <span className="text-[12px] text-[#7E8794] font-mono">Identifying structural friction.</span>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onPrev} className="bg-transparent border-[#2C3647] text-[#AAB2BF] hover:bg-[#1B2433] hover:text-white px-4 h-10 rounded-[4px] shadow-none">
            Back
          </Button>
          <Button onClick={onNext} className="bg-[#2C3647] hover:bg-[#3A4659] text-white px-6 h-10 rounded-[4px] shadow-none border-none">
            Next Step
          </Button>
        </div>
      </div>
    </motion.div>
  );
};