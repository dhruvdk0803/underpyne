"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AssessmentFormData } from "./types";
import { ProfileStep } from "./profile-step";
import { OperationsStep } from "./operations-step";
import { MaturityStep } from "./maturity-step";
import { ContactStep } from "./contact-step";
import { ResultView } from "./result-view";

export const AssessmentForm = () => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [efficiencyScore, setEfficiencyScore] = useState(0);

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

  const handleNext = () => setStep((s) => Math.min(s + 1, 4));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = () => {
    const base = 65;
    const variance = Math.floor(Math.random() * 15);
    setEfficiencyScore(base + variance);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return <ResultView efficiencyScore={efficiencyScore} />;
  }

  return (
    <div className="border border-[#2C3647] bg-[#151A22] rounded-[4px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
      {/* Progress Bar */}
      <div className="flex items-center border-b border-[#2C3647] bg-[#0E1116] overflow-x-auto hide-scrollbar">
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

      {/* Form Content */}
      <div className="p-8 md:p-12 min-h-[400px] flex flex-col">
        <AnimatePresence mode="wait">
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
        </AnimatePresence>
      </div>
    </div>
  );
};