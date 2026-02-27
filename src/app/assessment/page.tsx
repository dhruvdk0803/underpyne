"use client";

import { useRef } from "react";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "@/components/scroll-animation";
import { AssessmentForm } from "@/components/assessment/assessment-form";

export default function AssessmentPage() {
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    if (formRef.current) {
      const y = formRef.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white">
      <Header />
      
      <main className="pt-[80px]">
        {/* SECTION 1 — HERO */}
        <section className="pt-[140px] pb-[120px] relative overflow-hidden border-b border-[#2C3647]">
          {/* Minimalist grid background */}
          <div 
            className="absolute inset-0 opacity-[0.05] pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(#E6EAF0 1px, transparent 1px), linear-gradient(90deg, #E6EAF0 1px, transparent 1px)', 
              backgroundSize: '64px 64px',
              backgroundPosition: 'center center'
            }} 
          />
          
          <div className="container relative z-10 px-6 mx-auto max-w-[800px] text-center">
            <ScrollAnimation>
              <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-6">
                System Diagnostic
              </div>
              <h1 className="text-[40px] md:text-[52px] font-semibold text-primary-text tracking-tight mb-6 leading-[1.1]">
                Infrastructure Assessment
              </h1>
              <p className="text-[18px] md:text-[20px] text-[#E6EAF0] leading-relaxed mb-4">
                A structured operational diagnostic for agencies scaling beyond internal execution limits.
              </p>
              <p className="text-[15px] text-[#7E8794] mb-10">
                Designed to identify delivery strain, automation gaps, and infrastructure leverage.
              </p>
              <div className="flex flex-col items-center gap-4">
                <Button 
                  onClick={scrollToForm}
                  className="bg-[#E6EAF0] hover:bg-white text-[#0E1116] px-[32px] py-[16px] h-auto rounded-[4px] font-medium transition-colors duration-180 shadow-none border-none"
                >
                  Begin Diagnostic
                </Button>
                <span className="text-[12px] text-[#7E8794] font-mono">
                  Estimated completion time: 4–6 minutes.
                </span>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 2 — Why This Exists */}
        <section className="py-[120px] border-b border-[#2C3647]">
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
        <section ref={formRef} className="py-[120px] border-b border-[#2C3647] bg-[#0A0C10]">
          <div className="container px-6 mx-auto max-w-[720px]">
            <div className="mb-8 text-center">
              <h2 className="text-[20px] font-semibold text-primary-text">Operational Diagnostic Console</h2>
            </div>
            <AssessmentForm />
          </div>
        </section>

        {/* SECTION 5 — Review Protocol */}
        <section className="py-[120px]">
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