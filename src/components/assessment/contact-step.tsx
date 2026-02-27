"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StepProps } from "./types";

export const ContactStep = ({ formData, setFormData, onPrev, onSubmit }: StepProps) => {
  return (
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
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[13px] text-[#AAB2BF] font-medium">Work Email</label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[13px] text-[#AAB2BF] font-medium">Role</label>
          <Input
            type="text"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="h-12 bg-[#0E1116] border-[#2C3647] text-[#E6EAF0] rounded-[4px] shadow-none focus-visible:ring-1 focus-visible:ring-[#4B5563]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[13px] text-[#AAB2BF] font-medium">Timeline Urgency</label>
          <Select value={formData.urgency} onValueChange={(v) => setFormData({ ...formData, urgency: v })}>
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
        <Button variant="outline" onClick={onPrev} className="bg-transparent border-[#2C3647] text-[#AAB2BF] hover:bg-[#1B2433] hover:text-white px-4 h-10 rounded-[4px] shadow-none">
          Back
        </Button>
        <Button onClick={onSubmit} className="bg-[#E6EAF0] hover:bg-white text-[#0E1116] px-6 h-10 rounded-[4px] font-medium shadow-none border-none">
          Submit Infrastructure Assessment
        </Button>
      </div>
    </motion.div>
  );
};