"use client";

import { useRef, useState } from "react";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { ScrollAnimation } from "@/components/scroll-animation";
import { AssessmentForm } from "@/components/assessment/assessment-form";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function AssessmentPage() {
  const formRef = useRef<HTMLDivElement>(null);
  const [isDimmed, setIsDimmed] = useState(false);

  const scrollToForm = () => {
    setIsDimmed(true);
    if (formRef.current) {
      const y = formRef.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white relative overflow-x-hidden">
      <Header />
      
      {/* Subtle Page Dimming Overlay */}
      <div 
        className={`fixed inset-0 bg-[#0E1116] pointer-events-none z-30 transition-opacity duration-700 ease-out ${
          isDimmed ? "opacity-60" : "opacity-0"
        }`} 
      />

      <main className="pt-[80px]">
        {/* SECTION 1 — HERO */}
        <section className="relative flex flex-col items-center justify-center h-[75vh] min-h-[500px] border-b border-[#2C3647] overflow-hidden">
          {/* Minimalist grid background */}
          <div 
            className="absolute inset-0 opacity-[0.03] blur-[1px] pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(#E6EAF0 1px, transparent 1px), linear-gradient(90deg, #E6EAF0 1px, transparent 1px)', 
              backgroundSize: '64px 64px',
              backgroundPosition: 'center center'
            }} 
          />
          
          <div className="container relative z-10 px-6 mx-auto max-w-[720px] text-center flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-[13px] text-[#7E8794] font-mono uppercase tracking-[0.15em] mb-[12px]"
            >
              System Diagnostic
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="text-[40px] md:text-[48px] font-bold text-[#E6EAF0] tracking-tight mb-[20px] leading-[1.1]"
            >
              Infrastructure Assessment
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="text-[18px] font-medium text-[#C0C8D4] leading-snug mb-[16px]"
            >
              A structured operational diagnostic for agencies scaling beyond internal execution limits.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
              className="text-[15px] text-[#7E8794] leading-relaxed mb-[28px] opacity-80"
            >
              Designed to identify delivery strain, automation gaps, and infrastructure leverage.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <button 
                onClick={scrollToForm}
                className="group relative inline-flex items-center justify-center h-[48px] px-[24px] bg-[#E6EAF0] hover:bg-[#D0D6E0] text-[#0E1116] text-[15px] font-medium rounded-[6px] border border-transparent hover:border-[#AAB2BF] transition-all duration-200 ease-out"
              >
                Begin Diagnostic
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 ease-out group-hover:translate-x-1" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.5, ease: "easeOut" }}
              className="text-[13px] text-[#7E8794] font-mono mt-[12px]"
            >
              Estimated completion time: 4–6 minutes.
            </motion.div>
          </div>
        </section>

        {/* SECTION 2 — Why This Exists */}
        <section className="relative z-10 py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[80px]">
              <ScrollAnimation>
                <h2 className="text-[24px] font-semibold text-primary-text mb-6">
                  Operational Scale Requires Structural Clarity
                </h2>
                <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>Revenue can scale faster than operations.</p>
                  <div className="pl-4 border-l border-[#4B5563] space-y-2 py-2">
                    <p className="text-[#E6EAF0]">Coordination increases.</p>
                    <p className="text-[#E6EAF0]">Execution slows.</p>
                    <p className="text-[#E6EAF0]">Visibility decreases.</p>
                  </div>
                  <p>This diagnostic evaluates whether your current delivery infrastructure can sustain continued growth.</p>
                  <p className="text-[#E6EAF0] font-medium">The objective is structural clarity.</p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.2}>
                <div className="bg-[#151A22] border border-[#2C3647] p-8 rounded-[4px] h-full flex flex-col justify-center">
                  <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-6">Diagnostic Parameters</div>
                  <ul className="space-y-4">
                    <li className="flex items-start text-[14px] text-[#AAB2BF] font-mono">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">01</span> Delivery workflow strain
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF] font-mono">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">02</span> Automation and AI integration depth
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF] font-mono">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">03</span> Development and systems architecture
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF] font-mono">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">04</span> Performance infrastructure stability
                    </li>
                  </ul>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* SECTION 3 — Operational Diagnostic Console */}
        <section ref={formRef} className="relative z-40 py-[80px] md:py-[120px] border-b border-[#2C3647] bg-[#0A0C10]">
          <div className="w-full md:container md:px-6 mx-auto max-w-[720px]">
            <div className="mb-6 md:mb-8 text-center px-5 md:px-0">
              <h2 className="text-[20px] font-semibold text-primary-text">Operational Diagnostic Console</h2>
            </div>
            <AssessmentForm />
          </div>
        </section>

        {/* SECTION 5 — Review Protocol */}
        <section className="relative z-10 py-[120px]">
          <div className="container px-6 mx-auto max-w-[680px] text-center">
            <ScrollAnimation>
              <div className="w-12 h-px bg-[#4B5563] mx-auto mb-8" />
              <h3 className="text-[14px] font-mono uppercase tracking-wider text-[#E6EAF0] mb-8">
                Assessment Review Protocol
              </h3>
              <div className="space-y-4 text-[15px] text-[#AAB2BF] leading-relaxed">
                <p>All submissions are reviewed by infrastructure strategists.</p>
                <p>Inputs are evaluated manually.</p>
                <p>No automated marketing sequences follow this diagnostic.</p>
                <p className="text-[#E6EAF0] font-medium">Information remains confidential.</p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}