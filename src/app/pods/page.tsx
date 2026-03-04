"use client";

import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "@/components/scroll-animation";
import { motion } from "framer-motion";
import Link from "next/link";

export default function PodsPage() {
  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white relative overflow-x-hidden">
      <Header />
      
      <main className="pt-[80px]">
        {/* SECTION 1 — HERO */}
        <section className="pt-[120px] pb-[100px] border-b border-[#2C3647] relative overflow-hidden">
          {/* Faint grid background */}
          <div 
            className="absolute inset-0 opacity-[0.15] pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(#2C3647 1px, transparent 1px), linear-gradient(90deg, #2C3647 1px, transparent 1px)', 
              backgroundSize: '48px 48px',
              backgroundPosition: 'center center'
            }} 
          />
          
          <div className="container relative z-10 px-6 mx-auto max-w-[1100px] text-center">
            <ScrollAnimation>
              <h1 className="text-[42px] md:text-[56px] font-semibold text-primary-text tracking-tight mb-6 leading-[1.1]">
                Backend Infrastructure Pods
              </h1>
              <p className="text-[18px] md:text-[20px] text-[#AAB2BF] max-w-[720px] mx-auto leading-relaxed mb-10">
                Dedicated operational capacity deployed directly into your agency’s delivery system.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-[18px]">
                <Link href="/assessment" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto bg-accent-highlight hover:bg-accent-core text-white px-[28px] py-[16px] h-auto rounded-[4px] font-medium transition-colors duration-180 shadow-none border-none">
                    Request Infrastructure Assessment
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full sm:w-auto bg-transparent border border-[#2C3647] hover:border-[#3A4659] hover:bg-[#141C2B] text-[#E2E8F0] px-[28px] py-[16px] h-auto rounded-[4px] font-medium transition-colors duration-180 shadow-none">
                    Schedule Infrastructure Consultation
                  </Button>
                </Link>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 2 — What Is a Backend Pod? */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
              <ScrollAnimation>
                <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p className="text-[#E6EAF0] font-medium text-[20px] mb-8">
                    A Backend Pod is a dedicated infrastructure unit.
                  </p>
                  <p>It combines automation systems, backend development, performance architecture, and operational support.</p>
                  <p>Each pod expands delivery capacity without increasing headcount.</p>
                  <p>It integrates with your internal team.</p>
                  <div className="pt-4">
                    <p className="text-[#E6EAF0] font-medium">It does not replace leadership.</p>
                    <p className="text-[#E6EAF0] font-medium">It strengthens execution.</p>
                  </div>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.2}>
                <div className="relative w-full aspect-square sm:aspect-[4/3] bg-[#151A22] border border-[#2C3647] rounded-[4px] p-8 flex items-center justify-center">
                  <div className="w-full max-w-[320px] border border-[#4B5563] p-6 flex flex-col gap-3 bg-[#0E1116]">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">Pod Architecture</div>
                    
                    <div className="h-11 border border-[#2C3647] bg-[#1B2433] flex items-center px-4 text-[13px] text-[#AAB2BF]">
                      Automation Systems
                    </div>
                    <div className="h-11 border border-[#2C3647] bg-[#1B2433] flex items-center px-4 text-[13px] text-[#AAB2BF]">
                      Backend Development
                    </div>
                    <div className="h-11 border border-[#2C3647] bg-[#1B2433] flex items-center px-4 text-[13px] text-[#AAB2BF]">
                      Performance Architecture
                    </div>
                    <div className="h-11 border border-[#2C3647] bg-[#1B2433] flex items-center px-4 text-[13px] text-[#AAB2BF]">
                      Operational Support
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* SECTION 3 — Pod Structure Overview */}
        <section className="py-[96px] border-b border-[#2C3647] bg-[#151A22]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] lg:gap-[80px] items-center">
              
              {/* Left Column: Diagram */}
              <ScrollAnimation>
                <div className="grid grid-cols-[auto_1fr] gap-x-4 w-full max-w-[540px] mx-auto lg:mx-0">
                  {/* Row 1 */}
                  <div className="hidden sm:block"></div>
                  <div className="flex justify-center w-full max-w-[360px] col-span-2 sm:col-span-1">
                    <div className="w-full max-w-[280px] border border-[#2C3647] bg-[#0E1116] p-4 text-center rounded-[4px]">
                      <span className="text-[13px] text-[#AAB2BF] font-mono tracking-wide uppercase">Your Agency</span>
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="hidden sm:block"></div>
                  <div className="flex justify-center w-full max-w-[360px] col-span-2 sm:col-span-1">
                    <div className="w-px h-8 bg-[#4B5563] relative">
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 border-b border-r border-[#4B5563] transform rotate-45" />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="hidden sm:flex flex-col justify-center gap-4 text-right pr-2">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider flex items-center justify-end gap-2">
                      Operational Load <span className="text-[#4B5563]">→</span>
                    </div>
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider flex items-center justify-end gap-2">
                      Coordination <span className="text-[#4B5563]">→</span>
                    </div>
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider flex items-center justify-end gap-2">
                      Technical Execution <span className="text-[#4B5563]">→</span>
                    </div>
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider flex items-center justify-end gap-2">
                      Reporting <span className="text-[#4B5563]">→</span>
                    </div>
                  </div>
                  <div className="flex justify-center w-full max-w-[360px] col-span-2 sm:col-span-1">
                    <div className="w-full border border-[#4B5563] bg-[#1C222C] p-8 text-center rounded-[6px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05),0_8px_24px_rgba(0,0,0,0.4)]">
                      <span className="text-[16px] text-[#E6EAF0] font-medium block mb-3">Underpyne Infrastructure Pod</span>
                      <span className="text-[10px] text-[#7E8794] font-mono tracking-wide uppercase">Automation • Systems • Performance • Lifecycle</span>
                    </div>
                  </div>

                  {/* Row 4 */}
                  <div className="hidden sm:block"></div>
                  <div className="flex justify-center w-full max-w-[360px] col-span-2 sm:col-span-1">
                    <div className="w-px h-8 bg-[#4B5563] relative">
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 border-b border-r border-[#4B5563] transform rotate-45" />
                    </div>
                  </div>

                  {/* Row 5 */}
                  <div className="hidden sm:block"></div>
                  <div className="flex justify-center w-full max-w-[360px] col-span-2 sm:col-span-1">
                    <div className="w-full max-w-[280px] border border-[#2C3647] bg-[#0E1116] p-4 text-center rounded-[4px]">
                      <span className="text-[13px] text-[#AAB2BF] font-mono tracking-wide uppercase">Expanded Delivery Capacity</span>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Right Column: Copy */}
              <ScrollAnimation delay={0.2}>
                <div className="space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>
                    The Pod absorbs operational load across automation, backend systems, performance infrastructure, and lifecycle execution.
                  </p>
                  <p>
                    Your internal team focuses on strategy and client relationships.
                  </p>
                  <div className="pt-4">
                    <p className="text-[#E6EAF0] font-medium text-[18px]">
                      Delivery capacity increases without expanding internal headcount.
                    </p>
                  </div>
                </div>
              </ScrollAnimation>

            </div>
          </div>
        </section>

        {/* SECTION 4 — Infrastructure Modules */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1200px]">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-primary-text mb-[60px]">
                Infrastructure Modules
              </h2>
            </ScrollAnimation>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Core Pod */}
              <ScrollAnimation delay={0.1}>
                <div className="bg-[#0A0C10] border border-[#2C3647] border-t-[2px] border-t-[#3A4659] p-8 rounded-[2px] h-full flex flex-col">
                  <div className="text-[10px] text-[#7E8794] font-mono uppercase tracking-wider mb-2">Deployment Unit 01</div>
                  <h3 className="text-[18px] font-medium text-[#E6EAF0] mb-3">Core Infrastructure Pod</h3>
                  <p className="text-[14px] text-[#AAB2BF] mb-8 leading-relaxed min-h-[60px]">
                    Structured automation and backend systems designed to relieve early operational strain.
                  </p>
                  
                  <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-4 border-b border-[#2C3647] pb-2">Operational Scope</div>
                  <ul className="space-y-3 mb-10 flex-grow">
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Workflow automation systems
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Technical backend support
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Foundational SEO infrastructure
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Reporting automation
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Operational oversight
                    </li>
                  </ul>
                  
                  <div className="pt-6 border-t border-[#2C3647]">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">Best Fit</div>
                    <p className="text-[13px] text-[#AAB2BF] leading-relaxed">Agencies with 10–20 team members increasing client volume and coordination complexity.</p>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Growth Pod */}
              <ScrollAnimation delay={0.2}>
                <div className="bg-[#0A0C10] border border-[#2C3647] border-t-[2px] border-t-[#3A4659] p-8 rounded-[2px] h-full flex flex-col">
                  <div className="text-[10px] text-[#7E8794] font-mono uppercase tracking-wider mb-2">Deployment Unit 02</div>
                  <h3 className="text-[18px] font-medium text-[#E6EAF0] mb-3">Growth Infrastructure Pod</h3>
                  <p className="text-[14px] text-[#AAB2BF] mb-8 leading-relaxed min-h-[60px]">
                    Advanced backend architecture designed to support multi-client scaling and service expansion.
                  </p>
                  
                  <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-4 border-b border-[#2C3647] pb-2">Operational Scope</div>
                  <ul className="space-y-3 mb-10 flex-grow">
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Advanced automation architecture
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Custom backend development
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Funnel and performance systems
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Creative production workflows
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Lifecycle automation
                    </li>
                  </ul>
                  
                  <div className="pt-6 border-t border-[#2C3647]">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">Best Fit</div>
                    <p className="text-[13px] text-[#AAB2BF] leading-relaxed">Agencies expanding services or increasing delivery complexity across multiple client accounts.</p>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Dedicated Pod */}
              <ScrollAnimation delay={0.3}>
                <div className="bg-[#0A0C10] border border-[#2C3647] border-t-[2px] border-t-[#3A4659] p-8 rounded-[2px] h-full flex flex-col">
                  <div className="text-[10px] text-[#7E8794] font-mono uppercase tracking-wider mb-2">Deployment Unit 03</div>
                  <h3 className="text-[18px] font-medium text-[#E6EAF0] mb-3">Dedicated Infrastructure Pod</h3>
                  <p className="text-[14px] text-[#AAB2BF] mb-8 leading-relaxed min-h-[60px]">
                    Full backend infrastructure deployment with continuous optimization and dedicated capacity.
                  </p>
                  
                  <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-4 border-b border-[#2C3647] pb-2">Operational Scope</div>
                  <ul className="space-y-3 mb-10 flex-grow">
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Dedicated development capacity
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> AI system implementation
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Comprehensive automation layer
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Performance and SEO infrastructure
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Retention and lifecycle systems
                    </li>
                    <li className="flex items-start text-[14px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Continuous optimization
                    </li>
                  </ul>
                  
                  <div className="pt-6 border-t border-[#2C3647]">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">Best Fit</div>
                    <p className="text-[13px] text-[#AAB2BF] leading-relaxed">Agencies operating at high scale with sustained demand growth.</p>
                  </div>
                </div>
              </ScrollAnimation>
            </div>

            <ScrollAnimation delay={0.4}>
              <p className="text-center text-[13px] text-[#7E8794] font-mono mt-[60px]">
                Pods are deployed based on operational load and growth trajectory.
              </p>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 5 — Structured Comparison Table */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1200px]">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-primary-text mb-[60px]">
                Architecture Comparison
              </h2>
              
              <div className="w-full overflow-x-auto pb-4">
                <div className="min-w-[800px] border border-[#2C3647] rounded-[4px] bg-[#151A22]">
                  {/* Header */}
                  <div className="grid grid-cols-4 border-b border-[#2C3647] bg-[#1B2433]">
                    <div className="p-5 text-[12px] text-[#7E8794] font-mono uppercase tracking-wider">System Layer</div>
                    <div className="p-5 text-[14px] font-medium text-[#E6EAF0] border-l border-[#2C3647]">Core Pod</div>
                    <div className="p-5 text-[14px] font-medium text-[#E6EAF0] border-l border-[#2C3647]">Growth Pod</div>
                    <div className="p-5 text-[14px] font-medium text-[#E6EAF0] border-l border-[#2C3647]">Dedicated Pod</div>
                  </div>
                  
                  {/* Rows */}
                  <div className="grid grid-cols-4 border-b border-[#2C3647]">
                    <div className="p-5 text-[14px] text-[#AAB2BF]">Automation Depth</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Basic</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Advanced</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Full Architecture</div>
                  </div>
                  
                  <div className="grid grid-cols-4 border-b border-[#2C3647]">
                    <div className="p-5 text-[14px] text-[#AAB2BF]">Development Capacity</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Shared Support</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Custom Builds</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Dedicated Capacity</div>
                  </div>
                  
                  <div className="grid grid-cols-4 border-b border-[#2C3647]">
                    <div className="p-5 text-[14px] text-[#AAB2BF]">Performance Systems</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Foundational</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Advanced Tracking</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Full Performance Architecture</div>
                  </div>
                  
                  <div className="grid grid-cols-4 border-b border-[#2C3647]">
                    <div className="p-5 text-[14px] text-[#AAB2BF]">Creative Infrastructure</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Workflow Systems</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Production Pipelines</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Integrated Creative Systems</div>
                  </div>
                  
                  <div className="grid grid-cols-4 border-b border-[#2C3647]">
                    <div className="p-5 text-[14px] text-[#AAB2BF]">Retention Systems</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Basic Automation</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Lifecycle Systems</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Full Retention Infrastructure</div>
                  </div>
                  
                  <div className="grid grid-cols-4">
                    <div className="p-5 text-[14px] text-[#AAB2BF]">Operational Support</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Oversight</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Embedded Support</div>
                    <div className="p-5 text-[14px] text-[#AAB2BF] border-l border-[#2C3647]">Dedicated Pod Team</div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 6 — Why Pods Replace Hiring */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <ScrollAnimation>
              <div className="mb-[60px]">
                <h2 className="text-[28px] font-semibold text-primary-text mb-4">
                  Hiring vs. Infrastructure
                </h2>
                <p className="text-[18px] text-[#AAB2BF]">
                  Hiring scales linearly. <span className="text-[#E6EAF0] font-medium">Infrastructure Pods scale operational leverage.</span>
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 border border-[#2C3647] rounded-[4px] overflow-hidden">
                {/* Hiring Column */}
                <div className="p-10 bg-[#151A22] border-b md:border-b-0 md:border-r border-[#2C3647]">
                  <h3 className="text-[14px] font-mono uppercase tracking-wider text-[#7E8794] mb-8">Hiring</h3>
                  <ul className="space-y-5">
                    <li className="flex items-start text-[15px] text-[#AAB2BF]">
                      <div className="w-1.5 h-1.5 bg-[#4B5563] mt-2 mr-4 shrink-0 rounded-[1px]" /> Fixed salaries
                    </li>
                    <li className="flex items-start text-[15px] text-[#AAB2BF]">
                      <div className="w-1.5 h-1.5 bg-[#4B5563] mt-2 mr-4 shrink-0 rounded-[1px]" /> Recruitment and onboarding time
                    </li>
                    <li className="flex items-start text-[15px] text-[#AAB2BF]">
                      <div className="w-1.5 h-1.5 bg-[#4B5563] mt-2 mr-4 shrink-0 rounded-[1px]" /> HR and compliance overhead
                    </li>
                    <li className="flex items-start text-[15px] text-[#AAB2BF]">
                      <div className="w-1.5 h-1.5 bg-[#4B5563] mt-2 mr-4 shrink-0 rounded-[1px]" /> Role-specific skill limits
                    </li>
                  </ul>
                </div>
                
                {/* Infrastructure Column */}
                <div className="p-10 bg-[#1B2433]">
                  <h3 className="text-[14px] font-mono uppercase tracking-wider text-[#E6EAF0] mb-8">Infrastructure Pod</h3>
                  <ul className="space-y-5">
                    <li className="flex items-start text-[15px] text-[#E6EAF0]">
                      <div className="w-1.5 h-1.5 bg-[#3A5CCC] mt-2 mr-4 shrink-0 rounded-[1px]" /> Immediate deployment
                    </li>
                    <li className="flex items-start text-[15px] text-[#E6EAF0]">
                      <div className="w-1.5 h-1.5 bg-[#3A5CCC] mt-2 mr-4 shrink-0 rounded-[1px]" /> Scalable operational capacity
                    </li>
                    <li className="flex items-start text-[15px] text-[#E6EAF0]">
                      <div className="w-1.5 h-1.5 bg-[#3A5CCC] mt-2 mr-4 shrink-0 rounded-[1px]" /> No employment overhead
                    </li>
                    <li className="flex items-start text-[15px] text-[#E6EAF0]">
                      <div className="w-1.5 h-1.5 bg-[#3A5CCC] mt-2 mr-4 shrink-0 rounded-[1px]" /> Cross-functional execution
                    </li>
                  </ul>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 7 — Deployment Timeline */}
        <section className="py-[96px] border-b border-[#2C3647] bg-[#151A22]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-[60px] lg:gap-[100px]">
              
              {/* Left Column */}
              <ScrollAnimation>
                <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                  Deployment Model
                </div>
                <h2 className="text-[28px] font-semibold text-primary-text mb-6">
                  Deployment Timeline
                </h2>
                <div className="space-y-4 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>Pods are deployed within 2–6 weeks depending on scope.</p>
                  <p>Initial infrastructure becomes operational upon deployment.</p>
                  <p className="text-[#E6EAF0] font-medium text-[18px] mt-2">
                    Continuous optimization begins immediately.
                  </p>
                </div>
              </ScrollAnimation>

              {/* Right Column */}
              <div className="relative flex flex-col gap-8">
                {/* Thin connector line */}
                <div className="absolute left-[5px] top-[5px] bottom-[5px] w-px bg-[#2C3647]" />

                {[
                  { num: "01", title: "Assessment", desc: "Operational audit and infrastructure mapping.", time: "(Week 1)", isLast: false },
                  { num: "02", title: "Architecture", desc: "Backend systems design and automation blueprinting.", time: "(Week 2–3)", isLast: false },
                  { num: "03", title: "Deployment", desc: "Infrastructure integration and system activation.", time: "(Week 3–6 depending on scope)", isLast: false },
                  { num: "04", title: "Optimization", desc: "Continuous refinement and operational tuning.", time: "(Ongoing)", isLast: true },
                ].map((phase, i) => (
                  <ScrollAnimation key={i} delay={i * 0.1}>
                    <div className="relative flex items-start gap-6">
                      {/* Node */}
                      <div className={`relative z-10 w-3 h-3 mt-1.5 shrink-0 border border-[#4B5563] ${phase.isLast ? 'bg-[#4B5563]' : 'bg-[#151A22]'}`} />

                      {/* Content */}
                      <div className="flex flex-col">
                        <div className="flex items-baseline gap-3 mb-1">
                          <span className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider">Phase {phase.num}</span>
                          <span className="text-[16px] font-medium text-[#E6EAF0]">— {phase.title}</span>
                        </div>
                        <p className="text-[15px] text-[#AAB2BF] leading-relaxed mb-1">
                          {phase.desc}
                        </p>
                        <span className="text-[13px] text-[#7E8794] font-mono">
                          {phase.time}
                        </span>
                      </div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 8 — Final CTA */}
        <section className="pt-[100px] pb-[120px]">
          <div className="container px-6 mx-auto max-w-[1100px] text-center">
            <ScrollAnimation>
              <h2 className="text-[36px] md:text-[42px] font-semibold text-primary-text mb-[40px] tracking-tight">
                Deploy Infrastructure That Scales With You.
              </h2>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-[18px]">
                <Link href="/assessment" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto bg-accent-highlight hover:bg-accent-core text-white px-[28px] py-[16px] h-auto rounded-[4px] font-medium transition-colors duration-180 shadow-none border-none">
                    Request Infrastructure Assessment
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full sm:w-auto bg-transparent border border-[#2C3647] hover:border-[#3A4659] hover:bg-[#141C2B] text-[#E2E8F0] px-[28px] py-[16px] h-auto rounded-[4px] font-medium transition-colors duration-180 shadow-none">
                    Expand Delivery Capacity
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