import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "../scroll-animation";

export const FinalCta = () => {
  return (
    <section className="pt-20 pb-32 bg-infra-black border-t-2 border-[#1F2530]">
      <div className="container px-4 mx-auto text-left max-w-[1100px]">
        <ScrollAnimation>
          <div className="max-w-3xl">
            <h2 className="mb-10 text-[42px] md:text-[64px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary-text">
              Build Infrastructure That Scales With You.
            </h2>
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <Button className="h-[44px] px-[22px] text-[15px] font-medium text-white bg-[#2F4AA8] hover:bg-[#263E8F] transition-colors rounded-[6px] shadow-none border-none">
                Request Infrastructure Assessment
              </Button>
              <a href="#" className="text-[15px] font-medium text-secondary-text hover:text-primary-text hover:underline underline-offset-4 transition-all">
                Speak With an Advisor
              </a>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};