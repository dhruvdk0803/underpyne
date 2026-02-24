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
    <section id="process" className="py-24 bg-infra-black border-t border-section-divider">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <ScrollAnimation>
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-[32px] font-semibold tracking-tight text-primary-text">
              Deployment Pipeline
            </h2>
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#0F172A] border border-border-divider">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-muted-text uppercase tracking-wider">System Active</span>
            </div>
          </div>
        </ScrollAnimation>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-[15px] left-[30px] right-[calc(100%/4+30px)] h-px bg-border-divider z-0" />

          {steps.map((step, index) => (
            <ScrollAnimation key={index} delay={index * 0.1} className="relative z-10">
              <div className="flex flex-col">
                <div className="flex items-center mb-6">
                  <div className="flex items-center justify-center w-8 h-8 rounded-[4px] bg-structured-slate border border-border-divider text-xs font-mono text-muted-text z-10">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-[16px] font-semibold text-primary-text mb-3">{step.title}</h3>
                <p className="text-[14px] text-muted-text leading-relaxed pr-4">{step.description}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};