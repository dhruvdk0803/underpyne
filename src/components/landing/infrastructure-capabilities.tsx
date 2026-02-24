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
  },
];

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
              <div className="p-8 transition-all duration-300 border rounded-lg bg-infra-black border-border-divider hover:border-accent-core hover:-translate-y-2 h-full hover:bg-white/5">
                <div className="flex items-center gap-4 mb-6">
                  <cap.icon className="w-8 h-8 text-accent-highlight" />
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
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};