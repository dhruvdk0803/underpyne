import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "../scroll-animation";

export const FinalCta = () => {
  return (
    <section className="py-24 bg-infra-black border-t border-section-divider">
      <div className="container px-4 mx-auto text-left max-w-[1100px]">
        <ScrollAnimation>
          <div className="max-w-2xl">
            <h2 className="mb-8 text-[32px] font-semibold tracking-tight text-primary-text">
              Build Infrastructure That Scales With You.
            </h2>
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <Button className="h-[44px] px-6 font-medium text-white bg-accent-highlight hover:bg-accent-core transition-colors rounded-md shadow-none">
                Request Infrastructure Assessment
              </Button>
              <a href="#" className="text-sm font-medium text-primary-text hover:underline underline-offset-4 transition-all">
                Speak With an Advisor
              </a>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};