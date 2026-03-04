import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "../scroll-animation";
import Link from "next/link";

export const FinalCta = () => {
  return (
    <section className="pt-20 pb-32 bg-infra-black border-t-2 border-[#1F2530]">
      <div className="container px-4 mx-auto text-center max-w-[1100px]">
        <ScrollAnimation>
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="mb-10 text-[42px] md:text-[64px] font-semibold leading-[1.1] tracking-[-0.02em] text-primary-text">
              Build Infrastructure That Scales With You.
            </h2>
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              <Link href="/assessment">
                <Button className="h-[44px] px-[22px] text-[15px] font-medium text-white bg-[#2F4AA8] hover:bg-[#263E8F] transition-colors rounded-[6px] shadow-none border-none">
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