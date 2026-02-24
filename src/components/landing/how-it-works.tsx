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
    <section id="process" className="py-[72px] md:py-[90px] lg:py-[120px] bg-structured-slate border-t border-white/5">
      <div className="container px-4 mx-auto max-w-[1200px]">
        <ScrollAnimation>
          <h2 className="mb-24 text-4xl font-semibold tracking-tight text-center text-primary-text md:text-5xl max-w-[820px] mx-auto">
            How It Works
          </h2>
        </ScrollAnimation>
        
        <div className="relative">
          <div className="absolute top-4 left-0 w-full h-px bg-border-divider hidden lg:block"></div>
          <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <ScrollAnimation key={index} delay={index * 0.1}>
                <div className="relative text-center lg:text-left">
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-full flex justify-center lg:justify-start items-center">
                    <div className="w-8 h-8 rounded-full bg-structured-slate border border-border-divider flex items-center justify-center z-10">
                      <span className="text-xs font-mono text-muted-text">{step.step}</span>
                    </div>
                  </div>
                  <div className="p-8 border rounded-2xl bg-infra-black border-border-divider h-full">
                    <h3 className="mb-2 text-xl font-semibold text-primary-text">{step.title}</h3>
                    <p className="text-muted-text">{step.description}</p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};