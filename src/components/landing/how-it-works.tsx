"use client";

import { ScrollAnimation } from "../scroll-animation";

const steps = [
  {
    step: "01",
    title: "Audit",
    description: "Deep analysis of current operational workflows, systems, and delivery bottlenecks.",
  },
  {
    step: "02",
    title: "Design",
    description: "Bespoke infrastructure plan designed to address key constraints and unlock capacity.",
  },
  {
    step: "03",
    title: "Deploy",
    description: "Seamless deployment and integration with your existing tools and processes.",
  },
  {
    step: "04",
    title: "Operate",
    description: "Ongoing management and optimization to ensure infrastructure scales with growth.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="process" className="py-24 bg-infra-black border-t border-section-divider overflow-hidden">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <ScrollAnimation>
          <div className="flex flex-col items-center mb-20 text-center">
            <h2 className="text-[32px] md:text-[40px] font-semibold tracking-tight text-primary-text">
              Deployment Pipeline
            </h2>
          </div>
        </ScrollAnimation>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-[24px] left-[10%] right-[calc(100%/4+10%)] h-px bg-border-divider z-0" />

          {steps.map((step, index) => (
            <ScrollAnimation key={index} delay={index * 0.1} className="relative z-10">
              <div className="relative flex flex-col pt-6 md:pt-10">
                {/* Large Faint Background Number */}
                <div className="absolute top-[-20px] md:top-[-10px] left-[-10px] text-[80px] md:text-[100px] font-bold leading-none text-[#1C222C] select-none z-0 tracking-tighter">
                  {step.step}
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-[18px] font-semibold text-primary-text mb-3">{step.title}</h3>
                  <p className="text-[14px] text-muted-text leading-relaxed md:pr-4">{step.description}</p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};