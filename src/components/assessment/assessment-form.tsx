"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { AssessmentFormData } from "./types";
import { ProfileStep } from "./profile-step";
import { OperationsStep } from "./operations-step";
import { MaturityStep } from "./maturity-step";
import { ContactStep } from "./contact-step";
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

  const containerRef = useRef<HTMLFormElement>(null);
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error("Form submission error", error);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full md:border md:border-[#2C3647] md:bg-[#151A22] md:rounded-[4px] p-12 text-center md:shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
      >
        <h3 className="text-[24px] font-semibold text-[#E6EAF0] mb-6">
          Thank you.
        </h3>
        <div className="space-y-4 text-[16px] text-[#AAB2BF]">
          <p>Your message has been received. Our team will review your request and respond shortly.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <form 
      onSubmit={handleSubmit}
      ref={containerRef}
      className="w-full md:border md:border-[#2C3647] md:bg-[#151A22] md:rounded-[4px] overflow-hidden md:shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
    >
      {/* Web3Forms Hidden Fields */}
      <input type="hidden" name="access_key" value="1610bec9-a47c-4f1c-a4c5-6b1df6eb28c7" />
      <input type="checkbox" name="botcheck" style={{ display: 'none' }} />
      <input type="hidden" name="page_source" value="assessment-page" />
      <input type="hidden" name="message" value="Infrastructure Assessment Submission" />

      {/* Hidden fields for all assessment data (name and email are in contact-step) */}
      <input type="hidden" name="agency_size" value={formData.agencySize} />
      <input type="hidden" name="client_volume" value={formData.clientVolume} />
      <input type="hidden" name="service_focus" value={formData.serviceFocus} />
      <input type="hidden" name="revenue_range" value={formData.revenueRange} />
      <input type="hidden" name="automation_usage" value={formData.automationUsage} />
      <input type="hidden" name="dev_resources" value={formData.devResources} />
      <input type="hidden" name="bottleneck" value={formData.bottleneck} />
      <input type="hidden" name="maturity_automation" value={formData.maturity.automation} />
      <input type="hidden" name="maturity_reporting" value={formData.maturity.reporting} />
      <input type="hidden" name="maturity_tooling" value={formData.maturity.tooling} />
      <input type="hidden" name="maturity_predictability" value={formData.maturity.predictability} />
      <input type="hidden" name="role" value={formData.role} />
      <input type="hidden" name="urgency" value={formData.urgency} />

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
              <ContactStep formData={formData} setFormData={setFormData} onPrev={handlePrev} />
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
                type="button"
                variant="outline" 
                onClick={handlePrev} 
                className="bg-transparent border-[#2C3647] text-[#AAB2BF] hover:bg-[#1B2433] hover:text-white px-5 h-12 rounded-[4px] shadow-none"
              >
                Back
              </Button>
            )}
            <Button 
              type={step === 4 ? "submit" : "button"}
              onClick={step === 4 ? undefined : handleNext} 
              className="flex-1 bg-[#E6EAF0] hover:bg-white text-[#0E1116] h-12 rounded-[4px] font-medium shadow-none border-none"
            >
              {step === 4 ? "Submit Diagnostic" : "Next"}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

    </form>
  );
};