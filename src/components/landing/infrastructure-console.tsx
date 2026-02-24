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
    setFormSubmitted(true);
    setShowLeadModal(false);
    setShowResponsePanel(true);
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
          <div className="w-2 h-2 mx-4 rounded-full bg-muted-text" />
          <Input
            type="text"
            placeholder="Describe your delivery bottleneck…"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full h-10 text-sm bg-transparent border-none placeholder:text-muted-text text-primary-text focus-visible:ring-0 focus-visible:ring-offset-0 rounded-none"
          />
          <Button
            onClick={handleAnalyze}
            className="px-4 h-10 text-sm font-medium text-white transition-colors duration-150 rounded-md bg-accent-highlight hover:bg-accent-core shadow-none"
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
            className="p-6 mt-4 border rounded-md bg-structured-slate border-border-divider text-left"
          >
            <p className="whitespace-pre-wrap text-sm text-primary-text leading-relaxed">{displayText}</p>
            <Separator className="my-6 bg-border-divider" />
            <div className="space-y-4">
              <p className="text-sm font-medium text-primary-text">Would you like a full infrastructure assessment?</p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button className="h-10 px-4 text-sm font-medium text-white bg-accent-highlight hover:bg-accent-core rounded-md shadow-none">
                  Request Assessment
                </Button>
                <Button variant="outline" className="h-10 px-4 text-sm font-medium border-border-divider bg-transparent hover:bg-layer-bg text-primary-text rounded-md shadow-none">
                  Download Report
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Dialog open={showLeadModal} onOpenChange={setShowLeadModal}>
        <DialogContent className="bg-infra-black border-border-divider rounded-lg shadow-vertical sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-primary-text">Infrastructure Analysis</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-4 mt-4">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-secondary-text">Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Jane Doe" {...field} className="h-10 bg-structured-slate border-border-divider rounded-md text-primary-text" />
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
                    <FormLabel className="text-secondary-text">Work Email</FormLabel>
                    <FormControl>
                      <Input placeholder="jane@agency.com" {...field} className="h-10 bg-structured-slate border-border-divider rounded-md text-primary-text" />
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
                    <FormLabel className="text-secondary-text">Agency Size</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-10 bg-structured-slate border-border-divider rounded-md text-primary-text">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-structured-slate border-border-divider text-primary-text">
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
              <Button type="submit" className="w-full h-10 mt-2 font-medium text-white bg-accent-highlight hover:bg-accent-core rounded-md shadow-none">
                Unlock Report
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};