"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTypewriter } from "@/hooks/use-typewriter";
import { Separator } from "../ui/separator";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Please enter your full name." }),
  workEmail: z.string().email({ message: "Please enter a valid work email." }),
  agencySize: z.string().min(1, { message: "Please select your agency size." }),
});

const analysisResponseText = `Based on your description, your primary constraint appears to be operational coordination overhead.

Agencies at your scale typically experience a 20–40% delivery inefficiency due to workflow fragmentation.

Infrastructure can absorb this load without expanding internal headcount.`;

export const InfrastructureConsole = () => {
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showResponsePanel, setShowResponsePanel] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const displayText = useTypewriter(showResponsePanel ? analysisResponseText : null, 30);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      agencySize: "",
    },
  });

  const handleAnalyze = () => {
    if (!formSubmitted) {
      setShowLeadModal(true);
    } else {
      setShowResponsePanel(true);
    }
  };

  const onFormSubmit = (values: z.infer<typeof formSchema>) => {
    console.log("--- LEAD CAPTURE (SIMULATED) ---");
    console.log({
      ...values,
      user_query: inputValue,
      timestamp: new Date().toISOString(),
      utm_parameters: new URLSearchParams(window.location.search).toString(),
    });
    console.log("---------------------------------");
    
    setFormSubmitted(true);
    setShowLeadModal(false);
    setShowResponsePanel(true);
  };

  return (
    <div className="w-full max-w-[720px] mx-auto mt-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="relative"
      >
        <div className={`relative flex items-center w-full h-16 p-2 bg-console-bg border rounded-xl shadow-inner-light transition-all duration-300 ${isTyping ? 'border-accent-highlight/50' : 'border-border-divider'}`}>
          <div className="w-2 h-2 mx-4 rounded-full bg-accent-highlight animate-soft-pulse" />
          <Input
            type="text"
            placeholder="Describe your delivery bottleneck…"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => setIsTyping(true)}
            onBlur={() => setIsTyping(false)}
            className="w-full h-full text-base bg-transparent border-none placeholder:text-muted-text text-primary-text focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          <Button
            onClick={handleAnalyze}
            className="px-5 py-2 text-sm font-semibold text-white transition-colors duration-200 rounded-md h-11 bg-accent-highlight hover:bg-accent-core"
          >
            Analyze
          </Button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showResponsePanel && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="p-8 mt-6 border rounded-lg bg-structured-slate border-border-divider"
          >
            <p className="whitespace-pre-wrap text-primary-text">{displayText}</p>
            <Separator className="my-6 bg-border-divider" />
            <div className="space-y-4 text-center">
              <p className="font-semibold text-primary-text">Would you like a full infrastructure assessment?</p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button size="lg" className="font-semibold text-white bg-accent-highlight hover:bg-accent-core">Request Infrastructure Assessment</Button>
                <Button size="lg" variant="outline" className="font-semibold border-border-divider bg-transparent hover:bg-infra-black/50">Download Capacity Report</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Dialog open={showLeadModal} onOpenChange={setShowLeadModal}>
        <DialogContent className="bg-infra-black border-border-divider">
          <DialogHeader>
            <DialogTitle className="text-2xl text-primary-text">Get Your Full Infrastructure Analysis</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Jane Doe" {...field} className="bg-structured-slate border-border-divider" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="workEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Work Email</FormLabel>
                    <FormControl>
                      <Input placeholder="jane@agency.com" {...field} className="bg-structured-slate border-border-divider" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="agencySize"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Agency Size</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-structured-slate border-border-divider">
                          <SelectValue placeholder="Select your team size" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1-10">1-10</SelectItem>
                        <SelectItem value="11-50">11-50</SelectItem>
                        <SelectItem value="51-200">51-200</SelectItem>
                        <SelectItem value="200+">200+</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full font-semibold text-white bg-accent-highlight hover:bg-accent-core">Unlock Full Report</Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};