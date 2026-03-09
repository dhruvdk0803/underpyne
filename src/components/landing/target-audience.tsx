"use client";

import { ScrollAnimation } from "../scroll-animation";

const audiences = [
  {
    title: "Performance Marketing",
    description: "Standardize asset coordination, campaign deployment, and cross-channel reporting for high-spend accounts."
  },
  {
    title: "SEO & Search Agencies",
    description: "Automate technical audits, content pipelines, and performance tracking to manage more campaigns per specialist."
  },
  {
    title: "Creative & Production",
    description: "Streamline design workflows, client feedback loops, and multi-format asset delivery at scale."
  },
  {
    title: "Full-Service Digital",
    description: "Bridge departmental silos with unified data pipelines, resource allocation models, and cross-functional visibility."
  }
];

export const TargetAudience = () => {
  return (
    <section className="py-[100px] md:py-[140px] bg-infra-black border-t border-section-divider">
      <div className="container px-6 mx-auto max-w-[1200px]">
        <ScrollAnimation>
          <div className="flex flex-col items-center text-center mb-[64px] md:mb-[80px]">
            <h2 className="text-[32px] md:text-[40px] font-semibold tracking-tight text-primary-text mb-4">
              Built for Scaling Agencies
            </h2>
            <p className="text-[16px] text-secondary-text max-w-[600px]">
              Infrastructure designed for teams managing high client volumes, complex delivery pipelines, and growing operational overhead.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {audiences.map((audience, index) => (
            <ScrollAnimation key={index} delay={index * 0.1}>
              <div className="bg-[#151A22] border border-[#2A313C] p-8 rounded-[6px] hover:border-[#4B5563] transition-colors duration-300 h-full flex flex-col">
                <div className="w-2 h-2 bg-[#4B5563] mb-6 rounded-[1px]" />
                <h3 className="text-[18px] font-medium text-[#E6EAF0] mb-3">
                  {audience.title}
                </h3>
                <p className="text-[14px] text-[#AAB2BF] leading-relaxed">
                  {audience.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};