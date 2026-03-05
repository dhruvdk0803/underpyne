"use client";

import { useRef, useState } from "react";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { ScrollAnimation } from "@/components/scroll-animation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
  const formRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [teamSize, setTeamSize] = useState("");
  const [challenge, setChallenge] = useState("");

  const scrollToForm = () => {
    if (formRef.current) {
      const y = formRef.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error("Form submission error", error);
    }
  };

  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white relative overflow-x-hidden">
      <Header />
      
      <main>
        {/* SECTION 1 — HERO */}
        <section className="relative pt-[160px] pb-[120px] flex flex-col items-center text-center border-b border-[#2C3647] overflow-hidden">
          <div className="container relative z-10 max-w-[850px] px-6 mx-auto flex flex-col items-center">
            <motion.h1 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.6, ease: "easeOut" }} 
              className="text-[40px] md:text-[52px] font-semibold text-[#E6EAF0] tracking-tight mb-6 leading-[1.1]"
            >
              Contact Underpyne
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }} 
              className="text-[18px] md:text-[20px] text-[#AAB2BF] mb-4"
            >
              For infrastructure inquiries, partnership discussions, or operational consultations.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 8 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }} 
              className="text-[15px] text-[#7E8794] mb-12"
            >
              Structured conversations begin with clarity.
            </motion.p>
            
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              onClick={scrollToForm}
              className="text-[14px] font-medium text-[#E6EAF0] hover:text-[#AAB2BF] transition-colors duration-200 flex items-center gap-2"
            >
              Start the Conversation <span className="text-[#7E8794]">↓</span>
            </motion.button>
          </div>
        </section>

        {/* SECTION 2 — CONTACT FORM */}
        <section ref={formRef} className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[700px]">
            <ScrollAnimation>
              <div className="text-center mb-10">
                <h2 className="text-[24px] md:text-[28px] font-semibold text-[#E6EAF0] mb-3">
                  Start a Structured Conversation
                </h2>
                <p className="text-[15px] text-[#7E8794]">
                  This form is intended for operational and infrastructure discussions.
                </p>
              </div>

              <div className="bg-[#161E2B] border border-[#2C3647] p-8 md:p-[40px] rounded-[12px]">
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      {/* Web3Forms Hidden Fields */}
                      <input type="hidden" name="access_key" value="1610bec9-a47c-4f1c-a4c5-6b1df6eb28c7" />
                      <input type="checkbox" name="botcheck" style={{ display: 'none' }} />
                      <input type="hidden" name="page_source" value="contact-page" />
                      
                      {/* Hidden fields for Select components */}
                      <input type="hidden" name="team_size" value={teamSize} />
                      <input type="hidden" name="primary_challenge" value={challenge} />

                      <div className="space-y-2">
                        <label className="text-[13px] text-[#AAB2BF] font-medium">Full Name</label>
                        <Input name="name" required className="h-[48px] md:h-[52px] bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563] focus-visible:border-[#4B5563] transition-colors" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[13px] text-[#AAB2BF] font-medium">Work Email</label>
                        <Input name="email" type="email" required className="h-[48px] md:h-[52px] bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563] focus-visible:border-[#4B5563] transition-colors" />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label className="text-[13px] text-[#AAB2BF] font-medium">Company</label>
                          <Input name="company" required className="h-[48px] md:h-[52px] bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563] focus-visible:border-[#4B5563] transition-colors" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[13px] text-[#AAB2BF] font-medium">Role</label>
                          <Input name="role" required className="h-[48px] md:h-[52px] bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563] focus-visible:border-[#4B5563] transition-colors" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[13px] text-[#AAB2BF] font-medium">Team Size</label>
                        <Select required onValueChange={setTeamSize}>
                          <SelectTrigger className="h-[48px] md:h-[52px] bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus:ring-1 focus:ring-[#4B5563] focus:border-[#4B5563] transition-colors">
                            <SelectValue placeholder="Select team size" />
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
                        <label className="text-[13px] text-[#AAB2BF] font-medium">Primary Operational Challenge</label>
                        <Select required onValueChange={setChallenge}>
                          <SelectTrigger className="h-[48px] md:h-[52px] bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus:ring-1 focus:ring-[#4B5563] focus:border-[#4B5563] transition-colors">
                            <SelectValue placeholder="Select primary challenge" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#151A22] border-[#2C3647] text-[#E6EAF0]">
                            <SelectItem value="delivery">Delivery bottlenecks</SelectItem>
                            <SelectItem value="automation">Automation needs</SelectItem>
                            <SelectItem value="development">Development capacity</SelectItem>
                            <SelectItem value="performance">Performance infrastructure</SelectItem>
                            <SelectItem value="general">General inquiry</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[13px] text-[#AAB2BF] font-medium">Message</label>
                        <Textarea 
                          name="message"
                          required
                          placeholder="Brief summary of your operational objective or constraint."
                          className="min-h-[120px] md:min-h-[140px] resize-none bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563] focus-visible:border-[#4B5563] transition-colors placeholder:text-[#4B5563]"
                        />
                      </div>

                      <div className="pt-4">
                        <Button type="submit" className="w-full h-[52px] bg-[#E6EAF0] hover:bg-[#D0D6E0] text-[#0E1116] font-medium rounded-[4px] shadow-none border-none transition-colors duration-200">
                          Submit Inquiry
                        </Button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col items-center justify-center text-center py-12 min-h-[400px]"
                    >
                      <h3 className="text-[24px] font-semibold text-[#E6EAF0] mb-6">
                        Thank you.
                      </h3>
                      <div className="space-y-4 text-[16px] text-[#AAB2BF]">
                        <p>Your message has been received. Our team will review your request and respond shortly.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 3 — STRUCTURED ENGAGEMENT GATEWAY */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[1100px]">
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[80px] items-stretch">
              
              {/* Vertical Accent Line (Desktop Only) */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-[#2C3647] -translate-x-1/2" />

              {/* LEFT PANEL — Consultation Block */}
              <ScrollAnimation yOffset={6}>
                <div className="bg-[#161E2B] border border-[#2C3647] hover:border-[#4B5563] transition-colors duration-300 p-8 md:p-[40px] rounded-[12px] h-full flex flex-col">
                  <h3 className="text-[24px] font-semibold text-[#E6EAF0] mb-3">
                    Schedule Infrastructure Consultation
                  </h3>
                  <p className="text-[15px] text-[#AAB2BF] mb-10 flex-grow">
                    For structured operational discussions and infrastructure alignment.
                  </p>
                  <Button className="w-full h-[52px] bg-[#E6EAF0] hover:bg-[#D0D6E0] text-[#0E1116] font-medium rounded-[4px] shadow-none border-none transition-colors duration-200">
                    Schedule Consultation
                  </Button>
                </div>
              </ScrollAnimation>

              {/* RIGHT PANEL — Direct Contact Details */}
              <ScrollAnimation delay={0.1} yOffset={6}>
                <div className="bg-[#1B2433] border border-[#2C3647] hover:border-[#4B5563] transition-colors duration-300 p-8 md:p-[40px] rounded-[12px] h-full flex flex-col">
                  <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-6">
                    Direct Contact
                  </div>
                  
                  <div className="flex flex-col flex-grow">
                    <div className="py-4 border-b border-[#2C3647] first:pt-0">
                      <div className="text-[12px] text-[#7E8794] mb-1">Email</div>
                      <div className="text-[15px] text-[#E6EAF0]">contact@underpyne.com</div>
                    </div>
                    <div className="py-4 border-b border-[#2C3647] border-b-transparent">
                      <div className="text-[12px] text-[#7E8794] mb-1">Response Time</div>
                      <div className="text-[15px] text-[#E6EAF0]">Within 24 Hours</div>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>

            </div>

            {/* Enterprise Touch */}
            <ScrollAnimation delay={0.2} yOffset={6}>
              <div className="mt-10 text-center">
                <p className="text-[13px] text-[#7E8794] font-mono">
                  All consultations are structured and reviewed prior to scheduling.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 4 — WHAT TO EXPECT */}
        <section className="py-[120px] border-b border-[#2C3647]">
          <div className="container px-6 mx-auto max-w-[800px]">
            <ScrollAnimation>
              <h2 className="text-[24px] font-semibold text-[#E6EAF0] mb-10 text-center md:text-left">
                What to Expect
              </h2>
              
              <div className="relative pl-6 md:pl-8">
                {/* Vertical Accent Line */}
                <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#2C3647]" />
                
                <div className="space-y-[18px] text-[16px] text-[#AAB2BF]">
                  <p>Inquiries are reviewed within 24–48 hours.</p>
                  <p>An initial qualification response is provided.</p>
                  <p>If strategic alignment exists, a structured consultation is scheduled.</p>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* SECTION 5 — CONFIDENTIALITY */}
        <section className="py-[120px]">
          <div className="container px-6 mx-auto max-w-[700px] text-center">
            <ScrollAnimation>
              <h2 className="text-[20px] font-semibold text-[#E6EAF0] mb-6">
                Confidentiality
              </h2>
              <div className="space-y-4 text-[16px] text-[#AAB2BF]">
                <p>All discussions are confidential.</p>
                <p>Underpyne operates under structured engagement agreements when required.</p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}