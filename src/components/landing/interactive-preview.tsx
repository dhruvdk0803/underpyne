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
    <section className="py-24 bg-infra-black border-t border-section-divider">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <ScrollAnimation>
          <div className="w-full max-w-4xl">
            <h2 className="mb-10 text-[32px] font-semibold tracking-[-0.01em] text-left text-primary-text">
              How Scalable Is Your Agency?
            </h2>
            
            <div className="flex flex-col gap-6">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-secondary-text">Team Size</label>
                  <Input 
                    type="number" 
                    placeholder="e.g. 50" 
                    className="h-[40px] bg-structured-slate border-border-divider rounded-[6px] text-primary-text shadow-none focus-visible:ring-0 focus-visible:border-muted-text" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-secondary-text">Active Clients</label>
                  <Input 
                    type="number" 
                    placeholder="e.g. 25" 
                    className="h-[40px] bg-structured-slate border-border-divider rounded-[6px] text-primary-text shadow-none focus-visible:ring-0 focus-visible:border-muted-text" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-secondary-text">Primary Bottleneck</label>
                  <Select>
                    <SelectTrigger className="h-[40px] bg-structured-slate border-border-divider rounded-[6px] text-primary-text shadow-none focus:ring-0 focus:border-muted-text">
                      <SelectValue placeholder="Select constraint" />
                    </SelectTrigger>
                    <SelectContent className="bg-structured-slate border-border-divider text-primary-text rounded-[6px]">
                      <SelectItem value="coordination" className="focus:bg-layer-bg focus:text-primary-text">Coordination</SelectItem>
                      <SelectItem value="onboarding" className="focus:bg-layer-bg focus:text-primary-text">Client Onboarding</SelectItem>
                      <SelectItem value="reporting" className="focus:bg-layer-bg focus:text-primary-text">Reporting</SelectItem>
                      <SelectItem value="hiring" className="focus:bg-layer-bg focus:text-primary-text">Hiring</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex justify-start">
                <Button 
                  onClick={calculateCapacity} 
                  className="h-[42px] px-6 font-medium text-white bg-accent-highlight hover:bg-accent-core transition-colors rounded-[6px] shadow-none"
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
                  className="overflow-hidden"
                >
                  <div className="p-4 text-sm border rounded-[6px] bg-structured-slate border-border-divider text-primary-text leading-relaxed">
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