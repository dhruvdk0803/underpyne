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
    <section className="relative pt-[100px] md:pt-[140px] bg-infra-black border-b border-[#232A35] overflow-hidden">
      
      {/* Subtle Radial Glow behind headline */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at 50% 0%, rgba(58,92,204,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }}
      />

      <div className="container relative z-10 px-6 mx-auto max-w-[1200px] pb-[100px] md:pb-[140px]">
        
        <ScrollAnimation>
          <div className="flex flex-col items-center text-center mb-[64px] md:mb-[80px] max-w-[800px] mx-auto">
            <h2 className="text-[28px] md:text-[36px] font-semibold tracking-tight text-primary-text mb-5">
              Operational Systems That Scale Delivery
            </h2>
            <p className="text-[16px] md:text-[18px] text-secondary-text leading-relaxed">
              Operational systems designed to increase delivery capacity without increasing internal headcount.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative z-10">
          {outcomes.map((outcome, index) => (
            <ScrollAnimation key={index} delay={index * 0.1} yOffset={12}>
              <div className="group relative bg-[#0A0C10] border border-[#1F2937] p-8 rounded-[8px] transition-all duration-300 ease-out hover:border-[#3A4659] hover:bg-[#0D1017] hover:-translate-y-[2px] flex flex-col h-full">
                
                <div className="flex items-center gap-2.5 text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-6">
                  {/* System Status Indicator (Dormant until hover) */}
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-2.5 h-2.5 bg-[#4E6EF2] rounded-full blur-[3px] opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                    <div className="relative w-1.5 h-1.5 bg-[#4B5563] group-hover:bg-[#4E6EF2] rounded-full transition-colors duration-300" />
                  </div>
                  {outcome.label}
                </div>
                
                <h3 className="text-[17px] font-medium text-[#E6EAF0] group-hover:text-white transition-colors duration-300 mb-3">
                  {outcome.title}
                </h3>
                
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