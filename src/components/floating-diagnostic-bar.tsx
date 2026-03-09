"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Terminal, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";

type Message = {
  role: "user" | "ai";
  content: string;
};

export function FloatingDiagnosticBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatId, setChatId] = useState("");
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Generate unique chat ID on mount
  useEffect(() => {
    setChatId(Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15));
  }, []);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim()) {
      if (!isOpen) setIsOpen(true);
      return;
    }

    const currentMessage = inputValue;
    setInputValue("");
    setIsOpen(true);
    setMessages((prev) => [...prev, { role: "user", content: currentMessage }]);
    setIsLoading(true);

    try {
      const res = await fetch("https://n8n.scenoxstudios.com/webhook/Underpyne", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatId, message: currentMessage }),
      });

      let dataText = "";
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await res.json();
        dataText = data.response || data.message || data.text || data.output || JSON.stringify(data);
      } else {
        dataText = await res.text();
      }

      setMessages((prev) => [...prev, { role: "ai", content: dataText || "Analysis complete. No detailed output provided." }]);
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [...prev, { role: "ai", content: "System communication error. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const userMessageCount = messages.filter((m) => m.role === "user").length;
  const showCta = userMessageCount >= 2;

  return (
    <>
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed z-40 flex flex-col bg-[#0B1220] border-[#2C3647] shadow-2xl bottom-[104px] md:bottom-[116px] left-0 right-0 mx-auto w-[calc(100%-32px)] md:w-[720px] md:max-w-[90vw] h-[70vh] md:h-[420px] border rounded-[14px] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#2C3647] bg-[#0B1220] shrink-0">
              <div>
                <h3 className="text-[15px] font-semibold text-[#E6EAF0]">Underpyne Infrastructure Advisor</h3>
                <p className="text-[12px] text-[#7E8794] mt-0.5">Operational diagnostics for scaling agencies.</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-[#7E8794] hover:text-[#E6EAF0] hover:bg-[#151A22] rounded-md transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 scroll-smooth">
              {messages.length === 0 && !isLoading && (
                <div className="h-full flex flex-col items-center justify-center text-center text-[#7E8794] space-y-2">
                  <Terminal className="w-6 h-6 mb-2 opacity-50" />
                  <p className="text-[14px]">Describe your operational bottleneck.</p>
                  <p className="text-[13px] opacity-70">e.g., "We are struggling to onboard clients fast enough."</p>
                </div>
              )}

              {messages.map((msg, i) => (
                <div key={i} className={`flex w-full ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div 
                    className={`max-w-[85%] p-3.5 text-[14px] leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user" 
                        ? "bg-[#1E293B] text-[#E6EAF0] rounded-[10px] rounded-br-sm" 
                        : "bg-transparent text-[#AAB2BF] px-0"
                    }`}
                  >
                    {msg.role === "user" ? (
                      msg.content
                    ) : (
                      <ReactMarkdown
                        components={{
                          p: ({node, ...props}) => <p className="mb-[10px] last:mb-0 leading-[1.6]" {...props} />,
                          ul: ({node, ...props}) => <ul className="list-disc ml-[16px] mb-[10px] last:mb-0 space-y-1" {...props} />,
                          ol: ({node, ...props}) => <ol className="list-decimal ml-[16px] mb-[10px] last:mb-0 space-y-1" {...props} />,
                          li: ({node, ...props}) => <li className="leading-[1.6]" {...props} />,
                          strong: ({node, ...props}) => <strong className="font-semibold text-[#E6EAF0]" {...props} />,
                          em: ({node, ...props}) => <em className="italic" {...props} />,
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start w-full">
                  <div className="flex items-center gap-2 text-[#7E8794] text-[13px] py-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Analyzing infrastructure...
                  </div>
                </div>
              )}

              {/* Smart CTA */}
              {showCta && !isLoading && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 pt-6 border-t border-[#2C3647]"
                >
                  <div className="bg-[#151A22] border border-[#2C3647] rounded-[10px] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-[15px] font-medium text-[#E6EAF0]">Analyze Your Delivery Structure</h4>
                      <p className="text-[13px] text-[#AAB2BF] mt-1">Run a structured infrastructure assessment for your agency.</p>
                    </div>
                    <Link href="/assessment" onClick={() => setIsOpen(false)}>
                      <Button className="shrink-0 bg-[#E6EAF0] hover:bg-white text-[#0E1116] text-[13px] h-9 px-4 rounded-[6px] shadow-none border-none">
                        Start Infrastructure Assessment
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} className="h-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bar Wrapper */}
      <div className="fixed z-50 bottom-4 md:bottom-6 left-0 right-0 mx-auto w-[calc(100%-32px)] md:w-[720px] md:max-w-[90vw] flex flex-col pointer-events-none">
        
        {/* Micro Text Label */}
        <div className="text-[12px] text-[#7E91B2] tracking-[0.08em] uppercase mb-[6px] ml-2 font-medium pointer-events-auto">
          Ask the Infrastructure Advisor
        </div>

        {/* Input Bar */}
        <motion.div 
          initial={{ boxShadow: "0 10px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(78,110,242,0.15), 0 0 0px rgba(78,110,242,0)" }}
          animate={{ boxShadow: [
            "0 10px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(78,110,242,0.15), 0 0 0px rgba(78,110,242,0)",
            "0 10px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(78,110,242,0.15), 0 0 20px rgba(78,110,242,0.25)",
            "0 10px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(78,110,242,0.15), 0 0 20px rgba(78,110,242,0.15)"
          ]}}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          className="pointer-events-auto flex items-center transition-all duration-250 ease-out bg-[#16243A] border border-[#4E6EF2] h-[56px] rounded-xl px-2 md:px-3 hover:bg-[#1A2D4A] hover:border-[#6F8BFF] hover:-translate-y-[2px] focus-within:bg-[#1A2D4A] focus-within:border-[#6F8BFF] focus-within:-translate-y-[2px]"
        >
          <form onSubmit={handleSubmit} className="flex-1 flex items-center h-full w-full gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onClick={() => !isOpen && setIsOpen(true)}
              placeholder="Ask about scaling, hiring bottlenecks, delivery systems, or AI automation…"
              className="flex-1 h-full bg-transparent border-none outline-none text-[15px] text-[#E6EAF0] placeholder:text-[#C3D0EA] focus:ring-0 pl-[6px]"
            />
            <button 
              type="submit"
              className="flex items-center justify-center w-[38px] h-[38px] rounded-[9px] bg-[#4E6EF2] hover:bg-[#6F8BFF] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-200 shrink-0"
              aria-label="Send message"
            >
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </form>
        </motion.div>
      </div>
    </>
  );
}