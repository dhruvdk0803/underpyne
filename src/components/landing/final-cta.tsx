import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "../scroll-animation";

export const FinalCta = () => {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-infra-black">
      <div className="container px-4 mx-auto text-center">
        <ScrollAnimation>
          <div className="relative">
            <h2 className="max-w-2xl mx-auto mb-8 text-4xl font-bold tracking-tighter md:text-5xl">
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