"use client";

import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { ScrollAnimation } from "@/components/scroll-animation";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white relative overflow-x-hidden">
      <Header />
      
      <main>
        {/* SECTION 1 — HERO */}
        <section className="relative pt-[160px] pb-[120px] flex flex-col items-center text-center border-b border-[#2C3647] overflow-hidden">
          {/* Subtle architectural grid */}
          <div 
            className="absolute inset-0 opacity-[0.04] pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(#E6EAF0 1px, transparent 1px), linear-gradient(90deg, #E6EAF0 1px, transparent 1px)', 
              backgroundSize: '64px 64px',
              backgroundPosition: 'center center'
            }} 
          />
          
          <div className="container relative z-10 max-w-[850px] px-6 mx-auto">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.6, ease: "easeOut" }} 
              className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-6"
            >
              Organizational Overview
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.6, ease: "easeOut" }} 
              className="text-[40px] md:text-[52px] font-semibold text-[#E6EAF0] tracking-tight mb-6 leading-[1.1]"
            >
              About Underpyne
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }} 
              className="text-[18px] md:text-[20px] text-[#AAB2BF] leading-relaxed"
            >
              Building the infrastructure layer that enables growing companies to scale delivery without structural instability.
            </motion.p>
          </div>
        </section>

        {/* SECTION 2 — The Structural Challenge (Redesigned) */}
        <section className="pt-[120px] pb-[100px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-[60px] lg:gap-[80px] items-start">
              
              {/* LEFT COLUMN — STATEMENT BLOCK */}
              <ScrollAnimation>
                <div className="relative pl-6 md:pl-8">
                  {/* Structural Spine */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#2C3647]" />
                  
                  <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                    Structural Constraint
                  </div>
                  <h2 className="text-[28px] md:text-[36px] font-semibold text-[#E6EAF0] mb-6 leading-[1.2]">
                    The Structural Challenge
                  </h2>
                  <p className="text-[18px] md:text-[20px] text-[#AAB2BF] leading-relaxed">
                    Most companies scale revenue faster than operations scale delivery.
                  </p>
                </div>
              </ScrollAnimation>

              {/* RIGHT COLUMN — STRUCTURED PROGRESSION GRID */}
              <div className="relative">
                {/* Premium Upgrade: Connecting Blueprint Lines (Desktop Only) */}
                <div className="hidden sm:block absolute inset-0 pointer-events-none z-0">
                  <div className="absolute top-1/2 left-[10%] right-[10%] h-px bg-[#2C3647] -translate-y-1/2" />
                  <div className="absolute left-1/2 top-[10%] bottom-[10%] w-px bg-[#2C3647] -translate-x-1/2" />
                  {/* Center Node */}
                  <div className="absolute top-1/2 left-1/2 w-2 h-2 border border-[#4B5563] bg-[#0E1116] -translate-x-1/2 -translate-y-1/2 rotate-45" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                  {[
                    { phase: "01", title: "Client Demand Increases", desc: "Growth accelerates faster than operational structure adapts." },
                    { phase: "02", title: "Execution Systems Lag", desc: "Existing workflows strain under new volume requirements." },
                    { phase: "03", title: "Manual Coordination Multiplies", desc: "Team members spend more time managing work than doing it." },
                    { phase: "04", title: "Hiring Becomes Default", desc: "Headcount is added to solve system problems, compressing margins." }
                  ].map((card, i) => (
                    <ScrollAnimation key={i} delay={i * 0.1} yOffset={8}>
                      <div className="bg-[#161E2B] border border-[#2C3647] p-6 rounded-[10px] h-full flex flex-col transition-colors duration-300 hover:border-[#4B5563]">
                        <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                          Phase {card.phase}
                        </div>
                        <h3 className="text-[16px] font-medium text-[#E6EAF0] mb-2">
                          {card.title}
                        </h3>
                        <p className="text-[14px] text-[#AAB2BF] leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </ScrollAnimation>
                  ))}
                </div>
              </div>
            </div>

            {/* FULL WIDTH EMPHASIS BLOCK */}
            <ScrollAnimation delay={0.4} yOffset={8}>
              <div className="mt-[80px] flex flex-col items-center text-center">
                <div className="bg-[#0A0C10] border border-[#2C3647] px-8 py-5 rounded-[6px] mb-6 w-full max-w-[600px]">
                  <span className="text-[20px] md:text-[22px] font-medium text-[#E6EAF0]">
                    This creates fragility.
                  </span>
                </div>
                <p className="text-[15px] md:text-[16px] text-[#7E8794]">
                  Infrastructure is often addressed only after strain becomes visible.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 3 — Our Philosophy */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
              
              {/* Left: Text */}
              <ScrollAnimation>
                <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-6">
                  Infrastructure Before Expansion
                </h2>
                <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>
                    Underpyne is built on a simple principle:
                  </p>
                  <p className="text-[#E6EAF0] font-medium">
                    Scale must be supported by systems — not additional headcount alone.
                  </p>
                  <p>
                    Delivery capacity should expand structurally, not reactively.
                  </p>
                </div>
              </ScrollAnimation>

              {/* Right: Structured Panel */}
              <ScrollAnimation delay={0.2}>
                <div className="bg-[#161E2B] border border-[#2C3647] p-[28px] md:p-[32px] rounded-[4px]">
                  <h3 className="text-[15px] font-medium text-[#E6EAF0] mb-6 border-b border-[#2C3647] pb-4">
                    Operational Leverage Is Built Through:
                  </h3>
                  
                  <ul className="space-y-4 mb-8">
                    <li className="text-[14px] text-[#AAB2BF]">Automation</li>
                    <li className="text-[14px] text-[#AAB2BF]">System architecture</li>
                    <li className="text-[14px] text-[#AAB2BF]">Controlled deployment</li>
                    <li className="text-[14px] text-[#AAB2BF]">Continuous optimization</li>
                  </ul>
                  
                  <div className="pt-6 border-t border-[#2C3647]">
                    <p className="text-[14px] text-[#7E8794] leading-relaxed">
                      Growth without structure leads to instability.<br/>
                      <span className="text-[#AAB2BF]">Infrastructure prevents it.</span>
                    </p>
                  </div>
                </div>
              </ScrollAnimation>

            </div>
          </div>
        </section>

        {/* SECTION 4 — What Makes Underpyne Different */}
        <section className="py-[120px] border-b border-[#2C3647] bg-[#0A0C10]">
          <div className="container px-6 mx-auto max-w-[1200px]">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-[80px]">
              
              {/* Left: Text */}
              <ScrollAnimation>
                <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-6">
                  Structured Execution
                </h2>
                <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>
                    Underpyne does not operate as a traditional service provider.
                  </p>
                  <p>
                    We deploy backend infrastructure directly into operational environments.
                  </p>
                  <p className="text-[#E6EAF0] font-medium">
                    Systems are implemented, integrated, and optimized — not simply recommended.
                  </p>
                </div>
              </ScrollAnimation>

              {/* Right: 2x2 Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    title: "Infrastructure-First Architecture",
                    desc: "Systems designed to absorb operational load before it reaches the internal team."
                  },
                  {
                    title: "Dedicated Backend Deployment Models",
                    desc: "Embedded infrastructure pods that operate as an extension of your delivery capability."
                  },
                  {
                    title: "AI-Embedded Operational Workflows",
                    desc: "Applied intelligence integrated directly into execution and reporting pipelines."
                  },
                  {
                    title: "Long-Term System Optimization",
                    desc: "Continuous refinement of backend architecture to sustain peak performance at scale."
                  }
                ].map((block, i) => (
                  <ScrollAnimation key={i} delay={i * 0.1}>
                    <div className="bg-[#151A22] border border-[#2C3647] hover:border-[#4B5563] transition-colors duration-300 p-8 rounded-[4px] h-full flex flex-col">
                      <div className="text-[10px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                        Differentiator
                      </div>
                      <h3 className="text-[16px] font-medium text-[#E6EAF0] mb-3">
                        {block.title}
                      </h3>
                      <p className="text-[14px] text-[#AAB2BF] leading-relaxed">
                        {block.desc}
                      </p>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 5 — Long-Term Vision */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[850px] text-center">
            <ScrollAnimation>
              <h2 className="text-[28px] md:text-[32px] font-semibold text-[#E6EAF0] mb-8">
                The Infrastructure Layer for Modern Growth Teams
              </h2>
              
              <div className="space-y-6 text-[16px] md:text-[18px] text-[#AAB2BF] leading-relaxed mb-12">
                <p>As companies scale, operational complexity increases.</p>
                <p>Backend systems must evolve accordingly.</p>
                <p>Underpyne exists to serve as the structural backbone behind modern growth organizations.</p>
                <p className="text-[#E6EAF0] font-medium pt-4">
                  Sustainable scale through structured infrastructure.
                </p>
              </div>

              {/* Elite Upgrade: Quote Block */}
              <div className="mt-16 pt-12 border-t border-[#2C3647]">
                <div className="max-w-[600px] mx-auto">
                  <p className="text-[20px] md:text-[24px] text-[#E6EAF0] font-medium leading-snug mb-4">
                    Scale without structure introduces fragility.
                  </p>
                  <p className="text-[16px] text-[#7E8794] font-mono uppercase tracking-wider">
                    Infrastructure restores control.
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 6 — FINAL CTA */}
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
                <Button variant="outline" className="w-full sm:w-auto bg-transparent border-[#2C3647] text-[#E6EAF0] hover:border-[#4B5563] hover:bg-[#1B2433] px-8 h-12 rounded-[4px] font-medium shadow-none transition-colors duration-200">
                  Expand Delivery Capacity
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