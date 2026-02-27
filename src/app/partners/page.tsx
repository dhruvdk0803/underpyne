"use client";

import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { ScrollAnimation } from "@/components/scroll-animation";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

export default function PartnersPage() {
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
              Strategic Partnerships
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.6, ease: "easeOut" }} 
              className="text-[40px] md:text-[52px] font-semibold text-[#E6EAF0] tracking-tight mb-6 leading-[1.1]"
            >
              Partner With Underpyne
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }} 
              className="text-[18px] md:text-[20px] text-[#E6EAF0] mb-4 leading-relaxed"
            >
              Backend infrastructure deployed under your brand — expanding delivery capacity without expanding your internal team.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }} 
              className="text-[15px] text-[#7E8794] mb-10"
            >
              Structured collaboration for organizations operating at scale.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/contact" className="w-full sm:w-auto">
                <Button className="w-full bg-accent-highlight hover:bg-accent-core text-white px-8 h-12 rounded-[4px] font-medium shadow-none border-none transition-colors duration-200">
                  Start Partnership Discussion
                </Button>
              </Link>
              <Link href="/assessment" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full bg-transparent border-[#2C3647] text-[#E6EAF0] hover:border-[#4B5563] hover:bg-[#1B2433] px-8 h-12 rounded-[4px] font-medium shadow-none transition-colors duration-200">
                  Request Infrastructure Assessment
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2 — Our Partnership Approach */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] lg:gap-[80px] items-center">
              
              {/* Left Column */}
              <ScrollAnimation>
                <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-6">
                  Our Partnership Approach
                </h2>
                <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>
                    Underpyne operates as a white-label backend infrastructure partner.
                  </p>
                  <p>
                    We integrate into your operational workflows and deploy automation, development systems, and performance infrastructure under structured engagement models.
                  </p>
                  <p>
                    Execution remains consistent.<br />
                    Your brand remains primary.
                  </p>
                  <p className="text-[#E6EAF0] font-medium pt-2">
                    This is infrastructure embedded within your organization.
                  </p>
                </div>
              </ScrollAnimation>

              {/* Right Column */}
              <ScrollAnimation delay={0.2}>
                <div className="bg-[#161E2B] border border-[#2C3647] p-[32px] rounded-[4px]">
                  <h3 className="text-[18px] font-medium text-[#E6EAF0] mb-6 border-b border-[#2C3647] pb-4">
                    Embedded Infrastructure Model
                  </h3>
                  <ul className="space-y-4">
                    <li className="text-[15px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">•</span>
                      Integrated into your systems
                    </li>
                    <li className="text-[15px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">•</span>
                      White-label execution
                    </li>
                    <li className="text-[15px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">•</span>
                      Structured engagement frameworks
                    </li>
                    <li className="text-[15px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">•</span>
                      Operational visibility
                    </li>
                  </ul>
                </div>
              </ScrollAnimation>

            </div>
          </div>
        </section>

        {/* SECTION 3 — Who We Partner With */}
        <section className="py-[120px] border-b border-[#2C3647] bg-[#0A0C10]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-[60px]">
                Who We Partner With
              </h2>
            </ScrollAnimation>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "SEO Agencies",
                  desc: "Teams managing growing client portfolios that require scalable reporting and delivery systems."
                },
                {
                  title: "Performance Marketing Agencies",
                  desc: "Firms requiring structured campaign deployment, asset coordination, and tracking infrastructure."
                },
                {
                  title: "Funnel & CRO Agencies",
                  desc: "Organizations needing reliable backend development and multi-tenant system architecture."
                },
                {
                  title: "AI Consultancies",
                  desc: "Consultants requiring technical execution partners to deploy and maintain AI-driven workflows."
                },
                {
                  title: "Digital Growth Firms",
                  desc: "Full-service agencies seeking to expand delivery capacity without increasing internal headcount."
                }
              ].map((partner, i) => (
                <ScrollAnimation key={i} delay={i * 0.08}>
                  <div className="bg-[#161E2B] border border-[#2C3647] hover:border-[#3A4659] transition-colors duration-300 p-[28px] rounded-[10px] h-full flex flex-col">
                    <h3 className="text-[18px] font-medium text-[#E6EAF0] mb-3">
                      {partner.title}
                    </h3>
                    <p className="text-[15px] text-[#AAB2BF] leading-relaxed">
                      {partner.desc}
                    </p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — What Partnership Enables */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1000px]">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-[60px]">
                What Partnership Enables
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 mb-[80px]">
                {[
                  "Expanded delivery capacity",
                  "Reduced hiring pressure",
                  "Faster infrastructure deployment",
                  "White-label backend execution",
                  "Long-term operational leverage"
                ].map((item, i) => (
                  <div key={i} className="text-[16px] text-[#AAB2BF] border-b border-[#2C3647] pb-4">
                    {item}
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <p className="text-[20px] md:text-[24px] font-medium text-[#E6EAF0] leading-snug">
                  Infrastructure increases output without increasing headcount.
                </p>
                <p className="text-[20px] md:text-[24px] font-medium text-[#E6EAF0] leading-snug">
                  Partnership creates structural scale.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 5 — Structured Engagement Models */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1000px]">
            <ScrollAnimation>
              <div className="mb-[60px]">
                <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-4">
                  Structured Engagement Models
                </h2>
                <p className="text-[16px] text-[#AAB2BF]">
                  Partnerships operate under defined infrastructure models.
                </p>
              </div>
            </ScrollAnimation>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-[60px]">
              {[
                {
                  title: "Dedicated Infrastructure Pods",
                  desc: "Embedded teams providing continuous backend execution and system management."
                },
                {
                  title: "SLA-Based Collaboration Frameworks",
                  desc: "Strict operational standards ensuring predictable delivery and response times."
                },
                {
                  title: "Ongoing Optimization Cycles",
                  desc: "Continuous refinement of deployed systems to maintain peak performance."
                },
                {
                  title: "Operational Reporting Systems",
                  desc: "Transparent visibility into infrastructure health and delivery metrics."
                }
              ].map((model, i) => (
                <ScrollAnimation key={i} delay={i * 0.1}>
                  <div className="border-l-2 border-[#4B5563] pl-5 py-1">
                    <h3 className="text-[16px] font-medium text-[#E6EAF0] mb-2">
                      {model.title}
                    </h3>
                    <p className="text-[14px] text-[#AAB2BF] leading-relaxed">
                      {model.desc}
                    </p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>

            <ScrollAnimation delay={0.4}>
              <div className="pt-8 border-t border-[#2C3647]">
                <p className="text-[16px] font-medium text-[#E6EAF0]">
                  Engagements are structured, measurable, and controlled.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 6 — White-Label Execution */}
        <section className="py-[120px] border-b border-[#2C3647] bg-[#0A0C10]">
          <div className="container px-6 mx-auto max-w-[900px] text-center">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-8">
                White-Label Execution
              </h2>
              
              <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed mb-12 max-w-[700px] mx-auto">
                <p>
                  Underpyne operates within your backend environment.
                </p>
                <p>
                  Client-facing communication remains under your brand.
                </p>
                <p>
                  Infrastructure, automation, and system deployment occur without external visibility.
                </p>
              </div>

              <div className="bg-[#161E2B] border border-[#2C3647] p-[28px] rounded-[4px] max-w-[600px] mx-auto text-left">
                <p className="text-[15px] text-[#E6EAF0] font-medium mb-2">
                  Formal NDAs and structured agreements are available.
                </p>
                <p className="text-[15px] text-[#AAB2BF]">
                  Confidentiality is standard practice.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 7 — FINAL CTA */}
        <section className="py-[120px]">
          <div className="container px-6 mx-auto text-center max-w-[800px]">
            <ScrollAnimation>
              <h2 className="text-[28px] md:text-[32px] font-semibold text-[#E6EAF0] mb-10 tracking-tight">
                Expand Delivery Capacity Through Structured Partnership.
              </h2>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button className="w-full bg-accent-highlight hover:bg-accent-core text-white px-8 h-12 rounded-[4px] font-medium shadow-none border-none transition-colors duration-200">
                    Start Partnership Discussion
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full bg-transparent border-[#2C3647] text-[#E6EAF0] hover:border-[#4B5563] hover:bg-[#1B2433] px-8 h-12 rounded-[4px] font-medium shadow-none transition-colors duration-200">
                    Schedule Infrastructure Consultation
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