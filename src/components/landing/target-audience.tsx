"use client";

import { ScrollAnimation } from "../scroll-animation";

const cards = [
  {
    title: "Scaling Agencies",
    description: "Agencies managing expanding client portfolios and increasing service demand.\n\nDelivery complexity rises as volume grows.",
  },
  {
    title: "Teams Experiencing Delivery Bottlenecks",
    description: "Operations slow as workload expands.\n\nManual processes begin to limit output.",
  },
  {
    title: "Founders Avoiding Excessive Hiring",
    description: "Leaders who want to increase delivery capacity without increasing headcount.\n\nGrowth without structural inflation.",
  },
  {
    title: "Growth-Focused Digital Firms",
    description: "Performance-driven teams requiring stable backend execution across multiple clients.\n\nSystems must support consistent output.",
  },
  {
    title: "Agencies Operating at High Velocity",
    description: "Teams moving quickly across campaigns, launches, and deliverables.\n\nInfrastructure must deploy fast without compromising control.",
  },
  {
    title: "Operations-Driven Leadership Teams",
    description: "Decision-makers who prioritize structure, efficiency, and measurable execution.\n\nScaling through systems, not reaction.",
  },
];

export const TargetAudience = () => {
  return (
    <section className="pt-[120px] pb-[140px] bg-[#0F1623] border-t border-white/5">
      <div className="container px-4 mx-auto max-w-[1200px]">
        <ScrollAnimation>
          <div className="flex flex-col items-center text-center">
            <div className="text-[12px] tracking-[2px] text-[#6B7280] mb-[16px] uppercase font-medium">
              Target Profile
            </div>
            
            <h2 className="text-[36px] md:text-[42px] font-semibold text-primary-text mb-[24px] tracking-tight">
              Who Underpyne Is Built For
            </h2>
            
            <div className="max-w-[680px] mx-auto text-[16px] text-[#9CA3AF] leading-[1.65] mb-[56px] whitespace-pre-wrap">
              Underpyne is built for agencies operating at scale.{"\n\n"}
              Growth increases complexity.{"\n"}
              Delivery systems begin to strain.{"\n"}
              Execution speed becomes critical.{"\n\n"}
              Infrastructure becomes necessary.
            </div>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px]">
          {cards.map((card, index) => (
            <ScrollAnimation key={index} delay={index * 0.1}>
              <div className="bg-[#1B2433] border border-[#2C3647] rounded-[10px] p-[36px] h-full transition-all duration-[180ms] ease-in-out lg:hover:-translate-y-[2px] lg:hover:border-[#4B5563]">
                <h3 className="text-[18px] font-semibold text-[#E6EAF0] mb-[14px] tracking-[0.2px]">
                  {card.title}
                </h3>
                <p className="text-[15px] text-[#AAB2BF] leading-[1.6] whitespace-pre-wrap">
                  {card.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};