"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTypewriter } from "@/hooks/use-typewriter";
import { Separator } from "../ui/separator";

export const InfrastructureConsole = () => {
  const [inputValue, setInputValue] = useState("");
  const [showResponsePanel, setShowResponsePanel] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [responseText, setResponseText] = useState("");
  const [chatId, setChatId] = useState("");

  // Generate a unique chat ID when the component mounts
  useEffect(() => {
    setChatId(Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15));
  }, []);

  // Only run the typewriter effect when we have a response and are not loading
  const displayText = useTypewriter(showResponsePanel && !isLoading ? responseText : null, 30);

  const handleAnalyze = async () => {
    if (inputValue.trim() === "" || isLoading) return;

    const currentMessage = inputValue;
    setInputValue(""); // Clear input immediately for better UX
    setIsLoading(true);
    setShowResponsePanel(true);
    setResponseText(""); // Clear previous text

    try {
      const res = await fetch("https://n8n.scenoxstudios.com/webhook/Underpyne", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chatId: chatId,
          message: currentMessage,
        }),
      });

      let dataText = "";
      const contentType = res.headers.get("content-type");
      
      if (contentType && contentType.includes("application/json")) {
        const data = await res.json();
        // Try to extract the response from common JSON fields, or stringify the whole object
        dataText = data.response || data.message || data.text || data.output || JSON.stringify(data);
      } else {
        dataText = await res.text();
      }

      setResponseText(dataText || "Analysis complete. No detailed output provided by the system.");
    } catch (error) {
      console.error("Error communicating with infrastructure system:", error);
      setResponseText("System communication error. Please try again later or contact support.");
    } finally {
      setIsLoading(false);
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
            placeholder="Describe your delivery bottleneck or ask a question…"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            disabled={isLoading}
            className="w-full h-12 text-[15px] bg-transparent border-none placeholder:text-muted-text text-primary-text focus-visible:ring-0 focus-visible:ring-offset-0 rounded-none disabled:opacity-50"
          />
          <Button
            onClick={handleAnalyze}
            disabled={isLoading || inputValue.trim() === ""}
            className="px-6 h-10 text-[14px] font-medium text-white transition-colors duration-150 rounded-[4px] bg-accent-highlight hover:bg-accent-core shadow-none border-none disabled:opacity-70"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Analyze"}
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
              <div className={`w-2 h-2 rounded-full bg-accent-highlight ${isLoading ? 'animate-pulse' : ''}`} />
              <span className="text-xs font-mono text-muted-text uppercase tracking-wider">
                {isLoading ? "Processing Request..." : "System Output"}
              </span>
            </div>
            
            <div className="min-h-[60px]">
              {isLoading ? (
                <div className="flex items-center gap-3 text-muted-text text-[15px]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Transmitting data to infrastructure layer...</span>
                </div>
              ) : (
                <p className="whitespace-pre-wrap text-[15px] text-primary-text leading-relaxed">
                  {displayText}
                </p>
              )}
            </div>

            {!isLoading && (
              <>
                <Separator className="my-8 bg-border-divider" />
                <div className="space-y-5">
                  <p className="text-[15px] font-medium text-primary-text">Would you like a full infrastructure assessment?</p>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <Link href="/assessment">
                      <Button className="h-10 px-5 text-[14px] font-medium text-white bg-accent-highlight hover:bg-accent-core rounded-[4px] shadow-none border-none">
                        Request Assessment
                      </Button>
                    </Link>
                    <Link href="/architecture">
                      <Button variant="outline" className="h-10 px-5 text-[14px] font-medium border-border-divider bg-transparent hover:bg-layer-bg text-primary-text rounded-[4px] shadow-none">
                        Explore the Model
                      </Button>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};