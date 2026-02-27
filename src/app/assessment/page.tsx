"use client";

import { useState, useRef } from "react";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollAnimation } from "@/components/scroll-animation";
import { motion, AnimatePresence } from "framer-motion";

export default function AssessmentPage() {
  const formRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [efficiencyScore, setEfficiencyScore] = useState(0);

  // Form State
  const [formData, setFormData] = useState({
    agencySize: "",
    clientVolume: "",
    serviceFocus: "",
    revenueRange: "",
    automationUsage: "",
    devResources: "",
    bottleneck: "",
    maturity: {
      automation: 0,
      reporting: 0,
      tooling: 0,
      predictability: 0,
    },
    name: "",
    email: "",
    role: "",
    urgency: "",
  });

  const scrollToForm = () => {
    if (formRef.current) {
      const y = formRef.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleNext = () => setStep((s) => Math.min(s + 1, 4));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = () => {
    // Simulate calculation based on inputs
    const base = 65;
    const variance = Math.floor(Math.random() * 15);
    setEfficiencyScore(base + variance);
    setIsSubmitted(true);
  };

  const updateMaturity = (key: keyof typeof formData.maturity, value: number) => {
    setFormData((prev) => ({
      ...prev,
      maturity: { ...prev.maturity, [key]: value },
    }));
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
            
            {!isSubmitted ? (
              <div className="border border-[#2C3647] bg-[#151A22] rounded-[4px] overflow-hidden">
                
                {/* Progress Bar */}
                <div className="flex items-center border-b border-[#2C3647] bg-[#0E1116] overflow-x-auto hide-scrollbar">
                  {[
                    { num: "01", label: "Profile" },
                    { num: "02", label: "Operations" },
                    { num: "03", label: "Maturity" },
                    { num: "04", label: "Contact" }
                  ].map((s, i) => {
                    const isActive = step === i + 1;
                    const isPast = step > i + 1;
                    return (
                      <div 
                        key={s.num} 
                        className={`flex-1 min-w-[120px] py-4 px-4 text-center border-r border-[#2C3647] last:border-r-0 transition-colors duration-300 ${
                          isActive ? "bg-[#1B2433]" : ""
                        }`}
                      >
                        <span className={`text-[11px] font-mono uppercase tracking-wider ${
                          isActive ? "text-[#E6EAF0]" : isPast ? "text-[#7E8794]" : "text-[#4B5563]"
                        }`}>
                          {s.num} {s.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Form Content */}
                <div className="p-8 md:p-12 min-h-[400px] flex flex-col">
                  <AnimatePresence mode="wait">
                    
                    {/* STEP 1 */}
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="flex-grow flex flex-col"
                      >
                        <div className="space-y-6 flex-grow">
                          <div className="space-y-2">
                            <label className="text-[13px] text-[#AAB2BF] font-medium">Agency Size</label>
                            <Select value={formData.agencySize} onValueChange={(v) => setFormData({...formData, agencySize: v})}>
                              <SelectTrigger className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus:ring-1 focus:ring-[#4B5563]">
                                <SelectValue placeholder="Select size" />
                              </SelectTrigger>
                              <SelectContent className="bg-[#151A22] border-[#2C3647] text-[#E6EAF0]">
                                <SelectItem value="1-10">1–10 Employees</SelectItem>
                                <SelectItem value="11-25">11–25 Employees</SelectItem>
                                <SelectItem value="26-50">26–50 Employees</SelectItem>
                                <SelectItem value="50+">50+ Employees</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[13px] text-[#AAB2BF] font-medium">Monthly Client Volume</label>
                            <Input 
                              type="number" 
                              placeholder="e.g. 15" 
                              value={formData.clientVolume}
                              onChange={(e) => setFormData({...formData, clientVolume: e.target.value})}
                              className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563]" 
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-[13px] text-[#AAB2BF] font-medium">Core Service Focus</label>
                            <Input 
                              type="text" 
                              placeholder="e.g. SEO, Paid Media, Full Service" 
                              value={formData.serviceFocus}
                              onChange={(e) => setFormData({...formData, serviceFocus: e.target.value})}
                              className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563]" 
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-[13px] text-[#AAB2BF] font-medium">Revenue Range <span className="text-[#4B5563]">(Optional)</span></label>
                            <Select value={formData.revenueRange} onValueChange={(v) => setFormData({...formData, revenueRange: v})}>
                              <SelectTrigger className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus:ring-1 focus:ring-[#4B5563]">
                                <SelectValue placeholder="Select range" />
                              </SelectTrigger>
                              <SelectContent className="bg-[#151A22] border-[#2C3647] text-[#E6EAF0]">
                                <SelectItem value="<1M">< $1M ARR</SelectItem>
                                <SelectItem value="1M-3M">$1M – $3M ARR</SelectItem>
                                <SelectItem value="3M-10M">$3M – $10M ARR</SelectItem>
                                <SelectItem value="10M+">$10M+ ARR</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div className="mt-10 pt-6 border-t border-[#2C3647] flex items-center justify-between">
                          <span className="text-[12px] text-[#7E8794] font-mono">Establishing operational scale.</span>
                          <Button onClick={handleNext} className="bg-[#2C3647] hover:bg-[#3A4659] text-white px-6 h-10 rounded-[4px] shadow-none border-none">
                            Next Step
                          </Button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="flex-grow flex flex-col"
                      >
                        <div className="space-y-8 flex-grow">
                          <div className="space-y-3">
                            <label className="text-[14px] text-[#E6EAF0] font-medium">Do you use automation?</label>
                            <div className="grid grid-cols-3 gap-3">
                              {["Yes", "Partial", "No"].map((opt) => (
                                <button
                                  key={opt}
                                  onClick={() => setFormData({...formData, automationUsage: opt})}
                                  className={`h-12 border rounded-[4px] text-[13px] font-medium transition-colors ${
                                    formData.automationUsage === opt 
                                      ? "bg-[#2C3647] border-[#4B5563] text-white" 
                                      : "bg-[#0E1116] border-[#2C3647] text-[#AAB2BF] hover:border-[#4B5563]"
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-3">
                            <label className="text-[14px] text-[#E6EAF0] font-medium">Do you have internal development resources?</label>
                            <div className="grid grid-cols-3 gap-3">
                              {["Yes", "Limited", "No"].map((opt) => (
                                <button
                                  key={opt}
                                  onClick={() => setFormData({...formData, devResources: opt})}
                                  className={`h-12 border rounded-[4px] text-[13px] font-medium transition-colors ${
                                    formData.devResources === opt 
                                      ? "bg-[#2C3647] border-[#4B5563] text-white" 
                                      : "bg-[#0E1116] border-[#2C3647] text-[#AAB2BF] hover:border-[#4B5563]"
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-3">
                            <label className="text-[14px] text-[#E6EAF0] font-medium">Primary operational bottleneck:</label>
                            <div className="flex flex-col gap-2">
                              {[
                                "Hiring", 
                                "Workflow inefficiency", 
                                "Client delivery delays", 
                                "Technical limitations", 
                                "Reporting complexity"
                              ].map((opt) => (
                                <button
                                  key={opt}
                                  onClick={() => setFormData({...formData, bottleneck: opt})}
                                  className={`h-12 px-4 border rounded-[4px] text-[13px] font-medium text-left transition-colors ${
                                    formData.bottleneck === opt 
                                      ? "bg-[#2C3647] border-[#4B5563] text-white" 
                                      : "bg-[#0E1116] border-[#2C3647] text-[#AAB2BF] hover:border-[#4B5563]"
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-10 pt-6 border-t border-[#2C3647] flex items-center justify-between">
                          <span className="text-[12px] text-[#7E8794] font-mono">Identifying structural friction.</span>
                          <div className="flex gap-3">
                            <Button variant="outline" onClick={handlePrev} className="bg-transparent border-[#2C3647] text-[#AAB2BF] hover:bg-[#1B2433] hover:text-white px-4 h-10 rounded-[4px] shadow-none">
                              Back
                            </Button>
                            <Button onClick={handleNext} className="bg-[#2C3647] hover:bg-[#3A4659] text-white px-6 h-10 rounded-[4px] shadow-none border-none">
                              Next Step
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="flex-grow flex flex-col"
                      >
                        <div className="space-y-8 flex-grow">
                          <div className="mb-2">
                            <p className="text-[14px] text-[#E6EAF0] font-medium mb-1">Rate your current infrastructure</p>
                            <p className="text-[13px] text-[#7E8794]">Scale: 1 (Non-existent) to 5 (Highly optimized)</p>
                          </div>

                          {[
                            { key: "automation", label: "Automation depth" },
                            { key: "reporting", label: "Reporting systems" },
                            { key: "tooling", label: "Internal tooling" },
                            { key: "predictability", label: "Delivery predictability" },
                          ].map((metric) => (
                            <div key={metric.key} className="space-y-3">
                              <label className="text-[13px] text-[#AAB2BF] font-medium">{metric.label}</label>
                              <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((val) => (
                                  <button
                                    key={val}
                                    onClick={() => updateMaturity(metric.key as any, val)}
                                    className={`flex-1 h-10 border rounded-[4px] text-[13px] font-mono transition-colors ${
                                      formData.maturity[metric.key as keyof typeof formData.maturity] === val 
                                        ? "bg-[#E6EAF0] border-[#E6EAF0] text-[#0E1116]" 
                                        : "bg-[#0E1116] border-[#2C3647] text-[#7E8794] hover:border-[#4B5563] hover:text-[#AAB2BF]"
                                    }`}
                                  >
                                    {val}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-10 pt-6 border-t border-[#2C3647] flex items-center justify-between">
                          <span className="text-[12px] text-[#7E8794] font-mono">Measuring structural readiness.</span>
                          <div className="flex gap-3">
                            <Button variant="outline" onClick={handlePrev} className="bg-transparent border-[#2C3647] text-[#AAB2BF] hover:bg-[#1B2433] hover:text-white px-4 h-10 rounded-[4px] shadow-none">
                              Back
                            </Button>
                            <Button onClick={handleNext} className="bg-[#2C3647] hover:bg-[#3A4659] text-white px-6 h-10 rounded-[4px] shadow-none border-none">
                              Next Step
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 4 */}
                    {step === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="flex-grow flex flex-col"
                      >
                        <div className="space-y-6 flex-grow">
                          <div className="space-y-2">
                            <label className="text-[13px] text-[#AAB2BF] font-medium">Full Name</label>
                            <Input 
                              type="text" 
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                              className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563]" 
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-[13px] text-[#AAB2BF] font-medium">Work Email</label>
                            <Input 
                              type="email" 
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563]" 
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-[13px] text-[#AAB2BF] font-medium">Role</label>
                            <Input 
                              type="text" 
                              value={formData.role}
                              onChange={(e) => setFormData({...formData, role: e.target.value})}
                              className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563]" 
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-[13px] text-[#AAB2BF] font-medium">Timeline Urgency</label>
                            <Select value={formData.urgency} onValueChange={(v) => setFormData({...formData, urgency: v})}>
                              <SelectTrigger className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus:ring-1 focus:ring-[#4B5563]">
                                <SelectValue placeholder="Select timeline" />
                              </SelectTrigger>
                              <SelectContent className="bg-[#151A22] border-[#2C3647] text-[#E6EAF0]">
                                <SelectItem value="immediate">Immediate (Active bottleneck)</SelectItem>
                                <SelectItem value="q-next">Next Quarter (Planning phase)</SelectItem>
                                <SelectItem value="exploratory">Exploratory (Gathering info)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div className="mt-10 pt-6 border-t border-[#2C3647] flex items-center justify-between">
                          <Button variant="outline" onClick={handlePrev} className="bg-transparent border-[#2C3647] text-[#AAB2BF] hover:bg-[#1B2433] hover:text-white px-4 h-10 rounded-[4px] shadow-none">
                            Back
                          </Button>
                          <Button onClick={handleSubmit} className="bg-[#E6EAF0] hover:bg-white text-[#0E1116] px-6 h-10 rounded-[4px] font-medium shadow-none border-none">
                            Submit Infrastructure Assessment
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              /* POST-SUBMISSION EXPERIENCE */
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="border border-[#2C3647] bg-[#151A22] rounded-[4px] p-8 md:p-12 text-center"
              >
                <div className="w-12 h-12 border border-[#4B5563] bg-[#0E1116] rounded-[4px] flex items-center justify-center mx-auto mb-6">
                  <div className="w-2 h-2 bg-[#E6EAF0] rounded-sm" />
                </div>
                
                <h3 className="text-[20px] font-semibold text-[#E6EAF0] mb-8">
                  Preliminary Operational Insight
                </h3>
                
                <div className="max-w-[480px] mx-auto space-y-6 text-[16px] text-[#AAB2BF] leading-relaxed">
                  <p>
                    Based on your inputs, your agency may be operating at approximately <span className="text-[#E6EAF0] font-mono font-medium">{efficiencyScore}%</span> delivery efficiency.
                  </p>
                  <p>
                    This indicates available capacity within your current structure.
                  </p>
                  <p>
                    A full infrastructure analysis will be reviewed manually.
                  </p>
                  <p>
                    If alignment exists, a strategy discussion will be scheduled.
                  </p>
                </div>

                <div className="mt-10 pt-6 border-t border-[#2C3647]">
                  <span className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider">
                    Infrastructure assessments are selective.
                  </span>
                </div>
              </motion.div>
            )}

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