"use client";

import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { ScrollAnimation } from "@/components/scroll-animation";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

const ArchitectureDiagram = () => (
  <div className="relative w-full max-w-[600px] mx-auto border border-[#2C3647] bg-[#0E1116] rounded-[4px] p-10 flex flex-col items-center justify-center overflow-hidden mt-20">
    {/* Faint Grid Background */}
    <div 
      className="absolute inset-0 opacity-[0.04] pointer-events-none" 
      style={{ 
        backgroundImage: 'linear-gradient(#E6EAF0 1px, transparent 1px), linear-gradient(90deg, #E6EAF0 1px, transparent 1px)', 
        backgroundSize: '24px 24px',
        backgroundPosition: 'center center'
      }} 
    />
    
    <div className="relative z-10 w-full flex flex-col items-center">
      {/* Top Node */}
      <div className="w-full max-w-[280px] border border-[#2C3647] bg-[#151A22] p-4 text-center rounded-[2px]">
        <span className="text-[12px] text-[#AAB2BF] font-mono tracking-wide uppercase">Agency Layer</span>
      </div>
      
      {/* Arrow */}
      <div className="flex flex-col items-center my-3">
        <div className="w-px h-8 bg-[#4B5563]" />
        <div className="w-1.5 h-1.5 border-b border-r border-[#4B5563] transform rotate-45 -mt-1" />
      </div>
      
      {/* Middle Node */}
      <div className="w-full max-w-[340px] border border-[#4B5563] bg-[#1C222C] p-5 text-center rounded-[2px]">
        <span className="text-[14px] text-[#E6EAF0] font-medium block">Underpyne Infrastructure</span>
      </div>
      
      {/* Arrow */}
      <div className="flex flex-col items-center my-3">
        <div className="w-px h-8 bg-[#4B5563]" />
        <div className="w-1.5 h-1.5 border-b border-r border-[#4B5563] transform rotate-45 -mt-1" />
      </div>
      
      {/* Bottom Node */}
      <div className="w-full max-w-[280px] border border-[#2C3647] bg-[#151A22] p-4 text-center rounded-[2px]">
        <span className="text-[12px] text-[#AAB2BF] font-mono tracking-wide uppercase">Secure Cloud Environment</span>
      </div>
    </div>
  </div>
);

export default function SecurityPage() {
  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white relative overflow-x-hidden">
      <Header />
      
      <main className="pt-[80px]">
        {/* SECTION 1 — HERO */}
        <section className="relative pt-[140px] pb-[100px] flex flex-col items-center text-center border-b border-[#2C3647] overflow-hidden">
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
              transition={{ duration: 0.4, ease: "easeOut" }} 
              className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-6"
            >
              Infrastructure Standards
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.4, ease: "easeOut" }} 
              className="text-[40px] md:text-[52px] font-semibold text-[#E6EAF0] tracking-tight mb-6 leading-[1.1]"
            >
              Security & Reliability
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }} 
              className="text-[18px] md:text-[20px] text-[#AAB2BF] mb-10 leading-relaxed max-w-[700px] mx-auto"
            >
              Infrastructure designed for stability, controlled access, and sustained operational performance.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            >
              <Link href="/assessment">
                <Button className="bg-accent-highlight hover:bg-accent-core text-white px-8 h-12 rounded-[4px] font-medium shadow-none border-none transition-colors duration-200">
                  Request Infrastructure Assessment
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2 — Infrastructure Stability */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
              <ScrollAnimation>
                <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                  Stability Layer
                </div>
                <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-6">
                  Built for Operational Continuity
                </h2>
                <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>
                    Underpyne systems are architected to maintain uptime, performance, and delivery reliability as client volume increases.
                  </p>
                  <p>
                    Infrastructure must scale without introducing instability.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.2}>
                <div className="bg-[#161E2B] border border-[#2C3647] p-[28px] rounded-[4px]">
                  <h3 className="text-[15px] font-medium text-[#E6EAF0] mb-6 border-b border-[#2C3647] pb-4">
                    Infrastructure Principles
                  </h3>
                  <ul className="space-y-4">
                    <li className="text-[14px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span>
                      High-availability architecture
                    </li>
                    <li className="text-[14px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span>
                      Redundant deployment configurations
                    </li>
                    <li className="text-[14px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span>
                      Scalable cloud environments
                    </li>
                    <li className="text-[14px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span>
                      Continuous performance monitoring
                    </li>
                  </ul>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* SECTION 3 — Data Security & Access Control */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
              
              {/* Left: Capability Panel (Desktop order reversed via CSS or DOM) */}
              <ScrollAnimation delay={0.2} className="order-2 lg:order-1">
                <div className="bg-[#161E2B] border border-[#2C3647] p-[28px] rounded-[4px]">
                  <h3 className="text-[15px] font-medium text-[#E6EAF0] mb-6 border-b border-[#2C3647] pb-4">
                    Security Controls
                  </h3>
                  <ul className="space-y-4">
                    <li className="text-[14px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span>
                      Role-based access control
                    </li>
                    <li className="text-[14px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span>
                      Secure authentication layers
                    </li>
                    <li className="text-[14px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span>
                      Environment separation (dev / staging / production)
                    </li>
                    <li className="text-[14px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span>
                      Encrypted data handling
                    </li>
                    <li className="text-[14px] text-[#AAB2BF] flex items-start">
                      <span className="mr-4 text-[#4B5563] mt-[2px]">—</span>
                      Controlled API access
                    </li>
                  </ul>
                </div>
              </ScrollAnimation>

              {/* Right: Text */}
              <ScrollAnimation className="order-1 lg:order-2">
                <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-6">
                  Secure by Design
                </h2>
                <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>
                    Backend systems are deployed with structured access control and data protection standards.
                  </p>
                  <p>
                    Security is integrated into architecture, not added later.
                  </p>
                </div>
              </ScrollAnimation>

            </div>

            {/* Optional Premium Upgrade: Architecture Diagram */}
            <ScrollAnimation delay={0.3}>
              <ArchitectureDiagram />
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 4 — Monitoring & Optimization */}
        <section className="py-[120px] border-b border-[#2C3647] bg-[#0A0C10]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <ScrollAnimation delay={0.0}>
                <div className="relative bg-[#151A22] border border-[#2C3647] p-8 rounded-[2px] h-full flex flex-col">
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#4B5563] opacity-50" />
                  <div className="text-[10px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">System Control</div>
                  <h3 className="text-[16px] font-medium text-[#E6EAF0] mb-3">Log Monitoring Systems</h3>
                  <p className="text-[14px] text-[#AAB2BF] leading-relaxed">
                    Infrastructure visibility supports early detection of operational strain.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.1}>
                <div className="relative bg-[#151A22] border border-[#2C3647] p-8 rounded-[2px] h-full flex flex-col">
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#4B5563] opacity-50" />
                  <div className="text-[10px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">System Control</div>
                  <h3 className="text-[16px] font-medium text-[#E6EAF0] mb-3">Performance Metric Tracking</h3>
                  <p className="text-[14px] text-[#AAB2BF] leading-relaxed">
                    Continuous measurement of system throughput and resource utilization.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.2}>
                <div className="relative bg-[#151A22] border border-[#2C3647] p-8 rounded-[2px] h-full flex flex-col">
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#4B5563] opacity-50" />
                  <div className="text-[10px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">System Control</div>
                  <h3 className="text-[16px] font-medium text-[#E6EAF0] mb-3">System Health Diagnostics</h3>
                  <p className="text-[14px] text-[#AAB2BF] leading-relaxed">
                    Automated evaluation of backend services and database integrity.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.3}>
                <div className="relative bg-[#151A22] border border-[#2C3647] p-8 rounded-[2px] h-full flex flex-col">
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#4B5563] opacity-50" />
                  <div className="text-[10px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">System Control</div>
                  <h3 className="text-[16px] font-medium text-[#E6EAF0] mb-3">Structured Optimization Cycles</h3>
                  <p className="text-[14px] text-[#AAB2BF] leading-relaxed">
                    Methodical refinement of infrastructure to sustain peak performance.
                  </p>
                </div>
              </ScrollAnimation>

            </div>
          </div>
        </section>

        {/* SECTION 5 — Deployment Discipline */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[800px]">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-[#E6EAF0] mb-6">
                Structured Deployment Practices
              </h2>
              <p className="text-[16px] text-[#AAB2BF] mb-10 leading-relaxed">
                Methodical release cycles ensure operational stability during infrastructure updates.
              </p>

              <div className="flex flex-col gap-4">
                {[
                  "Version-controlled deployments",
                  "Staged rollouts",
                  "Backup and rollback protocols",
                  "CI/CD pipeline integration"
                ].map((item, i) => (
                  <div key={i} className="flex items-center bg-[#151A22] border border-[#2C3647] p-5 rounded-[2px]">
                    <div className="w-2 h-2 bg-[#4B5563] mr-6 shrink-0 rounded-[1px]" />
                    <span className="text-[15px] text-[#E6EAF0] font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 6 — Operational Confidentiality */}
        <section className="py-[140px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[700px] text-center">
            <ScrollAnimation>
              <h2 className="text-[24px] font-semibold text-[#E6EAF0] mb-8">
                Operational Confidentiality
              </h2>
              <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                <p>
                  Underpyne operates as a backend infrastructure partner.
                </p>
                <p>
                  Client data, internal workflows, and proprietary processes remain confidential.
                </p>
                <p>
                  Formal NDAs and structured engagement agreements are available upon request.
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
                Infrastructure You Can Rely On
              </h2>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/assessment" className="w-full sm:w-auto">
                  <Button className="w-full bg-accent-highlight hover:bg-accent-core text-white px-8 h-12 rounded-[4px] font-medium shadow-none border-none transition-colors duration-200">
                    Request Infrastructure Assessment
                  </Button>
                </Link>
                <Button variant="outline" className="w-full sm:w-auto bg-transparent border-[#2C3647] text-[#E6EAF0] hover:border-[#4B5563] hover:bg-[#1B2433] px-8 h-12 rounded-[4px] font-medium shadow-none transition-colors duration-200">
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