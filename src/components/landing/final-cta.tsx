import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "../scroll-animation";

export const FinalCta = () => {
  return (
    <section className="py-[72px] md:py-[90px] lg:py-[120px] bg-infra-black border-t border-white/5">
      <div className="container px-4 mx-auto text-center max-w-[1200px]">
        <ScrollAnimation>
          <div className="relative">
            <h2 className="max-w-[820px] mx-auto mb-12 text-4xl font-semibold tracking-tight text-primary-text md:text-5xl">
              Build Infrastructure That Scales With You.
            </h2>
            <div className="relative inline-flex flex-col items-center justify-center gap-4 sm:flex-row">
              <div className="absolute w-96 h-32 bg-accent-core/10 rounded-full blur-3xl -z-10"></div>
              <Button size="lg" className="font-semibold text-white bg-cta-gradient hover:opacity-90 transition-opacity px-8 py-6">
                Request Infrastructure Assessment
              </Button>
              <Button size="lg" variant="link" className="text-muted-text hover:text-primary-text">
                Speak With an Advisor
              </Button>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};