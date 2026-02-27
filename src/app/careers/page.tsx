"use client";

import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { ScrollAnimation } from "@/components/scroll-animation";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CareersPage() {
  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white relative overflow-x-hidden">
      <Header />
      
      <main>
        {/* SECTION 1 — HERO */}
        <section className="relative pt-[160px] pb-[120px] flex flex-col items-center text-center border-b border-[#2C3647] overflow-hidden">
          {/* Subtle architectural grid */}
          <div 
            className="absolute inset-0 opacity-[0.05] pointer-events-none" 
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
              transition={{ duration: 0.6, ease: "easeOut" }} 
              className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-6"
            >
              Organizational Expansion
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.6, ease: "easeOut" }} 
              className="text-[40px] md:text-[52px] font-semibold text-[#E6EAF0] tracking-tight mb-6 leading-[1.1]"
            >
              Careers at Underpyne
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }} 
              className="text-[18px] md:text-[20px] text-[#E6EAF0] mb-4"
            >
              Building the infrastructure layer behind modern agency scale.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }} 
              className="text-[15px] text-[#7E8794]"
            >
              We operate at the intersection of automation, development, and operational systems.
            </motion.p>
          </div>
        </section>

        {/* SECTION 2 — Why Work With Us */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-[60px] lg:gap-[80px]">
              
              {/* Left Column */}
              <ScrollAnimation>
                <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-6">
                  Why Work With Us
                </h2>
                <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>
                    Underpyne is designed as an infrastructure company — focused on systems, automation, and long-term operational leverage.
                  </p>
                  <p>
                    We prioritize structural thinking over reactive execution.
                  </p>
                </div>
              </ScrollAnimation>

              {/* Right Column */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    title: "Structured Thinking",
                    desc: "Approaching problems through architecture rather than isolated fixes."
                  },
                  {
                    title: "System-Level Problem Solving",
                    desc: "Designing solutions that scale across multiple client environments."
                  },
                  {
                    title: "Operational Clarity",
                    desc: "Maintaining strict documentation and standardized deployment models."
                  },
                  {
                    title: "Engineering Discipline",
                    desc: "Executing with precision, reliability, and measurable outcomes."
                  }
                ].map((block, i) => (
                  <ScrollAnimation key={i} delay={i * 0.1}>
                    <div className="bg-[#161E2B] border border-[#2C3647] p-[24px] md:p-[28px] rounded-[10px] h-full flex flex-col">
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

        {/* SECTION 3 — Who We Work With */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1000px]">
            <ScrollAnimation>
              <div className="mb-[60px]">
                <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-4">
                  Who We Work With
                </h2>
                <p className="text-[16px] text-[#AAB2BF]">
                  We collaborate with professionals who think in systems — not tasks.
                </p>
              </div>
            </ScrollAnimation>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Automation Engineers",
                  desc: "Designing automation layers that increase operational leverage."
                },
                {
                  title: "Backend Developers",
                  desc: "Building scalable systems and API integrations for delivery environments."
                },
                {
                  title: "Systems Architects",
                  desc: "Structuring multi-tenant infrastructure and data pipelines."
                },
                {
                  title: "Infrastructure Engineers",
                  desc: "Maintaining cloud environments, deployment pipelines, and system stability."
                },
                {
                  title: "Operational Strategists",
                  desc: "Mapping agency workflows into deployable technical solutions."
                }
              ].map((role, i) => (
                <ScrollAnimation key={i} delay={i * 0.08}>
                  <div className="border-l-2 border-[#4B5563] pl-5 py-1">
                    <h3 className="text-[16px] font-medium text-[#E6EAF0] mb-2">
                      {role.title}
                    </h3>
                    <p className="text-[14px] text-[#AAB2BF] leading-relaxed">
                      {role.desc}
                    </p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — Open Roles */}
        <section className="py-[120px] border-b border-[#2C3647] bg-[#131A26]">
          <div className="container px-6 mx-auto max-w-[900px]">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-8">
                Open Roles
              </h2>
              
              {/* Not Hiring Panel */}
              <div className="bg-[#161E2B] border border-[#2C3647] p-[32px] rounded-[4px]">
                <h3 className="text-[20px] font-medium text-[#E6EAF0] mb-4">
                  Currently No Open Roles
                </h3>
                <div className="space-y-4 text-[15px] text-[#AAB2BF] mb-8">
                  <p>Underpyne expands selectively as operational demand increases.</p>
                  <p>You may submit interest for future opportunities.</p>
                </div>
                <Link href="/contact">
                  <Button variant="outline" className="bg-transparent border-[#2C3647] text-[#E6EAF0] hover:border-[#4B5563] hover:bg-[#1B2433] px-6 h-10 rounded-[4px] font-medium shadow-none transition-colors duration-200">
                    Submit Interest Inquiry
                  </Button>
                </Link>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 5 — Work Philosophy */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[900px]">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-10">
                How We Operate
              </h2>
              
              <div className="flex flex-col gap-4">
                {[
                  { title: "Remote-first", desc: "Distributed execution with asynchronous communication standards." },
                  { title: "Structured workflows", desc: "Clear documentation, defined scopes, and predictable delivery cycles." },
                  { title: "Measured execution", desc: "Performance evaluated by system stability and operational impact." },
                  { title: "Continuous optimization", desc: "Ongoing refinement of internal tools and deployment architecture." }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 bg-[#151A22] border border-[#2C3647] p-5 rounded-[4px]">
                    <div className="flex items-center gap-4 sm:w-[240px] shrink-0">
                      <div className="w-4 h-px bg-[#4B5563]" />
                      <span className="text-[15px] text-[#E6EAF0] font-medium">{item.title}</span>
                    </div>
                    <span className="text-[14px] text-[#AAB2BF] sm:border-l sm:border-[#2C3647] sm:pl-6">
                      {item.desc}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 6 — FINAL CTA */}
        <section className="py-[120px]">
          <div className="container px-6 mx-auto text-center max-w-[800px]">
            <ScrollAnimation>
              <h2 className="text-[28px] md:text-[32px] font-semibold text-[#E6EAF0] mb-10 tracking-tight">
                Interested in Infrastructure?
              </h2>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button className="w-full bg-accent-highlight hover:bg-accent-core text-white px-8 h-12 rounded-[4px] font-medium shadow-none border-none transition-colors duration-200">
                    Submit Application
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full bg-transparent border-[#2C3647] text-[#E6EAF0] hover:border-[#4B5563] hover:bg-[#1B2433] px-8 h-12 rounded-[4px] font-medium shadow-none transition-colors duration-200">
                    Send Interest Inquiry
                  </Button>
                </Link>
              </div>
            </ScrollAnimation>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}