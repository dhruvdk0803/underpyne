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
          {/* Faint grid background */}
          <div 
            className="absolute inset-0 opacity-[0.08] pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(#E6EAF0 1px, transparent 1px), linear-gradient(90deg, #E6EAF0 1px, transparent 1px)', 
              backgroundSize: '64px 64px',
              backgroundPosition: 'center center'
            }} 
          />
          
          <div className="container relative z-10 px-6 mx-auto max-w-[800px] text-center">
            <ScrollAnimation>
              <h1 className="text-[40px] md:text-[52px] font-semibold text-primary-text tracking-tight mb-6 leading-[1.1]">
                Infrastructure Assessment
              </h1>
              <p className="text-[18px] md:text-[20px] text-[#E6EAF0] leading-relaxed mb-4">
                A structured review of your delivery systems, automation depth, and operational capacity.
              </p>
              <p className="text-[15px] text-[#7E8794] mb-10">
                Designed for agencies scaling beyond internal execution limits.
              </p>
              <Button 
                onClick={scrollToForm}
                className="bg-[#E6EAF0] hover:bg-white text-[#0E1116] px-[32px] py-[16px] h-auto rounded-[4px] font-medium transition-colors duration-180 shadow-none border-none"
              >
                Start Assessment
              </Button>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 2 — What This Assessment Covers */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[80px]">
              <ScrollAnimation>
                <h2 className="text-[24px] font-semibold text-primary-text mb-6">
                  What This Assessment Covers
                </h2>
                <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>This assessment evaluates the structural integrity of your delivery operations.</p>
                  <p>The objective is clarity.</p>
                  <p>Where strain exists.<br/>Where leverage exists.<br/>Where infrastructure can increase delivery capacity without increasing headcount.</p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.2}>
                <div className="bg-[#151A22] border border-[#2C3647] p-8 rounded-[4px]">
                  <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-6">It identifies:</div>
                  <ul className="space-y-4">
                    <li className="flex items-start text-[15px] text-[#E6EAF0]">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span> Delivery workflow strain
                    </li>
                    <li className="flex items-start text-[15px] text-[#E6EAF0]">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span> Automation and AI integration depth
                    </li>
                    <li className="flex items-start text-[15px] text-[#E6EAF0]">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span> Development and systems architecture maturity
                    </li>
                    <li className="flex items-start text-[15px] text-[#E6EAF0]">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span> Performance infrastructure stability
                    </li>
                    <li className="flex items-start text-[15px] text-[#E6EAF0]">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span> Capacity gaps limiting scale
                    </li>
                  </ul>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* SECTION 3 — Multi-Step Assessment Interface */}
        <section ref={formRef} className="py-[120px] border-b border-[#2C3647] bg-[#0A0C10]">
          <div className="container px-6 mx-auto max-w-[720px]">
            <AssessmentForm />
          </div>
        </section>

        {/* SECTION 4 — What Happens Next */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[680px] text-center">
            <ScrollAnimation>
              <h2 className="text-[24px] font-semibold text-primary-text mb-8">
                What Happens Next
              </h2>
              <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                <p>We analyze your operational inputs.</p>
                <p>We identify structural bottlenecks.</p>
                <p>We determine where infrastructure can increase delivery capacity.</p>
                <p>If alignment exists, a strategy call is scheduled.</p>
                <div className="pt-4">
                  <p className="text-[#E6EAF0] font-medium">Not every agency proceeds.</p>
                  <p className="text-[#E6EAF0] font-medium">This assessment is selective.</p>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 5 — Trust Layer */}
        <section className="py-[80px]">
          <div className="container px-6 mx-auto max-w-[680px] text-center">
            <ScrollAnimation>
              <div className="w-12 h-px bg-[#4B5563] mx-auto mb-8" />
              <h3 className="text-[14px] font-mono uppercase tracking-wider text-[#E6EAF0] mb-6">
                Confidential & Reviewed Manually
              </h3>
              <div className="space-y-2 text-[14px] text-[#7E8794]">
                <p>Assessments are reviewed by infrastructure strategists.</p>
                <p>All submitted information remains confidential.</p>
                <p>No marketing automation. No distribution of data.</p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}