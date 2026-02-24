"use client";

import { Cpu, Code, Server } from "lucide-react";
import { ScrollAnimation } from "../scroll-animation";
import { motion } from "framer-motion";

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
    tech: ["Python", "LangChain", "Llama 3 Fine-Tuned", "OpenAI API", "Custom LLM Orchestration"],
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
    tech: ["Next.js", "Node.js", "Postgres", "Supabase", "REST / GraphQL APIs"],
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
    tech: ["Kubernetes", "Redis", "Cloudflare", "Docker", "Monitoring Stack"],
  },
];

const TechChip = ({ label }: { label: string }) => (
  <div className="px-2 py-1 text-xs rounded-md bg-structured-slate border border-border-divider text-muted-text">
    {label}
  </div>
);

export const InfrastructureCapabilities = () => {
  return (
    <section id="capabilities" className="py-14 md:py-20 lg:py-24 bg-structured-slate">
      <div className="container px-4 mx-auto">
        <ScrollAnimation>
          <h2 className="mb-12 text-4xl font-bold text-center tracking-tighter md:text-5xl">
            Our Infrastructure Capabilities
          </h2>
        </ScrollAnimation>
        <div className="grid gap-8 md:grid-cols-3">
          {capabilities.map((cap, index) => (
            <ScrollAnimation key={index} delay={index * 0.1}>
              <motion.div 
                variants={{
                  hover: { y: -6 }
                }}
                whileHover="hover"
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative p-8 transition-shadow duration-300 border rounded-lg bg-infra-black border-border-divider h-full group"
                style={{
                  borderImage: 'linear-gradient(135deg, rgba(91,95,246,0.3), transparent) 1',
                }}
              >
                <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-b from-white/5 to-transparent group-hover:opacity-100"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div variants={{ hover: { x: 4 } }} transition={{ duration: 0.3, ease: "easeOut" }}>
                      <cap.icon className="w-8 h-8 text-accent-highlight" />
                    </motion.div>
                    <h3 className="text-xl font-bold">{cap.title}</h3>
                  </div>
                  <ul className="space-y-3 text-muted-text">
                    {cap.points.map((point, i) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-2 text-accent-highlight">›</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {cap.tech.map((tech, i) => (
                      <TechChip key={i} label={tech} />
                    ))}
                  </div>
                </div>
              </motion.div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};