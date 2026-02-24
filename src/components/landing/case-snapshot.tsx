import { ScrollAnimation } from "../scroll-animation";
import { AnimatedNumber } from "../animated-number";

const metrics = [
  { value: 83, suffix: "%", label: "Client Capacity" },
  { value: 0, label: "Additional Hires" },
  { value: 99.9, decimals: 1, suffix: "%", label: "Visibility" },
];

export const CaseSnapshot = () => {
  return (
    <section id="snapshot" className="relative py-24 bg-infra-black border-t border-section-divider">
      <div className="container relative px-4 mx-auto max-w-[1100px]">
        <div className="flex flex-col md:flex-row items-stretch">
          
          {/* Left Side: 55% */}
          <div className="w-full md:w-[55%] pr-8 md:pr-16">
            <ScrollAnimation>
              <div className="text-[12px] uppercase text-[#7E8794] tracking-wider mb-4">
                Case Snapshot
              </div>
              <h2 className="mb-8 text-[32px] font-semibold tracking-tight text-left text-primary-text">
                Capacity in Practice
              </h2>
              <div className="space-y-6 text-[16px] text-secondary-text leading-[1.4] max-w-[520px]">
                <h3 className="text-[20px] font-semibold text-primary-text">Global Digital Agency</h3>
                <p>A 50-person agency was hitting its growth ceiling due to coordination overhead. New client onboarding was slow and existing projects were suffering from delays.</p>
                <p>By implementing an automated resource management and client communication system, they were able to absorb a significant increase in client work without expanding their core team.</p>
              </div>
            </ScrollAnimation>
          </div>

          {/* Right Side: 45% */}
          <div className="w-full md:w-[45%] pl-0 md:pl-16 md:border-l border-[#232A35] mt-12 md:mt-0 flex items-center">
            <ScrollAnimation delay={0.2} className="w-full">
              <div className="w-full p-8 bg-[#151A22] border border-[#2A313C] rounded-[8px]">
                <div className="flex flex-col gap-8 divide-y divide-[#2A313C] sm:divide-y-0 sm:flex-row sm:divide-x">
                  {metrics.map((metric) => (
                    <div key={metric.label} className="flex-1 pt-8 first:pt-0 sm:pt-0 sm:pl-8 sm:first:pl-0">
                      <p className="text-[40px] font-semibold text-primary-text">
                        {metric.label.includes("Client") && "+"}
                        <AnimatedNumber value={metric.value} decimals={metric.decimals} suffix={metric.suffix} />
                      </p>
                      <p className="mt-2 text-[12px] uppercase tracking-[0.1em] text-[#7E8794]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </div>

        </div>
      </div>
    </section>
  );
};