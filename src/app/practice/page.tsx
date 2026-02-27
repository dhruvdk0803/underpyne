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
    id: "seo-agency",
    type: "SEO Agency",
    teamSize: "15",
    bottleneck: "Manual reporting & workflow strain",
    impact: "+83% client capacity",
    agencyDesc: "15-person SEO agency managing 12 active clients.",
    challenges: [
      "Manual reporting processes",
      "Increasing hiring pressure",
      "Workflow inefficiencies",
      "Delayed delivery cycles"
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
    id: "paid-media",
    type: "Paid Media Firm",
    teamSize: "24",
    bottleneck: "Campaign deployment & asset coordination",
    impact: "+65% execution speed",
    agencyDesc: "24-person performance marketing firm managing $5M+ in ad spend.",
    challenges: [
      "Fragmented asset management",
      "Slow campaign deployment",
      "Inconsistent client communication",
      "High coordination overhead"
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
    id: "full-service",
    type: "Full-Service Digital",
    teamSize: "45",
    bottleneck: "Cross-departmental handoffs & visibility",
    impact: "Unified operational visibility",
    agencyDesc: "45-person full-service agency with siloed delivery departments.",
    challenges: [
      "Siloed department workflows",
      "Opaque project statuses",
      "Resource allocation conflicts",
      "Margin erosion on complex builds"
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

  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white relative overflow-x-hidden">
      <Header />
      
      <main className="pt-[80px]">
        {/* SECTION 1 — HERO */}
        <section className="relative pt-[140px] pb-[120px] flex flex-col items-center text-center border-b border-[#2C3647] overflow-hidden">
          {/* Subtle architectural grid */}
          <div 
            className="absolute inset-0 opacity-[0.07] pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(#E6EAF0 1px, transparent 1px), linear-gradient(90deg, #E6EAF0 1px, transparent 1px)', 
              backgroundSize: '64px 64px',
              backgroundPosition: 'center center'
            }} 
          />
          
          <div className="container relative z-10 max-w-[900px] px-6 mx-auto">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.4, ease: "easeOut" }} 
              className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-6"
            >
              Infrastructure Deployments
            </motion.div>
            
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

        {/* SECTION 2 & 3 — CASE STUDY GRID & EXPANDABLE BLOCK */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            
            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudies.map((study, index) => {
                const isActive = activeCaseId === study.id;
                return (
                  <ScrollAnimation key={study.id} delay={index * 0.06}>
                    <div 
                      onClick={() => toggleCase(study.id)}
                      className={`group bg-[#1B2433] border rounded-[10px] p-[28px] md:p-[32px] transition-all duration-200 cursor-pointer flex flex-col h-full ${
                        isActive 
                          ? "border-[#4B5563] bg-[#161D2A]" 
                          : "border-[#2C3647] hover:border-[#3A4659] hover:bg-[#171F2C]"
                      }`}
                    >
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
                );
              })}
            </div>

            {/* Expandable Detail Block */}
            <AnimatePresence mode="wait">
              {activeCaseId && (
                <motion.div
                  key={activeCaseId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  {caseStudies.filter(c => c.id === activeCaseId).map(study => (
                    <div key={`detail-${study.id}`} className="mt-12 border border-[#2C3647] bg-[#0E1116] rounded-[8px] p-8 md:p-12">
                      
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