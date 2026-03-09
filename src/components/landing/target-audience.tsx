"use client";

import { ScrollAnimation } from "../scroll-animation";

const environments = [
  {
    title: "Marketing Agencies",
    description: "Coordinate campaigns, reporting pipelines, and asset delivery across multiple client accounts.",
    capabilities: [
      "campaign deployment workflows",
      "cross-channel reporting automation",
      "asset coordination systems"
    ]
  },
  {
    title: "Web Development Agencies",
    description: "Support project delivery, backend systems, and client platform deployments at scale.",
    capabilities: [
      "development workflow systems",
      "deployment automation",
      "client project pipelines"
    ]
  },
  {
    title: "SEO, GEO & Search Agencies",
    description: "Manage technical audits, content pipelines, and search performance monitoring across large client portfolios.",
    capabilities: [
      "technical audit automation",
      "content production pipelines",
      "search performance tracking"
    ]
  },
  {
    title: "AI & Automation Consultancies",
    description: "Deploy AI workflows and business process automation systems for companies seeking operational efficiency.",
    capabilities: [
      "AI workflow orchestration",
      "automation frameworks",
      "system integrations and APIs"
    ]
  },
  {
    title: "Digital Product & SaaS Teams",
    description: "Support backend tooling, data pipelines, and internal operational systems for growing products.",
    capabilities: [
      "internal tooling systems",
      "analytics and reporting layers",
      "automation frameworks"
    ]
  },
  {
    title: "Service-Based Businesses",
    description: "Enable scalable delivery systems and operational visibility for consulting and B2B service firms.",
    capabilities: [
      "client workflow automation",
      "delivery pipeline tracking",
      "operational reporting systems"
    ]
  }
];

export const TargetAudience = () => {
  return (
    <section className="py-[100px] md:py-[140px] bg-infra-black border-t border-section-divider">
      <div className="container px-6 mx-auto max-w-[1200px]">
        <ScrollAnimation>
          <div className="flex flex-col items-center text-center mb-[64px] md:mb-[80px] max-w-[800px] mx-auto">
            <h2 className="text-[32px] md:text-[40px] font-semibold tracking-tight text-primary-text mb-5">
              Built for Teams Operating at Scale
            </h2>
            <p className="text-[16px] md:text-[18px] text-secondary-text leading-relaxed">
              Systems designed for organizations managing complex delivery pipelines, automation workflows, and increasing operational demand.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {environments.map((env, index) => (
            <ScrollAnimation key={index} delay={index * 0.1} yOffset={12}>
              <div className="group relative bg-[#0A0C10] border border-[#1F2937] p-8 rounded-[8px] transition-all duration-300 ease-out hover:border-[#3A4659] hover:bg-[#0D1017] hover:-translate-y-[2px] flex flex-col h-full">
                
                <h3 className="text-[17px] font-medium text-[#E6EAF0] group-hover:text-white transition-colors duration-300 mb-3">
                  {env.title}
                </h3>
                
                <p className="text-[14px] text-[#AAB2BF] leading-relaxed mb-8 flex-grow">
                  {env.description}
                </p>

                <div className="pt-6 border-t border-[#1F2937]">
                  <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                    Capabilities
                  </div>
                  <ul className="space-y-2.5">
                    {env.capabilities.map((cap, i) => (
                      <li key={i} className="flex items-start text-[13px] text-[#AAB2BF]">
                        <span className="mr-3 text-[#4B5563] mt-[2px]">—</span>
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};