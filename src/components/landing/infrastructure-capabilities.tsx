"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollAnimation } from "../scroll-animation";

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
      "Reputation monitoring systems",
      "Retention automation workflows",
      "Client engagement pipelines",
      "Review and reputation automation systems",
    ],
  },
];

export const InfrastructureCapabilities = () => {
  const [activeLayerId, setActiveLayerId] = useState(layers[0].id);
  const activeLayer = layers.find((l) => l.id === activeLayerId) || layers[0];

  return (
    <section id="capabilities" className="py-24 bg-infra-black border-t border-section-divider">
      <div className="container px-4 mx-auto max-w-[1200px]">
        <ScrollAnimation>
          <div className="flex flex-col items-center text-center mb-[100px]">
            <h2 className="text-[48px] font-semibold text-primary-text mb-[80px]">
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
          <div className="grid grid-cols-1 md:grid-cols-[28%_1fr] gap-[60px]">
            
            {/* Left Column — Layer Index Navigation */}
            <div className="flex flex-col">
              {layers.map((layer, index) => (
                <div
                  key={layer.id}
                  onClick={() => setActiveLayerId(layer.id)}
                  className="group cursor-pointer"
                >
                  <div className="text-[42px] font-semibold text-white/5 leading-none mb-2">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div
                    className={`text-[16px] font-semibold mb-[40px] transition-colors duration-200 ${
                      activeLayerId === layer.id
                        ? "text-[#E6EAF0]"
                        : "text-[#A3ACB9] group-hover:text-[#C0C8D4]"
                    }`}
                  >
                    {layer.title}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column — Active Layer Content */}
            <div className="md:border-l md:border-[#232A35] md:pl-[48px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLayer.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="text-[22px] font-semibold mb-[16px] text-primary-text">
                    {activeLayer.title}
                  </h3>
                  <p className="text-[14px] text-[#A3ACB9] max-w-[680px] mb-[32px]">
                    {activeLayer.purpose}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[18px] gap-x-8">
                    {activeLayer.capabilities.map((cap, i) => (
                      <div key={i} className="flex items-start text-[14px] text-primary-text">
                        <div className="w-1 h-1 bg-[#A3ACB9] mt-2 mr-3 shrink-0" />
                        <span className="leading-snug">{cap}</span>
                      </div>
                    ))}
                  </div>

                  {activeLayer.tech && (
                    <div className="mt-[40px] pt-[20px] border-t border-[#232A35]">
                      <div className="text-[12px] uppercase tracking-[0.12em] text-[#7E8794] mb-3 font-medium">
                        Technology Stack
                      </div>
                      <div className="text-[14px] text-[#A3ACB9] leading-relaxed">
                        {activeLayer.tech.join(" • ")}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            
          </div>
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