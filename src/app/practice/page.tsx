"use client";

import { useState } from "react";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { ScrollAnimation } from "@/components/scroll-animation";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const caseStudies = [
  {
    id: "vanguard-seo",
    name: "Vanguard SEO",
    type: "Enterprise Search Agency",
    teamSize: "15",
    bottleneck: "Manual reporting & workflow strain",
    impact: "+83% client capacity",
    agencyDesc: "15-person SEO agency managing 12 active enterprise clients.",
    challenges: [
      "Manual reporting processes consuming 40+ hours monthly",
      "Increasing hiring pressure to manage account volume",
      "Workflow inefficiencies across technical audits",
      "Delayed delivery cycles for content pipelines"
    ],
    infraLeft: [
      "Automation Layer Implemented",
      "Reporting System Deployed"
    ],
    infraRight: [
      "Internal Dashboards Built",
      "Workflow Orchestration Introduced"
    ],
    stats: [
      { label: "Client Capacity", value: "12 → 22" },
      { label: "Reporting Time", value: "-60%" },
      { label: "Hiring Avoided", value: "6 Months" },
      { label: "Operational Overhead", value: "Reduced" }
    ],
    outcome: "Delivery systems are now structured. Operational visibility is improved. Infrastructure supports continued growth without increasing headcount."
  },
  {
    id: "axiom-performance",
    name: "Axiom Performance",
    type: "Paid Media Firm",
    teamSize: "24",
    bottleneck: "Campaign deployment & asset coordination",
    impact: "+65% execution speed",
    agencyDesc: "24-person performance marketing firm managing $5M+ in monthly ad spend.",
    challenges: [
      "Fragmented asset management across Slack and Drive",
      "Slow campaign deployment due to manual QA",
      "Inconsistent client communication on performance",
      "High coordination overhead between media buyers and creative"
    ],
    infraLeft: [
      "Asset Pipeline Automated",
      "Client Portal Deployed"
    ],
    infraRight: [
      "Campaign Orchestration Built",
      "Approval Workflows Standardized"
    ],
    stats: [
      { label: "Execution Speed", value: "+65%" },
      { label: "Coordination Time", value: "-40%" },
      { label: "Hiring Avoided", value: "2 Roles" },
      { label: "Error Rate", value: "Near Zero" }
    ],
    outcome: "Campaign deployment is now standardized. Asset coordination requires zero manual follow-up. The firm can onboard new accounts without operational friction."
  },
  {
    id: "meridian-digital",
    name: "Meridian Digital",
    type: "Full-Service Digital",
    teamSize: "45",
    bottleneck: "Cross-departmental handoffs & visibility",
    impact: "Unified operational visibility",
    agencyDesc: "45-person full-service agency with siloed delivery departments (Design, Dev, Marketing).",
    challenges: [
      "Siloed department workflows causing project delays",
      "Opaque project statuses for account managers",
      "Resource allocation conflicts across teams",
      "Margin erosion on complex, multi-phase builds"
    ],
    infraLeft: [
      "Centralized Data Pipeline",
      "Resource Allocation Model"
    ],
    infraRight: [
      "Cross-functional Dashboards",
      "Automated Margin Tracking"
    ],
    stats: [
      { label: "Project Visibility", value: "100%" },
      { label: "Handoff Friction", value: "Eliminated" },
      { label: "Margin Control", value: "Stabilized" },
      { label: "Delivery Capacity", value: "+40%" }
    ],
    outcome: "Departmental silos are bridged by shared infrastructure. Leadership has real-time visibility into delivery margins. Cross-functional projects execute predictably."
  },
  {
    id: "lumina-creative",
    name: "Lumina Creative",
    type: "Content Production Studio",
    teamSize: "32",
    bottleneck: "Asset versioning & approval delays",
    impact: "-40% turnaround time",
    agencyDesc: "32-person content studio producing high-volume video and static assets for global brands.",
    challenges: [
      "Endless email approval threads causing version confusion",
      "Lost asset versions across local drives",
      "Manual client feedback collection and consolidation",
      "Inconsistent delivery timelines due to review bottlenecks"
    ],
    infraLeft: [
      "Asset Management Pipeline",
      "Automated Version Control"
    ],
    infraRight: [
      "Client Approval Portal",
      "Feedback Aggregation System"
    ],
    stats: [
      { label: "Turnaround Time", value: "-40%" },
      { label: "Revision Cycles", value: "-50%" },
      { label: "Capacity", value: "+35%" },
      { label: "Lost Assets", value: "0" }
    ],
    outcome: "Creative teams focus entirely on production. The infrastructure handles all routing, versioning, and client approvals automatically."
  },
  {
    id: "horizon-b2b",
    name: "Horizon B2B",
    type: "Lead Generation Agency",
    teamSize: "18",
    bottleneck: "Data scraping & CRM synchronization",
    impact: "100% automated pipeline",
    agencyDesc: "18-person outbound lead generation agency managing 40+ active client campaigns.",
    challenges: [
      "Manual data entry into disparate client CRMs",
      "Fragmented lead tracking across multiple sending tools",
      "High error rate in complex outreach sequences",
      "Slow campaign onboarding for new clients"
    ],
    infraLeft: [
      "Data Synchronization Layer",
      "CRM Automation Architecture"
    ],
    infraRight: [
      "Multi-tenant Lead Dashboard",
      "Automated QA Workflows"
    ],
    stats: [
      { label: "Pipeline Automation", value: "100%" },
      { label: "Onboarding Time", value: "-75%" },
      { label: "Data Errors", value: "Near Zero" },
      { label: "Client Capacity", value: "+50%" }
    ],
    outcome: "Lead data flows seamlessly from extraction to client CRMs without human intervention. Account managers handle twice the volume with higher accuracy."
  },
  {
    id: "catalyst-pr",
    name: "Catalyst PR",
    type: "Public Relations Firm",
    teamSize: "28",
    bottleneck: "Media outreach tracking & reporting",
    impact: "+120% outreach volume",
    agencyDesc: "28-person PR firm handling media relations and communications for tech startups.",
    challenges: [
      "Manual tracking of journalist interactions in spreadsheets",
      "Siloed contact databases across different account teams",
      "Time-consuming manual coverage reports",
      "Inconsistent follow-ups leading to missed placements"
    ],
    infraLeft: [
      "Centralized Media Database",
      "Outreach Automation"
    ],
    infraRight: [
      "Coverage Scraping Pipeline",
      "Automated Client Reporting"
    ],
    stats: [
      { label: "Outreach Volume", value: "+120%" },
      { label: "Reporting Time", value: "-80%" },
      { label: "Placement Rate", value: "+25%" },
      { label: "Database Accuracy", value: "100%" }
    ],
    outcome: "Media relations are tracked systematically. Coverage reports are generated automatically, saving hundreds of hours per month and increasing placement rates."
  },
  {
    id: "nova-web-ops",
    name: "Nova Web Ops",
    type: "Web Development Agency",
    teamSize: "55",
    bottleneck: "QA testing & deployment bottlenecks",
    impact: "Zero-downtime deployments",
    agencyDesc: "55-person web development agency building enterprise headless commerce sites.",
    challenges: [
      "Manual QA processes delaying launch schedules",
      "Inconsistent staging environments causing 'works on my machine' issues",
      "Frequent deployment rollbacks due to missed edge cases",
      "Developer burnout from weekend release schedules"
    ],
    infraLeft: [
      "CI/CD Pipeline Architecture",
      "Automated QA Testing"
    ],
    infraRight: [
      "Ephemeral Staging Environments",
      "Infrastructure as Code"
    ],
    stats: [
      { label: "Deployment Speed", value: "4x Faster" },
      { label: "Rollbacks", value: "-90%" },
      { label: "QA Time", value: "-60%" },
      { label: "Dev Retention", value: "Improved" }
    ],
    outcome: "Developers push code with confidence. Automated pipelines handle testing and deployment, eliminating weekend releases and ensuring zero-downtime launches."
  },
  {
    id: "apex-growth",
    name: "Apex Growth",
    type: "CRO & Funnel Agency",
    teamSize: "20",
    bottleneck: "A/B test deployment & data aggregation",
    impact: "3x testing velocity",
    agencyDesc: "20-person Conversion Rate Optimization (CRO) agency managing high-traffic e-commerce funnels.",
    challenges: [
      "Slow test deployment due to engineering bottlenecks",
      "Manual data aggregation from multiple analytics tools",
      "Complex statistical significance tracking in spreadsheets",
      "Client communication delays regarding test outcomes"
    ],
    infraLeft: [
      "Analytics Aggregation Pipeline",
      "Test Deployment Automation"
    ],
    infraRight: [
      "Real-time Significance Dashboard",
      "Client Results Portal"
    ],
    stats: [
      { label: "Testing Velocity", value: "3x" },
      { label: "Data Aggregation", value: "Automated" },
      { label: "Client Visibility", value: "Real-time" },
      { label: "Revenue per Client", value: "+40%" }
    ],
    outcome: "Test results are aggregated and analyzed automatically. The agency deploys three times as many tests with the same engineering team, driving higher client ROI."
  },
  {
    id: "stratosphere-ai",
    name: "Stratosphere AI",
    type: "AI Implementation Consultancy",
    teamSize: "12",
    bottleneck: "Custom integration maintenance",
    impact: "Standardized deployment architecture",
    agencyDesc: "12-person AI consultancy building custom LLM workflows and agents for enterprises.",
    challenges: [
      "Maintaining bespoke custom integrations for every client",
      "High and unpredictable cloud infrastructure costs",
      "Unpredictable API latency affecting agent performance",
      "Complex client handoffs requiring extensive documentation"
    ],
    infraLeft: [
      "Standardized Deployment Architecture",
      "API Gateway Management"
    ],
    infraRight: [
      "Cost Monitoring System",
      "Latency Optimization Layer"
    ],
    stats: [
      { label: "Deployment Time", value: "-60%" },
      { label: "Infra Costs", value: "-45%" },
      { label: "System Uptime", value: "99.99%" },
      { label: "Maintenance Overhead", value: "-70%" }
    ],
    outcome: "Custom AI solutions are deployed on a standardized, scalable architecture. Maintenance is centralized, allowing the team to focus on building new capabilities rather than fixing old ones."
  }
];

const patterns = [
  {
    num: "01",
    title: "Delivery Ceilings at 10–20 Active Clients",
    body: "As client volume increases, operational coordination complexity rises faster than delivery systems can support.",
    impact: "Execution strain + hiring pressure"
  },
  {
    num: "02",
    title: "Hiring Scales Cost Before Efficiency",
    body: "Adding headcount to solve delivery bottlenecks increases fixed costs and coordination overhead before yielding operational leverage.",
    impact: "Margin compression + onboarding drag"
  },
  {
    num: "03",
    title: "Manual Reporting Consumes Capacity",
    body: "High-value team members spend disproportionate hours aggregating data rather than executing strategic client work.",
    impact: "Reduced output + delayed insights"
  },
  {
    num: "04",
    title: "Automation Gaps Reduce Speed",
    body: "Fragmented toolchains and manual handoffs create friction, slowing down campaign deployment and asset delivery.",
    impact: "Slower execution + higher error rates"
  },
  {
    num: "05",
    title: "Infrastructure Increases Leverage",
    body: "Deploying structured backend systems allows existing teams to manage higher client volumes without proportional effort.",
    impact: "Scalable capacity + margin expansion"
  }
];

export default function PracticePage() {
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);

  const toggleCase = (id: string) => {
    setActiveCaseId(prev => prev === id ? null : id);
  };

  const activeIndex = activeCaseId ? caseStudies.findIndex(c => c.id === activeCaseId) : -1;

  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white relative overflow-x-hidden">
      <Header />
      
      <main className="pt-[80px]">
        {/* SECTION 1 — HERO */}
        <section className="relative pt-[140px] pb-[120px] flex flex-col items-center text-center border-b border-[#2C3647] overflow-hidden">
          <div className="container relative z-10 max-w-[900px] px-6 mx-auto">
            <motion.h1 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.4, ease: "easeOut" }} 
              className="text-[40px] md:text-[52px] font-semibold text-[#E6EAF0] tracking-tight mb-6 leading-[1.1]"
            >
              Infrastructure in Practice
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }} 
              className="text-[18px] md:text-[20px] text-[#C0C8D4] mb-3"
            >
              How Underpyne expands delivery capacity for scaling agencies.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }} 
              className="text-[15px] text-[#7E8794] mb-10"
            >
              Real deployment. Measurable impact.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
            >
              <Link href="/assessment">
                <Button className="bg-accent-highlight hover:bg-accent-core text-white px-8 h-12 rounded-[4px] font-medium shadow-none border-none transition-colors duration-200">
                  Request Infrastructure Assessment
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2 & 3 — CASE STUDY GRID & INLINE EXPANDABLE BLOCK */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            
            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudies.map((study, index) => {
                const isActive = activeCaseId === study.id;
                return (
                  <div key={study.id} style={{ order: index * 10 }} className="flex flex-col">
                    <ScrollAnimation delay={index * 0.06} className="h-full">
                      <div 
                        onClick={() => toggleCase(study.id)}
                        className={`group bg-[#1B2433] border rounded-[10px] p-[28px] md:p-[32px] transition-all duration-200 cursor-pointer flex flex-col h-full ${
                          isActive 
                            ? "border-[#4B5563] bg-[#161D2A]" 
                            : "border-[#2C3647] hover:border-[#3A4659] hover:bg-[#171F2C]"
                        }`}
                      >
                        <h3 className="text-[18px] font-medium text-[#E6EAF0] mb-1">{study.name}</h3>
                        <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                          {study.type}
                        </div>
                        
                        <div className="w-full h-px bg-[#2C3647] mb-6" />
                        
                        <div className="space-y-5 flex-grow">
                          <div className="flex flex-col">
                            <span className="text-[12px] text-[#7E8794] mb-1">Team Size</span>
                            <span className="text-[15px] text-[#E6EAF0]">{study.teamSize}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[12px] text-[#7E8794] mb-1">Primary Bottleneck</span>
                            <span className="text-[15px] text-[#E6EAF0]">{study.bottleneck}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[12px] text-[#7E8794] mb-1">Capacity Impact</span>
                            <span className="text-[15px] text-[#E6EAF0]">{study.impact}</span>
                          </div>
                        </div>
                        
                        <div className="mt-8 pt-4 border-t border-[#2C3647]">
                          <span className={`text-[14px] transition-colors ${isActive ? "text-[#E6EAF0]" : "text-[#AAB2BF] group-hover:text-[#E6EAF0]"}`}>
                            {isActive ? "Close Case Study" : "View Case Study →"}
                          </span>
                        </div>
                      </div>
                    </ScrollAnimation>
                  </div>
                );
              })}

              {/* Inline Expandable Detail Block */}
              <AnimatePresence mode="wait">
                {activeCaseId && activeIndex !== -1 && (
                  <motion.div
                    key="detail-panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="col-span-1 md:col-span-2 lg:col-span-3 w-full detail-panel-wrapper overflow-hidden"
                  >
                    {/* 
                      Dynamic CSS to place the detail panel immediately after the row of the active card.
                      Cards have order: 0, 10, 20, 30...
                      We calculate the end of the row based on the breakpoint and set the order to be +5 of the last item in that row.
                    */}
                    <style>{`
                      .detail-panel-wrapper {
                        order: ${activeIndex * 10 + 5};
                      }
                      @media (min-width: 768px) {
                        .detail-panel-wrapper {
                          order: ${(Math.floor(activeIndex / 2) * 2 + 1) * 10 + 5};
                        }
                      }
                      @media (min-width: 1024px) {
                        .detail-panel-wrapper {
                          order: ${(Math.floor(activeIndex / 3) * 3 + 2) * 10 + 5};
                        }
                      }
                    `}</style>
                    
                    {caseStudies.filter(c => c.id === activeCaseId).map(study => (
                      <div key={`detail-${study.id}`} className="border border-[#2C3647] bg-[#0E1116] rounded-[8px] p-8 md:p-12 mt-2 mb-2">
                        
                        {/* Header inside expanded view */}
                        <div className="mb-10 pb-6 border-b border-[#2C3647]">
                          <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-2">{study.name}</h2>
                          <p className="text-[14px] text-[#7E8794] font-mono uppercase tracking-wider">{study.type}</p>
                        </div>

                        {/* 1. The Agency */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 mb-12">
                          <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider pt-1">The Agency</div>
                          <div className="text-[16px] text-[#E6EAF0]">{study.agencyDesc}</div>
                        </div>

                        {/* 2. The Operational Challenge */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 mb-12">
                          <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider pt-1">The Challenge</div>
                          <ul className="space-y-[10px]">
                            {study.challenges.map((challenge, i) => (
                              <li key={i} className="text-[15px] text-[#AAB2BF] flex items-start">
                                <span className="mr-3 text-[#4B5563]">•</span>
                                {challenge}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* 3. Infrastructure Deployed */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 mb-12">
                          <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider pt-1">Infrastructure</div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                            <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-[#2C3647] -translate-x-1/2" />
                            <ul className="space-y-[10px] sm:pr-6">
                              {study.infraLeft.map((item, i) => (
                                <li key={i} className="text-[15px] text-[#AAB2BF]">{item}</li>
                              ))}
                            </ul>
                            <ul className="space-y-[10px] sm:pl-6">
                              {study.infraRight.map((item, i) => (
                                <li key={i} className="text-[15px] text-[#AAB2BF]">{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* 4. Capacity Impact */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 mb-12">
                          <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider pt-1">Impact</div>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {study.stats.map((stat, i) => (
                              <div key={i} className="border border-[#2C3647] bg-[#151A22] p-4 rounded-[4px] flex flex-col">
                                <span className="text-[12px] text-[#7E8794] mb-2">{stat.label}</span>
                                <span className="text-[18px] font-medium text-[#E6EAF0]">{stat.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 5. Structural Outcome */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 pt-10 border-t border-[#2C3647]">
                          <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider pt-1">Outcome</div>
                          <div className="text-[16px] text-[#E6EAF0] leading-relaxed">{study.outcome}</div>
                        </div>

                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </section>

        {/* SECTION 4 — PATTERN RECOGNITION BLOCK */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <ScrollAnimation yOffset={8}>
              <div className="mb-[60px] md:mb-[80px] max-w-[720px]">
                <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                  Structural Analysis
                </div>
                <h2 className="text-[28px] md:text-[36px] font-semibold text-[#E6EAF0] mb-5 tracking-tight leading-[1.2]">
                  Common Operational Patterns Across Scaling Agencies
                </h2>
                <p className="text-[16px] md:text-[18px] text-[#AAB2BF] leading-relaxed">
                  Across agencies, similar infrastructure constraints emerge during growth phases.
                </p>
              </div>
            </ScrollAnimation>

            <div className="relative pl-5 md:pl-8">
              {/* Structural Spine */}
              <div className="absolute left-0 top-2 bottom-2 w-px bg-[#2C3647]" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {patterns.map((pattern, index) => (
                  <ScrollAnimation key={pattern.num} delay={index * 0.08} yOffset={8}>
                    <div className="group relative bg-[#161E2B] border border-[#2C3647] hover:border-[#4B5563] rounded-[10px] p-[28px] md:p-[32px] transition-colors duration-300 flex flex-col h-full">
                      <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-6">
                        Pattern {pattern.num}
                      </div>
                      
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-2 h-2 mt-1.5 bg-[#4B5563] group-hover:bg-[#3A5CCC] transition-colors duration-300 shrink-0 rounded-[1px]" />
                        <h3 className="text-[18px] font-medium text-[#E6EAF0] leading-snug">
                          {pattern.title}
                        </h3>
                      </div>
                      
                      <p className="text-[15px] text-[#AAB2BF] leading-relaxed mb-8 flex-grow pl-6">
                        {pattern.body}
                      </p>
                      
                      <div className="pt-5 border-t border-[#2C3647] ml-6">
                        <span className="text-[12px] text-[#7E8794] font-mono">
                          Impact: <span className="text-[#AAB2BF]">{pattern.impact}</span>
                        </span>
                      </div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 — FINAL CTA */}
        <section className="py-[120px]">
          <div className="container px-6 mx-auto text-center max-w-[800px]">
            <ScrollAnimation>
              <h2 className="text-[28px] md:text-[32px] font-semibold text-[#E6EAF0] mb-10 tracking-tight">
                Build Infrastructure That Sustains Growth.
              </h2>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/assessment" className="w-full sm:w-auto">
                  <Button className="w-full bg-accent-highlight hover:bg-accent-core text-white px-8 h-12 rounded-[4px] font-medium shadow-none border-none transition-colors duration-200">
                    Request Infrastructure Assessment
                  </Button>
                </Link>
                <Button variant="outline" className="w-full sm:w-auto bg-transparent border border-[#2C3647] hover:border-[#3A4659] hover:bg-[#141C2B] text-[#E2E8F0] px-8 h-12 rounded-[4px] font-medium shadow-none transition-colors duration-200">
                  Schedule Infrastructure Consultation
                </Button>
              </div>
            </ScrollAnimation>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}