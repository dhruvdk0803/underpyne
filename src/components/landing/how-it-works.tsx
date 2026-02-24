"use client";

import { ScrollAnimation } from "../scroll-animation";

const steps = [
  {
    step: "01",
    title: "Audit",
    description: "We perform a deep analysis of your current operational workflows, systems, and delivery bottlenecks.",
  },
  {
    step: "02",
    title: "Design",
    description: "A bespoke infrastructure plan is designed to address key constraints and unlock capacity.",
  },
  {
    step: "03",
    title: "Deploy",
    description: "We deploy the new systems, integrating them seamlessly with your existing tools and processes.",
  },
  {
    step: "04",
    title: "Operate",
    description: "Ongoing management and optimization to ensure the infrastructure scales with your agency's growth.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="process" className="py-24 bg-infra-black border-t border-section-divider">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <ScrollAnimation>
          <h2 className="mb-16 text-[32px] font-semibold tracking-tight text-left text-primary-text">
            Process & Methodology
          </h2>
        </ScrollAnimation>
        
        <div className="flex flex-col w-full max-w-3xl">
          {steps.map((step, index) => (
            <ScrollAnimation key={index} delay={index * 0.1}>
              <div className="flex flex-col py-8 border-t border-section-divider sm:flex-row sm:items-start gap-6">
                <div className="flex-shrink-0 w-12 text-sm font-mono text-muted-text pt-1">
                  {step.step}
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold text-primary-text mb-2">{step.title}</h3>
                  <p className="text-[14px] text-muted-text leading-relaxed max-w-xl">{step.description}</p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
          <div className="w-full h-px bg-section-divider"></div>
        </div>
      </div>
    </section>
  );
};