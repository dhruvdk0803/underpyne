"use client";

import { useState, useEffect, useRef } from "react";
import { ScrollAnimation } from "../scroll-animation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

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
  const [mobileActiveLayer, setMobileActiveLayer] = useState<string | null>(layers[0].id);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Only run intersection observer on desktop
    if (window.innerWidth < 1024) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLayerId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
      }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const targetPosition = element.getBoundingClientRect().top + window.scrollY - 120;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 400;
    let start: number | null = null;

    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    const animation = (currentTime: number) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);

      window.scrollTo(0, startPosition + distance * easeOut(progress));

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  const handleMobileToggle = (id: string) => {
    const isOpening = mobileActiveLayer !== id;
    setMobileActiveLayer(isOpening ? id : null);

    if (isOpening) {
      setTimeout(() => {
        const element = document.getElementById(`mobile-${id}`);
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 260); // Wait for expand animation to finish
    }
  };

  return (
    <section id="capabilities" className="pt-[120px] pb-[140px] bg-infra-black border-t border-section-divider">
      <div className="container px-6 mx-auto max-w-[1200px]">
        <ScrollAnimation>
          <div className="flex flex-col items-center text-center mb-[100px]">
            <h2 className="text-[36px] lg:text-[48px] font-semibold text-primary-text mb-[32px] leading-[1.1]">
              Operational Systems Architecture
            </h2>
            <div className="max-w-[760px] flex flex-col items-center">
              <p className="text-[16px] text-secondary-text leading-relaxed mb-[24px]">
                Underpyne designs and operates the automation, application, cloud, growth, and lifecycle systems that allow agencies to scale delivery without expanding internal teams.
              </p>
              <p className="text-[15px] font-medium text-[#A3ACB9] leading-relaxed">
                This is not service support.<br />
                It is embedded operational infrastructure.
              </p>
            </div>
          </div>
        </ScrollAnimation>

        {/* DESKTOP LAYOUT (Scroll-Spy) */}
        <div className="hidden lg:grid grid-cols-[28%_1fr] gap-[80px]">
          {/* Left Column — Sticky Layer Index Navigation */}
          <div className="relative">
            <div className="sticky top-[120px] pl-6">
              <div className="absolute left-0 top-2 bottom-12 w-[2px] bg-[#232A35]">
                <div
                  className="absolute left-0 w-full bg-[#3A4252] transition-all duration-300 ease-out"
                  style={{
                    height: `${100 / layers.length}%`,
                    top: `${(layers.findIndex((l) => l.id === activeLayerId) / layers.length) * 100}%`,
                  }}
                />
              </div>

              <div className="flex flex-col">
                {layers.map((layer, index) => (
                  <div
                    key={layer.id}
                    onClick={() => scrollToSection(layer.id)}
                    className="group cursor-pointer"
                  >
                    <div className="text-[42px] font-semibold text-white/5 leading-none mb-2">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div
                      className={`text-[16px] font-medium mb-[48px] transition-colors duration-200 ${
                        activeLayerId === layer.id
                          ? "text-[#E6EAF0]"
                          : "text-[#9AA3AF] group-hover:text-[#C0C8D4]"
                      }`}
                    >
                      {layer.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Stacked Layer Content */}
          <div className="flex flex-col">
            {layers.map((layer, index) => (
              <div
                key={layer.id}
                id={layer.id}
                ref={(el) => {
                  sectionRefs.current[index] = el;
                }}
                className={`flex flex-col ${
                  index !== 0
                    ? "mt-[120px] pt-[120px] border-t border-[#232A35]"
                    : ""
                }`}
              >
                <h3 className="text-[22px] font-semibold mb-[16px] text-primary-text">
                  {layer.title}
                </h3>
                <p className="text-[14px] text-[#9AA3AF] max-w-[720px] mb-[32px] leading-relaxed">
                  {layer.purpose}
                </p>

                <div className="grid grid-cols-2 gap-[20px]">
                  {layer.capabilities.map((cap, i) => (
                    <div key={i} className="flex items-start text-[14px] text-[#9AA3AF]">
                      <div className="w-1.5 h-1.5 bg-[#9AA3AF] mt-1.5 mr-3 shrink-0" />
                      <span className="leading-snug">{cap}</span>
                    </div>
                  ))}
                </div>

                {layer.tech && (
                  <div className="mt-[40px] pt-[24px] border-t border-[#232A35]">
                    <div className="text-[12px] uppercase tracking-[0.12em] text-[#6B7280] mb-3 font-medium">
                      Technology Stack
                    </div>
                    <div className="text-[14px] text-[#9AA3AF] leading-relaxed">
                      {layer.tech.join(" • ")}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE LAYOUT (Collapsible Index) */}
        <div className="block lg:hidden w-full border-t border-[#232A35]">
          {layers.map((layer, index) => {
            const isOpen = mobileActiveLayer === layer.id;
            return (
              <div key={layer.id} id={`mobile-${layer.id}`} className="border-b border-[#232A35]">
                <button
                  onClick={() => handleMobileToggle(layer.id)}
                  className="w-full flex items-center justify-between min-h-[72px] py-4 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[28px] font-semibold text-[rgba(255,255,255,0.08)] leading-none">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[16px] font-medium text-[#E6EAF0]">
                      {layer.title}
                    </span>
                  </div>
                  {/* Static icons to avoid spin animation, just swap them */}
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#6B7280] shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#6B7280] shrink-0 ml-4" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-[24px] pb-[16px]">
                        <h3 className="text-[18px] font-semibold mb-[12px] text-primary-text">
                          {layer.title}
                        </h3>
                        <p className="text-[14px] text-[#9AA3AF] mb-[24px] leading-relaxed">
                          {layer.purpose}
                        </p>

                        <div className="flex flex-col gap-[14px]">
                          {layer.capabilities.map((cap, i) => (
                            <div key={i} className="flex items-start text-[14px] text-[#9AA3AF]">
                              <div className="w-1.5 h-1.5 bg-[#9AA3AF] mt-1.5 mr-3 shrink-0" />
                              <span className="leading-snug">{cap}</span>
                            </div>
                          ))}
                        </div>

                        {layer.tech && (
                          <div className="mt-[32px] pt-[24px] border-t border-[#232A35]">
                            <div className="text-[12px] uppercase tracking-[0.12em] text-[#6B7280] mb-3 font-medium">
                              Technology Stack
                            </div>
                            <div className="text-[14px] text-[#9AA3AF] leading-relaxed">
                              {layer.tech.join(" • ")}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};