"use client";

import { ScrollAnimation } from "../scroll-animation";

const outcomes = [
  {
    label: "Automation Layer",
    title: "Structured Automation",
    description: "Reduces manual coordination across delivery workflows and operational tasks."
  },
  {
    label: "Operational Visibility",
    title: "Performance Monitoring",
    description: "Provides clear reporting and monitoring across delivery pipelines and client operations."
  },
  {
    label: "Scalable Systems",
    title: "Infrastructure Capacity",
    description: "Backend systems designed to increase delivery output without increasing headcount."
  },
  {
    label: "Execution Stability",
    title: "Reliable Operations",
    description: "Infrastructure environments built for consistent execution as operational complexity increases."
  }
];

export const InfrastructureOutcomes = () => {
  return (
    <section className="py-[100px] md:py-[140px] bg-infra-black relative z-10">
      <div className="container px-6 mx-auto max-w-[1200px]">
        <ScrollAnimation>
          <h3 className="text-center text-[13px] md:text-[14px] font-medium tracking-wide text-[#7E8794] mb-[64px] md:mb-[80px]">
            Infrastructure That Expands Operational Capacity
          </h3>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {outcomes.map((outcome, index) => (
            <ScrollAnimation key={index} delay={index * 0.1}>
              <div className="flex flex-col h-full border-t border-[#2C3647] pt-6 hover:border-[#4B5563] transition-colors duration-300">
                <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                  {outcome.label}
                </div>
                <h4 className="text-[16px] font-medium text-[#E6EAF0] mb-3">
                  {outcome.title}
                </h4>
                <p className="text-[14px] text-[#AAB2BF] leading-relaxed">
                  {outcome.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};