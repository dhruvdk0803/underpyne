"use client";

import { useRef, useState, useEffect } from "react";
import { ScrollAnimation } from "../scroll-animation";

const environments = [
  {
    title: "Marketing Agencies",
    description: "Coordinate campaigns, reporting pipelines, and asset delivery across multiple client accounts.",
    capabilities: [
      "campaign deployment workflows",
      "cross-channel reporting automation",
      "asset coordination systems"
    ]
  },
  {
    title: "Web Development Agencies",
    description: "Support project delivery, backend systems, and client platform deployments at scale.",
    capabilities: [
      "development workflow systems",
      "deployment automation",
      "client project pipelines"
    ]
  },
  {
    title: "SEO, GEO & Search Agencies",
    description: "Manage technical audits, content pipelines, and search performance monitoring across large client portfolios.",
    capabilities: [
      "technical audit automation",
      "content production pipelines",
      "search performance tracking"
    ]
  },
  {
    title: "AI & Automation Consultancies",
    description: "Deploy AI workflows and business process automation systems for companies seeking operational efficiency.",
    capabilities: [
      "AI workflow orchestration",
      "automation frameworks",
      "system integrations and APIs"
    ]
  },
  {
    title: "Digital Product & SaaS Teams",
    description: "Support backend tooling, data pipelines, and internal operational systems for growing products.",
    capabilities: [
      "internal tooling systems",
      "analytics and reporting layers",
      "automation frameworks"
    ]
  },
  {
    title: "Service-Based Businesses",
    description: "Enable scalable delivery systems and operational visibility for consulting and B2B service firms.",
    capabilities: [
      "client workflow automation",
      "delivery pipeline tracking",
      "operational reporting systems"
    ]
  }
];

export const TargetAudience = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Mouse wheel to horizontal scroll logic
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      // If the user is scrolling horizontally (e.g., with a trackpad), let the browser handle it natively
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      const isScrollingLeft = e.deltaY < 0;
      const isScrollingRight = e.deltaY > 0;

      const canScrollLeft = container.scrollLeft > 0;
      const canScrollRight = container.scrollLeft < maxScrollLeft - 1; // -1 for fractional pixel rounding

      // If we can scroll in the direction of the wheel, prevent page scroll and scroll the container
      if ((isScrollingLeft && canScrollLeft) || (isScrollingRight && canScrollRight)) {
        e.preventDefault();
        container.scrollLeft += e.deltaY;
      }
    };

    // Add non-passive event listener to allow preventDefault()
    container.addEventListener("wheel", handleWheel, { passive: false });
    
    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, []);

  // Drag to scroll logic (kept as a fallback/alternative)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Scroll speed multiplier
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="py-[100px] md:py-[140px] bg-infra-black border-t border-section-divider overflow-hidden">
      <div className="container px-6 mx-auto max-w-[1200px]">
        <ScrollAnimation>
          <div className="flex flex-col items-center text-center mb-[48px] md:mb-[64px] max-w-[800px] mx-auto">
            <h2 className="text-[32px] md:text-[40px] font-semibold tracking-tight text-primary-text mb-5">
              Built for Teams Operating at Scale
            </h2>
            <p className="text-[16px] md:text-[18px] text-secondary-text leading-relaxed">
              Systems designed for organizations managing complex delivery pipelines, automation workflows, and increasing operational demand.
            </p>
          </div>
        </ScrollAnimation>
      </div>

      {/* Scrollable Card Rail Container */}
      <div className="relative w-full max-w-[1600px] mx-auto">
        
        {/* Left Fade Edge */}
        <div className="absolute left-0 top-0 bottom-0 w-[40px] md:w-[100px] bg-gradient-to-r from-infra-black to-transparent z-20 pointer-events-none" />
        
        {/* Right Fade Edge */}
        <div className="absolute right-0 top-0 bottom-0 w-[40px] md:w-[100px] bg-gradient-to-l from-infra-black to-transparent z-20 pointer-events-none" />

        <ScrollAnimation yOffset={12}>
          <div 
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            className={`flex overflow-x-auto gap-6 px-6 md:px-[100px] pb-12 pt-4 snap-x snap-mandatory md:snap-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${
              isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
            }`}
          >
            {environments.map((env, index) => (
              <div 
                key={index} 
                className="snap-center shrink-0 w-[320px] md:w-[400px] group relative bg-[#0A0C10] border border-[#1F2937] p-8 rounded-[8px] transition-all duration-300 ease-out hover:border-[#3A4659] hover:bg-[#0D1017] flex flex-col h-auto min-h-[380px]"
              >
                <div className="flex items-center gap-2.5 text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-6">
                  {/* System Status Indicator (Dormant until hover) */}
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-2.5 h-2.5 bg-[#4E6EF2] rounded-full blur-[3px] opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                    <div className="relative w-1.5 h-1.5 bg-[#4B5563] group-hover:bg-[#4E6EF2] rounded-full transition-colors duration-300" />
                  </div>
                  Operational Environment
                </div>
                
                <h3 className="text-[17px] font-medium text-[#E6EAF0] group-hover:text-white transition-colors duration-300 mb-3">
                  {env.title}
                </h3>
                
                <p className="text-[14px] text-[#AAB2BF] leading-relaxed mb-8 flex-grow">
                  {env.description}
                </p>

                <div className="pt-6 border-t border-[#1F2937]">
                  <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                    Capabilities
                  </div>
                  <ul className="space-y-2.5">
                    {env.capabilities.map((cap, i) => (
                      <li key={i} className="flex items-start text-[13px] text-[#AAB2BF]">
                        <span className="mr-3 text-[#4B5563] mt-[2px]">—</span>
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};