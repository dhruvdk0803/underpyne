"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTypewriter } from "@/hooks/use-typewriter";
import { Separator } from "../ui/separator";

const analysisResponseText = `Based on your description, your primary constraint appears to be operational coordination overhead.

Agencies at your scale typically experience a 20–40% delivery inefficiency due to workflow fragmentation.

Infrastructure can absorb this load without expanding internal headcount.`;

export const InfrastructureConsole = () => {
  const [inputValue, setInputValue] = useState("");
  const [showResponsePanel, setShowResponsePanel] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [agencySize, setAgencySize] = useState("");

  const displayText = useTypewriter(showResponsePanel ? analysisResponseText : null, 30);

  const handleAnalyze = () => {
    if (!formSubmitted) {
      setShowLeadModal(true);
    } else {
      setShowResponsePanel(true);
    }
  };

  return (
    <div className="w-full max-w-[720px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        className="relative"
      >
        <div className="relative flex items-center w-full p-1.5 bg-console-bg border border-border-divider rounded-md shadow-none">
          <div className="w-2 h-2 mx-4 rounded-sm bg-accent-highlight" />
          <Input
            type="text"
            placeholder="Describe your delivery bottleneck…"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full h-12 text-[15px] bg-transparent border-none placeholder:text-muted-text text-primary-text focus-visible:ring-0 focus-visible:ring-offset-0 rounded-none"
          />
          <Button
            onClick={handleAnalyze}
            className="px-6 h-10 text-[14px] font-medium text-white transition-colors duration-150 rounded-[4px] bg-accent-highlight hover:bg-accent-core shadow-none border-none"
          >
            Analyze
          </Button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showResponsePanel && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="p-8 mt-4 border rounded-md bg-structured-slate border-border-divider text-left"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-accent-highlight animate-pulse" />
              <span className="text-xs font-mono text-muted-text uppercase tracking-wider">System Output</span>
            </div>
            <p className="whitespace-pre-wrap text-[15px] text-primary-text leading-relaxed">{displayText}</p>
            <Separator className="my-8 bg-border-divider" />
            <div className="space-y-5">
              <p className="text-[15px] font-medium text-primary-text">Would you like a full infrastructure assessment?</p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link href="/assessment">
                  <Button className="h-10 px-5 text-[14px] font-medium text-white bg-accent-highlight hover:bg-accent-core rounded-[4px] shadow-none border-none">
                    Request Assessment
                  </Button>
                </Link>
                <Button variant="outline" className="h-10 px-5 text-[14px] font-medium border-border-divider bg-transparent hover:bg-layer-bg text-primary-text rounded-[4px] shadow-none">
                  Download Report
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Dialog open={showLeadModal} onOpenChange={setShowLeadModal}>
        <DialogContent className="bg-infra-black border-border-divider rounded-lg shadow-2xl sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold tracking-tight text-primary-text">Infrastructure Analysis</DialogTitle>
          </DialogHeader>
          
          <form action="https://api.web3forms.com/submit" method="POST" className="space-y-5 mt-4">
            {/* Web3Forms Hidden Fields */}
            <input type="hidden" name="access_key" value="1610bec9-a47c-4f1c-a4c5-6b1df6eb28c7" />
            <input type="hidden" name="redirect" value="https://underpyne.com/thank-you" />
            <input type="checkbox" name="botcheck" style={{ display: 'none' }} />
            <input type="hidden" name="page_source" value="infrastructure-console" />
            <input type="hidden" name="message" value={`Lead from Infrastructure Console. Bottleneck described: ${inputValue}`} />
            <input type="hidden" name="agency_size" value={agencySize} />

            <div className="space-y-2">
              <label className="text-xs font-medium text-secondary-text uppercase tracking-wider">Full Name</label>
              <Input name="name" required placeholder="Jane Doe" className="h-11 bg-structured-slate border-border-divider rounded-md text-primary-text shadow-none focus-visible:ring-1 focus-visible:ring-accent-highlight" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-secondary-text uppercase tracking-wider">Work Email</label>
              <Input name="email" type="email" required placeholder="jane@agency.com" className="h-11 bg-structured-slate border-border-divider rounded-md text-primary-text shadow-none focus-visible:ring-1 focus-visible:ring-accent-highlight" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-secondary-text uppercase tracking-wider">Agency Size</label>
              <Select required onValueChange={setAgencySize}>
                <SelectTrigger className="h-11 bg-structured-slate border-border-divider rounded-md text-primary-text shadow-none focus:ring-1 focus:ring-accent-highlight">
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent className="bg-structured-slate border-border-divider text-primary-text">
                  <SelectItem value="1-10">1-10</SelectItem>
                  <SelectItem value="11-50">11-50</SelectItem>
                  <SelectItem value="51-200">51-200</SelectItem>
                  <SelectItem value="200+">200+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full h-11 mt-4 text-[15px] font-medium text-white bg-accent-highlight hover:bg-accent-core rounded-md shadow-none border-none">
              Unlock Report
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};