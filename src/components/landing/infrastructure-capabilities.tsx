"use client";

import { Cpu, Code, Server } from "lucide-react";
import { ScrollAnimation } from "../scroll-animation";

const capabilities = [
  {
    icon: Cpu,
    title: "AI & Automation Systems",
    points: [
      "Automated project management",
      "Intelligent resource allocation",
      "Predictive analytics for delivery",
      "Client communication bots",
    ],
    tech: ["Python", "LangChain", "Llama 3", "OpenAI API"],
  },
  {
    icon: Code,
    title: "Technical Development",
    points: [
      "Headless CMS implementation",
      "Custom API integrations",
      "Scalable web application architecture",
      "Performance optimization",
    ],
    tech: ["Next.js", "Node.js", "Postgres", "Supabase"],
  },
  {
    icon: Server,
    title: "Performance Infrastructure",
    points: [
      "Managed Kubernetes clusters",
      "Global CDN and edge caching",
      "Serverless function deployment",
      "High-availability databases",
    ],
    tech: ["Kubernetes", "Redis", "Cloudflare", "Docker"],
  },
];

const TechChip = ({ label }: { label: string }) => (
  <div className="px-2 py-1 text-xs rounded-[4px] bg-[#0F172A] border border-border-divider text-muted-text">
    {label}
  </div>
);

export const InfrastructureCapabilities = () => {
  return (
    <section id="capabilities" className="py-24 bg-structured-slate border-t border-section-divider">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <ScrollAnimation>
          <h2 className="mb-12 text-[32px] font-semibold tracking-tight text-left text-primary-text">
            Infrastructure Capabilities
          </h2>
        </ScrollAnimation>
        <div className="grid gap-6 md:grid-cols-3">
          {capabilities.map((cap, index) => (
            <ScrollAnimation key={index} delay={index * 0.1}>
              <div className="relative p-8 border rounded-[8px] bg-infra-black border-border-divider h-full shadow-none transition-colors hover:border-muted-text/50">
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <cap.icon className="w-5 h-5 text-muted-text" strokeWidth={1.5} />
                    <h3 className="text-[16px] font-semibold text-primary-text">{cap.title}</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-muted-text">
                    {cap.points.map((point, i) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-3 text-border-divider font-mono">›</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-border-divider">
                    {cap.tech.map((tech, i) => (
                      <TechChip key={i} label={tech} />
                    ))}
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};