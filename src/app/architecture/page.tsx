"use client";

import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "@/components/scroll-animation";
import { motion } from "framer-motion";
import Link from "next/link";

const layers = [
  {
    num: "01",
    title: "Automation & Intelligence Layer",
    desc: "Structured automation across delivery operations.",
    bullets: [
      "AI-driven workflow automation",
      "Task orchestration engines",
      "Delivery forecasting systems",
      "Resource allocation optimization",
      "Internal AI assistants",
    ],
    closing: "This layer reduces manual coordination and increases output per team member.",
  },
  {
    num: "02",
    title: "Application & Systems Layer",
    desc: "Backend architecture that supports execution.",
    bullets: [
      "Client portal systems",
      "Multi-tenant environments",
      "API integrations",
      "Secure authentication systems",
      "Modular backend services",
    ],
    closing: "Built to extend delivery without expanding internal teams.",
  },
  {
    num: "03",
    title: "Performance & Growth Layer",
    desc: "Measurement and operational visibility.",
    bullets: [
      "SEO infrastructure foundations",
      "Funnel tracking architecture",
      "Attribution frameworks",
      "Data pipelines",
      "Structured reporting systems",
    ],
    closing: "Enables predictable growth supported by stable backend systems.",
  },
  {
    num: "04",
    title: "Creative & Production Layer",
    desc: "Structured production environments.",
    bullets: [
      "Design workflow systems",
      "Motion production frameworks",
      "Centralized asset libraries",
      "Template-based content systems",
    ],
    closing: "Reduces production friction and turnaround time.",
  },
  {
    num: "05",
    title: "Lifecycle & Retention Layer",
    desc: "Client retention and operational continuity.",
    bullets: [
      "Email automation systems",
      "CRM architecture",
      "Review and feedback workflows",
      "Retention sequencing",
      "Engagement analytics",
    ],
    closing: "Maintains delivery quality at scale.",
  },
];

const AnimatedArrow = ({ label }: { label: string }) => (
  <div className="flex flex-col items-center my-3">
    <span className="text-[11px] text-[#7E8794] font-mono mb-2 tracking-wide">{label}</span>
    <motion.div 
      initial={{ height: 0, opacity: 0 }}
      whileInView={{ height: 32, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      className="relative flex flex-col items-center"
    >
      <div className="w-px h-8 bg-[#4B5563]" />
      <div className="w-1.5 h-1.5 border-b border-r border-[#4B5563] transform rotate-45 -mt-1" />
    </motion.div>
  </div>
);

const ArchitectureDiagram = () => (
  <div className="relative w-full bg-[#0E1116] border border-[#2C3647] rounded-[8px] p-8 flex flex-col items-center justify-center overflow-hidden min-h-[480px]">
    {/* Micro-label */}
    <div className="absolute top-4 left-5 text-[11px] text-[#7E8794] font-mono uppercase tracking-wider">
      Deployment Architecture
    </div>

    {/* Minimalist Grid Background */}
    <div 
      className="absolute inset-0 opacity-[0.15]" 
      style={{ 
        backgroundImage: 'linear-gradient(#2C3647 1px, transparent 1px), linear-gradient(90deg, #2C3647 1px, transparent 1px)', 
        backgroundSize: '24px 24px',
        backgroundPosition: 'center center'
      }} 
    />
    
    <div className="relative z-10 w-full max-w-[360px] flex flex-col items-center mt-6">
      {/* Top Node */}
      <div className="w-full border border-[#2C3647] bg-[#151A22] p-4 text-center rounded-[4px]">
        <span className="text-[13px] text-[#AAB2BF] font-mono tracking-wide uppercase">Internal Agency Team</span>
      </div>
      
      <AnimatedArrow label="integrates with" />
      
      {/* Core Infrastructure Node */}
      <div className="w-full border border-[#4B5563] bg-[#1C222C] p-8 text-center rounded-[6px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_8px_30px_rgba(0,0,0,0.4)] relative">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-[#4B5563]" />
        <span className="text-[16px] text-[#E6EAF0] font-medium block mb-2">Underpyne Infrastructure Layer</span>
        <span className="text-[10px] text-[#7E8794] font-mono tracking-wide uppercase">Automation • Systems • Cloud • Growth • Lifecycle</span>
      </div>
      
      <AnimatedArrow label="amplifies" />
      
      {/* Bottom Node */}
      <div className="w-full border border-[#2C3647] bg-[#151A22] p-4 text-center rounded-[4px]">
        <span className="text-[13px] text-[#AAB2BF] font-mono tracking-wide uppercase">Client Delivery Output</span>
      </div>
    </div>
  </div>
);

export default function ArchitecturePage() {
  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white">
      <Header />
      
      <main className="pt-[120px]">
        {/* SECTION 1 — HERO */}
        <section className="pt-[80px] pb-[100px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <ScrollAnimation>
              <h1 className="text-[42px] md:text-[56px] font-semibold text-primary-text tracking-tight mb-6 leading-[1.1]">
                Infrastructure Architecture
              </h1>
              <p className="text-[18px] md:text-[20px] text-[#AAB2BF] max-w-[720px] leading-relaxed mb-10">
                A deployable backend layer designed to increase delivery capacity without increasing headcount.
              </p>
              <Link href="/assessment">
                <Button className="bg-accent-highlight hover:bg-accent-core text-white px-[28px] py-[16px] h-auto rounded-[8px] font-medium transition-colors duration-180 shadow-none border-none">
                  Request Infrastructure Assessment
                </Button>
              </Link>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 2 — The Infrastructure Philosophy */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[680px] text-center">
            <ScrollAnimation>
              <div className="space-y-8 text-[18px] text-[#AAB2BF] leading-[1.7]">
                <p>Agencies scale revenue faster than operations scale delivery.</p>
                <p>Without structured backend systems, growth introduces strain.</p>
                <p className="text-[#E6EAF0] font-medium text-[20px]">
                  Complexity increases.<br/>
                  Visibility decreases.<br/>
                  Execution slows.
                </p>
                <p>Underpyne deploys operational infrastructure that sustains scale.</p>
                <p>Delivery capacity increases without increasing headcount.</p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 3 — Infrastructure Layers */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-primary-text mb-[80px]">
                Infrastructure Layers
              </h2>
            </ScrollAnimation>

            <div className="flex flex-col">
              {layers.map((layer, index) => (
                <ScrollAnimation key={layer.num} delay={index * 0.1}>
                  <div className="relative py-[60px] border-t border-[#2C3647] group">
                    {/* Large Background Number */}
                    <div className="absolute top-[40px] left-0 text-[120px] font-bold text-[#151A22] leading-none select-none z-0 tracking-tighter">
                      {layer.num}
                    </div>
                    
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-[40px] md:gap-[80px]">
                      <div>
                        <h3 className="text-[22px] font-semibold text-[#E6EAF0] mb-3">
                          {layer.title}
                        </h3>
                        <p className="text-[16px] text-[#AAB2BF] leading-relaxed">
                          {layer.desc}
                        </p>
                      </div>
                      
                      <div className="flex flex-col justify-between">
                        <ul className="space-y-3 mb-8">
                          {layer.bullets.map((bullet, i) => (
                            <li key={i} className="flex items-start text-[15px] text-[#AAB2BF]">
                              <span className="mr-3 text-[#4B5563] mt-[2px]">—</span>
                              {bullet}
                            </li>
                          ))}
                        </ul>
                        <div className="pt-6 border-t border-[#2C3647]">
                          <p className="text-[15px] font-medium text-[#E6EAF0]">
                            {layer.closing}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — Deployment Model */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-primary-text mb-[60px]">
                How Infrastructure Is Deployed
              </h2>
            </ScrollAnimation>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] lg:gap-0 items-center relative">
              {/* Subtle Vertical Divider */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-[#2C3647] -translate-x-1/2" />

              <ScrollAnimation className="lg:pr-[60px]">
                <div className="space-y-4 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p className="text-[#E6EAF0] font-medium">Underpyne operates as a backend layer behind your agency.</p>
                  
                  <ul className="space-y-2.5 py-2">
                    <li className="flex items-start">
                      <div className="w-1.5 h-1.5 bg-[#4B5563] mt-2 mr-3 shrink-0 rounded-[1px]" />
                      Dedicated backend pods
                    </li>
                    <li className="flex items-start">
                      <div className="w-1.5 h-1.5 bg-[#4B5563] mt-2 mr-3 shrink-0 rounded-[1px]" />
                      Embedded systems integration
                    </li>
                    <li className="flex items-start">
                      <div className="w-1.5 h-1.5 bg-[#4B5563] mt-2 mr-3 shrink-0 rounded-[1px]" />
                      White-label execution capability
                    </li>
                    <li className="flex items-start">
                      <div className="w-1.5 h-1.5 bg-[#4B5563] mt-2 mr-3 shrink-0 rounded-[1px]" />
                      SLA-based operational standards
                    </li>
                  </ul>
                  
                  <div className="pt-2 space-y-4">
                    <p>Infrastructure integrates with your internal team.</p>
                    <p>It does not replace leadership.</p>
                    <p className="text-[#E6EAF0] font-medium">It extends delivery capacity without increasing headcount.</p>
                  </div>
                </div>
              </ScrollAnimation>
              
              <ScrollAnimation delay={0.2} className="lg:pl-[60px]">
                <ArchitectureDiagram />
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* SECTION 5 — Security & Reliability */}
        <section className="py-[120px] border-b border-[#2C3647] overflow-hidden">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-[60px] lg:gap-0 relative">
              
              {/* Subtle Vertical Divider */}
              <div className="hidden lg:block absolute left-[41.666%] top-0 bottom-0 w-px bg-[#2C3647]" />

              {/* Left Column: Text */}
              <ScrollAnimation className="lg:pr-[60px] flex flex-col justify-between">
                <div>
                  <h2 className="text-[28px] font-semibold text-primary-text mb-2">
                    Security & Operational Stability
                  </h2>
                  <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-8">
                    Foundational Infrastructure Controls
                  </div>
                  
                  <div className="space-y-2 text-[16px] text-[#AAB2BF] leading-relaxed">
                    <p>Operational stability is not optional.</p>
                    <p>It is engineered.</p>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-[#2C3647]">
                  <p className="text-[18px] font-semibold text-[#E6EAF0] leading-snug">
                    Infrastructure must scale without compromising control.
                  </p>
                </div>
              </ScrollAnimation>

              {/* Right Column: Grid */}
              <ScrollAnimation delay={0.2} className="relative lg:pl-[60px] py-4 lg:py-0">
                {/* Faint Grid Background */}
                <div 
                  className="absolute inset-0 opacity-[0.06] pointer-events-none" 
                  style={{ 
                    backgroundImage: 'linear-gradient(#E6EAF0 1px, transparent 1px), linear-gradient(90deg, #E6EAF0 1px, transparent 1px)', 
                    backgroundSize: '32px 32px',
                    backgroundPosition: 'center center'
                  }} 
                />
                
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Block 1 */}
                  <div className="bg-[#151A22] border border-[#2C3647] p-6 rounded-[4px]">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">Secure Architecture</div>
                    <p className="text-[14px] text-[#AAB2BF] leading-relaxed">System design built with layered protection and isolation.</p>
                  </div>
                  
                  {/* Block 2 */}
                  <div className="bg-[#151A22] border border-[#2C3647] p-6 rounded-[4px]">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">Access Controls</div>
                    <p className="text-[14px] text-[#AAB2BF] leading-relaxed">Granular role-based permissions across environments.</p>
                  </div>
                  
                  {/* Block 3 */}
                  <div className="bg-[#151A22] border border-[#2C3647] p-6 rounded-[4px]">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">Redundancy</div>
                    <p className="text-[14px] text-[#AAB2BF] leading-relaxed">Multi-layer infrastructure resilience.</p>
                  </div>
                  
                  {/* Block 4 */}
                  <div className="bg-[#151A22] border border-[#2C3647] p-6 rounded-[4px]">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">Monitoring</div>
                    <p className="text-[14px] text-[#AAB2BF] leading-relaxed">Continuous system health visibility.</p>
                  </div>
                  
                  {/* Block 5 */}
                  <div className="bg-[#151A22] border border-[#2C3647] p-6 rounded-[4px]">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">Optimization</div>
                    <p className="text-[14px] text-[#AAB2BF] leading-relaxed">Performance and security tuning cycles.</p>
                  </div>
                  
                  {/* Block 6 */}
                  <div className="bg-[#151A22] border border-[#2C3647] p-6 rounded-[4px]">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">Infrastructure Audits</div>
                    <p className="text-[14px] text-[#AAB2BF] leading-relaxed">Ongoing validation and review protocols.</p>
                  </div>
                </div>
              </ScrollAnimation>

            </div>
          </div>
        </section>

        {/* SECTION 6 — Why Infrastructure Replaces Hiring */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <ScrollAnimation>
              <h2 className="text-[28px] font-semibold text-primary-text mb-[60px]">
                Infrastructure vs Hiring
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 border border-[#2C3647] rounded-[8px] overflow-hidden">
                {/* Hiring Column */}
                <div className="p-8 md:p-12 bg-[#151A22] border-b md:border-b-0 md:border-r border-[#2C3647]">
                  <h3 className="text-[20px] font-medium text-[#E6EAF0] mb-8">Hiring</h3>
                  <ul className="space-y-5">
                    <li className="flex items-start text-[15px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Linear cost growth
                    </li>
                    <li className="flex items-start text-[15px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Longer onboarding cycles
                    </li>
                    <li className="flex items-start text-[15px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Increased coordination overhead
                    </li>
                  </ul>
                </div>
                
                {/* Infrastructure Column */}
                <div className="p-8 md:p-12 bg-[#1B2433]">
                  <h3 className="text-[20px] font-medium text-[#E6EAF0] mb-8">Infrastructure</h3>
                  <ul className="space-y-5">
                    <li className="flex items-start text-[15px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Scalable systems
                    </li>
                    <li className="flex items-start text-[15px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Immediate operational lift
                    </li>
                    <li className="flex items-start text-[15px] text-[#AAB2BF]">
                      <span className="mr-3 text-[#4B5563] mt-[2px]">—</span> Controlled margin expansion
                    </li>
                  </ul>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 7 — Final CTA */}
        <section className="pt-[100px] pb-[120px]">
          <div className="container px-6 mx-auto max-w-[1100px] text-center">
            <ScrollAnimation>
              <h2 className="text-[36px] md:text-[42px] font-semibold text-primary-text mb-[40px] tracking-tight">
                Build Infrastructure That Sustains Growth.
              </h2>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-[18px]">
                <Link href="/assessment" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto bg-accent-highlight hover:bg-accent-core text-white px-[28px] py-[16px] h-auto rounded-[8px] font-medium transition-colors duration-180 shadow-none border-none">
                    Request Infrastructure Assessment
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full sm:w-auto bg-transparent border border-[#2C3647] hover:border-[#3A4659] hover:bg-[#141C2B] text-[#E2E8F0] px-[28px] py-[16px] h-auto rounded-[8px] font-medium transition-colors duration-180 shadow-none">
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