"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { AssessmentFormData } from "./types";
import { ProfileStep } from "./profile-step";
import { OperationsStep } from "./operations-step";
import { MaturityStep } from "./maturity-step";
import { ContactStep } from "./contact-step";
import { ResultView } from "./result-view";
import { Button } from "@/components/ui/button";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0
  })
};

const stepLabels = ["Profile", "Operations", "Infrastructure", "Strategy"];

export const AssessmentForm = () => {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [efficiencyScore, setEfficiencyScore] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  // Only show the sticky footer when the form is actually in the viewport
  const isInView = useInView(containerRef, { margin: "-10% 0px -10% 0px" });

  const [formData, setFormData] = useState<AssessmentFormData>({
    agencySize: "",
    clientVolume: "",
    serviceFocus: "",
    revenueRange: "",
    automationUsage: "",
    devResources: "",
    bottleneck: "",
    maturity: {
      automation: 0,
      reporting: 0,
      tooling: 0,
      predictability: 0,
    },
    name: "",
    email: "",
    role: "",
    urgency: "",
  });

  const handleNext = () => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, 4));
  };
  
  const handlePrev = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleSubmit = () => {
    const base = 65;
    const variance = Math.floor(Math.random() * 15);
    setEfficiencyScore(base + variance);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="px-5 md:px-0">
        <ResultView efficiencyScore={efficiencyScore} />
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="w-full md:border md:border-[#2C3647] md:bg-[#151A22] md:rounded-[4px] overflow-hidden md:shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
    >
      
      {/* Desktop Progress Bar (Hidden on Mobile) */}
      <div className="hidden md:flex items-center border-b border-[#2C3647] bg-[#0E1116]">
        {[
          { num: "01", label: "Profile" },
          { num: "02", label: "Operations" },
          { num: "03", label: "Infrastructure" },
          { num: "04", label: "Strategy" }
        ].map((s, i) => {
          const isActive = step === i + 1;
          const isPast = step > i + 1;
          return (
            <div
              key={s.num}
              className={`flex-1 min-w-[120px] py-4 px-4 text-center border-r border-[#2C3647] last:border-r-0 transition-colors duration-300 ${
                isActive ? "bg-[#1B2433]" : ""
              }`}
            >
              <span className={`text-[11px] font-mono uppercase tracking-wider ${
                isActive ? "text-[#E6EAF0]" : isPast ? "text-[#7E8794]" : "text-[#4B5563]"
              }`}>
                {s.num} {s.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile Header (Hidden on Desktop) */}
      <div className="md:hidden flex flex-col px-5 pt-2 pb-6 bg-[#0A0C10]">
        <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-2">
          Step 0{step} of 04
        </div>
        <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-6">
          {stepLabels[step - 1]}
        </h2>
        <div className="w-full h-[3px] bg-[#1B2433] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#E6EAF0] transition-all duration-300 ease-out" 
            style={{ width: `${(step / 4) * 100}%` }} 
          />
        </div>
      </div>

      {/* Form Content Wrapper */}
      <div className="relative overflow-hidden px-5 py-2 md:p-12 min-h-[400px] flex flex-col bg-[#0A0C10] md:bg-transparent pb-[120px] md:pb-12">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full flex-grow flex flex-col"
          >
            {step === 1 && (
              <ProfileStep formData={formData} setFormData={setFormData} onNext={handleNext} />
            )}
            {step === 2 && (
              <OperationsStep formData={formData} setFormData={setFormData} onNext={handleNext} onPrev={handlePrev} />
            )}
            {step === 3 && (
              <MaturityStep formData={formData} setFormData={setFormData} onNext={handleNext} onPrev={handlePrev} />
            )}
            {step === 4 && (
              <ContactStep formData={formData} setFormData={setFormData} onPrev={handlePrev} onSubmit={handleSubmit} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile Sticky Footer (Hidden on Desktop) - Only visible when form is in view */}
      <AnimatePresence>
        {isInView && (
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:hidden fixed bottom-0 left-0 w-full p-4 pb-6 bg-[#0E1116] border-t border-[#2C3647] z-50 flex gap-3"
          >
            {step > 1 && (
              <Button 
                variant="outline" 
                onClick={handlePrev} 
                className="bg-transparent border-[#2C3647] text-[#AAB2BF] hover:bg-[#1B2433] hover:text-white px-5 h-12 rounded-[4px] shadow-none"
              >
                Back
              </Button>
            )}
            <Button 
              onClick={step === 4 ? handleSubmit : handleNext} 
              className="flex-1 bg-[#E6EAF0] hover:bg-white text-[#0E1116] h-12 rounded-[4px] font-medium shadow-none border-none"
            >
              {step === 4 ? "Submit Diagnostic" : "Next"}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};