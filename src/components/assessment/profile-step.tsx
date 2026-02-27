"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StepProps } from "./types";

export const ProfileStep = ({ formData, setFormData, onNext }: StepProps) => {
  return (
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
          <Select value={formData.agencySize} onValueChange={(v) => setFormData({ ...formData, agencySize: v })}>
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
            onChange={(e) => setFormData({ ...formData, clientVolume: e.target.value })}
            className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[13px] text-[#AAB2BF] font-medium">Core Service Focus</label>
          <Input
            type="text"
            placeholder="e.g. SEO, Paid Media, Full Service"
            value={formData.serviceFocus}
            onChange={(e) => setFormData({ ...formData, serviceFocus: e.target.value })}
            className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[13px] text-[#AAB2BF] font-medium">Revenue Range <span className="text-[#4B5563]">(Optional)</span></label>
          <Select value={formData.revenueRange} onValueChange={(v) => setFormData({ ...formData, revenueRange: v })}>
            <SelectTrigger className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus:ring-1 focus:ring-[#4B5563]">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent className="bg-[#151A22] border-[#2C3647] text-[#E6EAF0]">
              <SelectItem value="under-1m">{"< $1M ARR"}</SelectItem>
              <SelectItem value="1M-3M">$1M – $3M ARR</SelectItem>
              <SelectItem value="3M-10M">$3M – $10M ARR</SelectItem>
              <SelectItem value="10M+">$10M+ ARR</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-[#2C3647] flex items-center justify-between">
        <span className="text-[12px] text-[#7E8794] font-mono">Establishing operational scale.</span>
        <Button onClick={onNext} className="bg-[#2C3647] hover:bg-[#3A4659] text-white px-6 h-10 rounded-[4px] shadow-none border-none">
          Next Step
        </Button>
      </div>
    </motion.div>
  );
};