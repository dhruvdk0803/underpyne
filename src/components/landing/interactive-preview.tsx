"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollAnimation } from "../scroll-animation";
import { AnimatePresence, motion } from "framer-motion";

export const InteractivePreview = () => {
  const [result, setResult] = useState<string | null>(null);

  const calculateCapacity = () => {
    const efficiency = Math.floor(Math.random() * (75 - 55 + 1) + 55);
    setResult(`Analysis complete. Estimated delivery efficiency: ${efficiency}%. Infrastructure deployment can absorb current coordination overhead without expanding internal headcount.`);
  };

  return (
    <section className="pt-[120px] pb-24 bg-infra-black border-t border-[#232A35]">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <ScrollAnimation>
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
            <div className="text-[12px] uppercase tracking-[0.15em] text-[#7E8794] mb-4 text-center">
              Operational Capacity Estimator
            </div>
            <h2 className="mb-[48px] text-[32px] md:text-[36px] font-semibold tracking-[-0.02em] text-center text-primary-text">
              How Scalable Is Your Agency?
            </h2>
            
            <div className="flex flex-col gap-6 w-full">
              <div className="grid gap-4 md:grid-cols-3 w-full text-left">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-secondary-text">Team Size</label>
                  <Input 
                    type="number" 
                    placeholder="e.g. 50" 
                    className="h-[44px] bg-[#151A22] border-[#2A313C] rounded-[6px] text-primary-text shadow-none focus-visible:ring-0 focus-visible:border-[#3A5CCC] transition-colors" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-secondary-text">Active Clients</label>
                  <Input 
                    type="number" 
                    placeholder="e.g. 25" 
                    className="h-[44px] bg-[#151A22] border-[#2A313C] rounded-[6px] text-primary-text shadow-none focus-visible:ring-0 focus-visible:border-[#3A5CCC] transition-colors" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-secondary-text">Primary Bottleneck</label>
                  <Select>
                    <SelectTrigger className="h-[44px] bg-[#151A22] border-[#2A313C] rounded-[6px] text-primary-text shadow-none focus:ring-0 focus:border-[#3A5CCC] transition-colors">
                      <SelectValue placeholder="Select constraint" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#151A22] border-[#2A313C] text-primary-text rounded-[6px]">
                      <SelectItem value="coordination" className="focus:bg-layer-bg focus:text-primary-text">Coordination</SelectItem>
                      <SelectItem value="onboarding" className="focus:bg-layer-bg focus:text-primary-text">Client Onboarding</SelectItem>
                      <SelectItem value="reporting" className="focus:bg-layer-bg focus:text-primary-text">Reporting</SelectItem>
                      <SelectItem value="hiring" className="focus:bg-layer-bg focus:text-primary-text">Hiring</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex justify-center mt-4">
                <Button 
                  onClick={calculateCapacity} 
                  className="w-full sm:w-auto h-[42px] px-[32px] font-medium text-white bg-[#2F4AA8] hover:bg-[#263E8F] transition-colors rounded-[6px] shadow-none border-none"
                >
                  Calculate Capacity
                </Button>
              </div>
            </div>

            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: "2rem" }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="overflow-hidden w-full"
                >
                  <div className="p-4 text-sm border rounded-[6px] bg-[#151A22] border-[#2A313C] text-primary-text leading-relaxed text-center">
                    {result}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};