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
    setResult(`You may be operating at ${efficiency}% delivery efficiency. There is available capacity within your current structure. With infrastructure, delivery capacity can increase without increasing headcount.`);
  };

  return (
    <section className="py-[72px] md:py-[90px] lg:py-[120px] bg-infra-black border-t border-white/5">
      <div className="container px-4 mx-auto max-w-[1200px]">
        <ScrollAnimation>
          <div className="max-w-3xl p-8 mx-auto border rounded-lg bg-structured-slate border-border-divider">
            <h2 className="mb-12 text-3xl font-semibold tracking-tight text-center text-primary-text md:text-4xl max-w-[820px] mx-auto">
              How Scalable Is Your Agency?
            </h2>
            <div className="grid gap-6 mb-6 md:grid-cols-3">
              <Input type="number" placeholder="Team Size" className="bg-infra-black border-border-divider h-12" />
              <Input type="number" placeholder="Active Clients" className="bg-infra-black border-border-divider h-12" />
              <Select>
                <SelectTrigger className="bg-infra-black border-border-divider h-12">
                  <SelectValue placeholder="Primary Bottleneck" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="coordination">Coordination</SelectItem>
                  <SelectItem value="onboarding">Client Onboarding</SelectItem>
                  <SelectItem value="reporting">Reporting</SelectItem>
                  <SelectItem value="hiring">Hiring</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={calculateCapacity} size="lg" className="w-full font-semibold text-white bg-accent-highlight hover:bg-accent-core transition-colors h-12">
              Calculate Capacity
            </Button>
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: "2rem" }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="p-4 text-center border rounded-md bg-infra-black border-border-divider text-primary-text">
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