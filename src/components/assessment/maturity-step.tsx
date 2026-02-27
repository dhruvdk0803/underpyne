"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { StepProps, AssessmentFormData } from "./types";

export const MaturityStep = ({ formData, setFormData, onNext, onPrev }: StepProps) => {
  const updateMaturity = (key: keyof typeof formData.maturity, value: number) => {
    setFormData((prev: AssessmentFormData) => ({
      ...prev,
      maturity: { ...prev.maturity, [key]: value },
    }));
  };

  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="flex-grow flex flex-col"
    >
      <div className="space-y-8 flex-grow">
        <div className="mb-2">
          <p className="text-[14px] text-[#E6EAF0] font-medium mb-1">Rate your current infrastructure</p>
          <p className="text-[13px] text-[#7E8794]">Scale: 1 (Non-existent) to 5 (Highly optimized)</p>
        </div>

        {[
          { key: "automation", label: "Automation depth" },
          { key: "reporting", label: "Reporting clarity" },
          { key: "tooling", label: "Internal tooling sophistication" },
          { key: "predictability", label: "Delivery predictability" },
        ].map((metric) => (
          <div key={metric.key} className="space-y-3">
            <label className="text-[13px] text-[#AAB2BF] font-medium">{metric.label}</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((val) => (
                <button
                  key={val}
                  onClick={() => updateMaturity(metric.key as any, val)}
                  className={`flex-1 h-10 border rounded-[4px] text-[13px] font-mono transition-colors ${
                    formData.maturity[metric.key as keyof typeof formData.maturity] === val
                      ? "bg-[#E6EAF0] border-[#E6EAF0] text-[#0E1116]"
                      : "bg-[#0E1116] border-[#2C3647] text-[#7E8794] hover:border-[#4B5563] hover:text-[#AAB2BF]"
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 pt-6 border-t border-[#2C3647] flex items-center justify-between">
        <span className="text-[12px] text-[#7E8794] font-mono">Phase 3: Infrastructure Maturity</span>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onPrev} className="bg-transparent border-[#2C3647] text-[#AAB2BF] hover:bg-[#1B2433] hover:text-white px-4 h-10 rounded-[4px] shadow-none">
            Back
          </Button>
          <Button onClick={onNext} className="bg-[#2C3647] hover:bg-[#3A4659] text-white px-6 h-10 rounded-[4px] shadow-none border-none">
            Next
          </Button>
        </div>
      </div>
    </motion.div>
  );
};