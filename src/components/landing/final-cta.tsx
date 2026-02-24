import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "../scroll-animation";

export const FinalCta = () => {
  return (
    <section className="py-32 bg-infra-black border-t border-section-divider">
      <div className="container px-4 mx-auto text-left max-w-[1100px]">
        <ScrollAnimation>
          <div className="max-w-3xl">
            <h2 className="mb-10 text-[42px] md:text-[56px] font-semibold leading-[1.05] tracking-[-0.02em] text-primary-text">
              Build Infrastructure That Scales With You.
            </h2>
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <Button className="h-[48px] px-8 text-[15px] font-medium text-white bg-accent-highlight hover:bg-accent-core transition-colors rounded-md shadow-none border-none">
                Request Infrastructure Assessment
              </Button>
              <a href="#" className="text-[15px] font-medium text-secondary-text hover:text-primary-text transition-colors">
                Speak With an Advisor
              </a>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};