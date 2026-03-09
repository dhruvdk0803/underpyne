import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "../scroll-animation";
import Link from "next/link";

export const FinalCta = () => {
  return (
    <section className="relative pt-[140px] pb-[160px] bg-infra-black border-t border-section-divider overflow-hidden">
      
      {/* Background Grid */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          backgroundPosition: 'center center',
          maskImage: 'radial-gradient(ellipse 800px 400px at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 800px 400px at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* Radial Infrastructure Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(78,110,242,0.12) 0%, rgba(78,110,242,0.03) 40%, transparent 70%)',
          filter: 'blur(50px)'
        }}
      />

      <div className="container relative z-10 px-4 mx-auto text-center max-w-[1100px]">
        <ScrollAnimation>
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 
              className="mb-10 text-[42px] md:text-[64px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary-text"
              style={{ textShadow: '0 0 30px rgba(78,110,242,0.15)' }}
            >
              Build Infrastructure That Scales With You.
            </h2>
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              <Link href="/assessment">
                <Button className="h-[48px] px-[28px] text-[15px] font-medium text-white bg-accent-highlight hover:bg-accent-core transition-colors rounded-[6px] shadow-none border-none">
                  Request Infrastructure Assessment
                </Button>
              </Link>
              <Link href="/contact" className="text-[15px] font-medium text-secondary-text hover:text-primary-text hover:underline underline-offset-4 transition-all">
                Speak With an Advisor
              </Link>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};