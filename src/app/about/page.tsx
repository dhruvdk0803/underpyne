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

        {/* SECTION 2 — The Structural Challenge */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[900px]">
            <ScrollAnimation>
              <div className="pl-6 md:pl-8 border-l-2 border-[#4B5563]">
                <h2 className="text-[24px] md:text-[28px] font-semibold text-[#E6EAF0] mb-8">
                  The Structural Challenge
                </h2>
                
                <div className="space-y-8 text-[16px] md:text-[18px] text-[#AAB2BF] leading-relaxed">
                  <p>
                    Most companies scale revenue faster than operations scale delivery.
                  </p>
                  
                  <div className="space-y-3 py-2">
                    <p className="text-[#E6EAF0]">Client demand increases.</p>
                    <p className="text-[#E6EAF0]">Execution systems lag.</p>
                    <p className="text-[#E6EAF0]">Manual coordination multiplies.</p>
                    <p className="text-[#E6EAF0]">Hiring becomes the default response.</p>
                  </div>
                  
                  <p className="pt-4">
                    This creates fragility.
                  </p>
                  
                  <p>
                    Infrastructure is often addressed only after strain becomes visible.
                  </p>
                </div>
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