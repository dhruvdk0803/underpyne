import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "../scroll-animation";

export const FinalCta = () => {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-infra-black">
      <div className="container relative px-4 mx-auto text-center">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-64 h-64 bg-accent-core/10 rounded-full blur-3xl"></div>
        </div>
        <ScrollAnimation>
          <div className="relative">
            <h2 className="max-w-2xl mx-auto mb-6 text-4xl font-bold tracking-tighter md:text-5xl">
              Build Infrastructure That Scales With You.
            </h2>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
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