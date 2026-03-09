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
      
      {/* Faint Infrastructure Background Grid & Connectors */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-center">
        <div 
          className="w-full h-full opacity-[0.2]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #1F2937 1px, transparent 1px),
              linear-gradient(to bottom, #1F2937 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, #000 10%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, #000 10%, transparent 100%)',
          }}
        />
      </div>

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

        <div className="relative">
          {/* Subtle Horizontal Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-[5%] right-[5%] h-px bg-gradient-to-r from-transparent via-[#2A313C] to-transparent -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative z-10">
            {outcomes.map((outcome, index) => (
              <ScrollAnimation key={index} delay={index * 0.1} yOffset={12}>
                <div className="group relative bg-[#0A0C10] border border-[#1F2937] p-8 rounded-[8px] transition-all duration-300 ease-out hover:border-[#4B5563] hover:bg-[#0D1017] hover:-translate-y-[2px] flex flex-col h-full overflow-hidden">
                  
                  {/* Hover Top Highlight Line */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#3A5CCC]/0 to-transparent group-hover:via-[#3A5CCC]/40 transition-all duration-500" />

                  <div className="flex items-center gap-2 text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-6">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1F2937] group-hover:bg-[#3A5CCC] transition-colors duration-300" />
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
        
      </div>
    </section>
  );
};