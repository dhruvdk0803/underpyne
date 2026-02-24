"use client";

import { ScrollAnimation } from "../scroll-animation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const layers = [
  {
    id: "layer-1",
    title: "Automation & Intelligence Layer",
    purpose: "Increase delivery capacity through structured automation and applied AI systems.",
    capabilities: [
      "Workflow automation architecture",
      "AI agent development",
      "Delivery task orchestration systems",
      "Intelligent resource allocation models",
      "Automated client reporting systems",
      "Internal productivity agents",
      "CRM and pipeline automation",
      "SOP-to-automation system mapping",
      "Predictive workload forecasting",
      "AI-assisted QA systems",
    ],
    tech: ["Python", "LangChain", "Multi-agent orchestration", "Open-source LLM frameworks", "Custom LLM pipelines"],
  },
  {
    id: "layer-2",
    title: "Application & Systems Layer",
    purpose: "Build scalable internal and client-facing systems that support operational growth.",
    capabilities: [
      "Web application architecture",
      "Internal dashboard systems",
      "Client portal infrastructure",
      "White-label SaaS frameworks",
      "Headless CMS architecture",
      "API design and integrations",
      "Multi-tenant system architecture",
      "Custom backend development",
      "Authentication and access control systems",
      "Workflow management platforms",
    ],
    tech: ["Next.js", "Node.js", "PostgreSQL", "Supabase", "REST & GraphQL APIs"],
  },
  {
    id: "layer-3",
    title: "Cloud & Performance Layer",
    purpose: "Ensure infrastructure speed, reliability, and scalable deployment environments.",
    capabilities: [
      "Cloud infrastructure architecture",
      "Managed Kubernetes environments",
      "Auto-scaling configuration",
      "Global CDN architecture",
      "Edge caching systems",
      "Serverless deployment models",
      "CI/CD pipeline implementation",
      "Environment management systems",
      "Infrastructure as Code",
      "Observability and monitoring frameworks",
    ],
    tech: ["Kubernetes", "Docker", "Cloudflare", "Redis", "AWS / GCP / Vercel"],
  },
  {
    id: "layer-4",
    title: "Data & Reliability Layer",
    purpose: "Maintain resilient systems that provide visibility, control, and uptime assurance.",
    capabilities: [
      "High-availability database design",
      "Backup and disaster recovery architecture",
      "Data pipeline development",
      "Real-time analytics integration",
      "Delivery performance dashboards",
      "SLA-based uptime systems",
      "Log aggregation and monitoring",
      "Security hardening practices",
      "Access control architecture",
    ],
    tech: ["PostgreSQL", "Redis", "Cloud monitoring systems", "Event-driven architecture"],
  },
  {
    id: "layer-5",
    title: "Performance & Growth Infrastructure",
    purpose: "Engineer scalable growth systems that drive measurable acquisition and performance.",
    capabilities: [
      "SEO system architecture",
      "Funnel framework development",
      "Conversion tracking infrastructure",
      "Attribution modeling systems",
      "Campaign automation architecture",
      "Technical SEO implementation",
      "Growth experimentation frameworks",
    ],
    tech: ["Search Console", "Analytics platforms", "Tag management systems", "Automation engines"],
  },
  {
    id: "layer-6",
    title: "Creative Production Infrastructure",
    purpose: "Design scalable production systems for visual, motion, and content delivery.",
    capabilities: [
      "Scalable design production systems",
      "Motion graphics production workflows",
      "Video editing pipelines",
      "Creative asset management systems",
      "White-label content production frameworks",
      "Template-driven brand asset systems",
    ],
  },
  {
    id: "layer-7",
    title: "Lifecycle & Retention Systems",
    purpose: "Automate and optimize long-term client engagement and retention processes.",
    capabilities: [
      "Email automation architecture",
      "CRM lifecycle systems",
      "Repputation monitoring systems",
      "Retention automation workflows",
      "Client engagement pipelines",
      "Review and reputation automation systems",
    ],
  },
];

export const InfrastructureCapabilities = () => {
  return (
    <section id="capabilities" className="py-24 bg-infra-black border-t border-section-divider">
      <div className="container px-4 mx-auto max-w-[900px]">
        <ScrollAnimation>
          <div className="mb-16">
            <h2 className="mb-6 text-[32px] md:text-[40px] font-semibold tracking-tight text-primary-text">
              Operational Systems Architecture
            </h2>
            <div className="max-w-[680px] space-y-4 text-[16px] text-secondary-text leading-relaxed">
              <p>
                Underpyne designs and operates the automation, application, cloud, growth, and lifecycle systems that enable agencies to scale delivery without expanding internal teams.
              </p>
              <p className="font-medium text-primary-text">
                This is not service support.<br />
                It is embedded operational infrastructure.
              </p>
            </div>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.1}>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {layers.map((layer) => (
              <AccordionItem
                key={layer.id}
                value={layer.id}
                className="bg-[#151A22] border border-[#2A313C] rounded-[8px] overflow-hidden transition-colors duration-300 hover:border-[#3A5CCC]/40 data-[state=open]:border-[#3A5CCC]/60 shadow-none"
              >
                <AccordionTrigger className="px-7 py-7 hover:no-underline text-[18px] font-semibold text-primary-text data-[state=open]:pb-4 transition-all">
                  {layer.title}
                </AccordionTrigger>
                <AccordionContent className="px-7 pb-7 pt-0">
                  <div className="flex flex-col">
                    <p className="text-[14px] text-[#A3ACB9] max-w-[680px] mb-8 leading-relaxed">
                      {layer.purpose}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mb-8">
                      {layer.capabilities.map((cap, i) => (
                        <div key={i} className="flex items-start text-[14px] text-primary-text">
                          <span className="mr-3 text-[#2A313C] font-mono mt-[2px]">›</span>
                          <span className="leading-snug">{cap}</span>
                        </div>
                      ))}
                    </div>

                    {layer.tech && (
                      <div className="pt-6 border-t border-[#2A313C]">
                        <div className="text-[12px] uppercase tracking-[0.12em] text-[#7E8794] mb-3 font-medium">
                          Technology Stack
                        </div>
                        <div className="text-[13px] text-[#A3ACB9] leading-relaxed">
                          {layer.tech.join(" • ")}
                        </div>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="mt-16 pt-12 border-t border-[#232A35] text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-[15px] text-secondary-text max-w-[600px] leading-relaxed">
              Underpyne operates as a dedicated infrastructure layer inside growth-focused agencies, absorbing operational complexity while protecting internal focus.
            </p>
            <a 
              href="#" 
              className="text-[15px] font-medium text-[#A3ACB9] hover:text-primary-text hover:underline underline-offset-4 transition-all whitespace-nowrap"
            >
              Explore Full Architecture →
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};