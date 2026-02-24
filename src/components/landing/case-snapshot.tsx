import { ScrollAnimation } from "../scroll-animation";
import { AnimatedNumber } from "../animated-number";

const metrics = [
  { value: 83, suffix: "%", label: "Client Capacity" },
  { value: 0, label: "Additional Hires" },
  { value: 99.9, decimals: 1, suffix: "%", label: "Visibility" },
];

export const CaseSnapshot = () => {
  return (
    <section id="snapshot" className="relative py-24 bg-infra-black border-t border-[#232A35]">
      <div className="container relative px-4 mx-auto max-w-[1100px]">
        <ScrollAnimation>
          
          {/* Centered Header */}
          <div className="flex flex-col items-center text-center mb-16">
            <div className="text-[12px] uppercase text-[#7E8794] tracking-wider mb-4">
              CASE SNAPSHOT
            </div>
            <h2 className="text-[32px] md:text-[40px] font-semibold tracking-tight text-primary-text">
              Capacity in Practice
            </h2>
          </div>

          {/* Content Grid */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Left Text */}
            <div className="w-full lg:w-1/2 text-left space-y-6 text-[16px] text-secondary-text leading-[1.6]">
              <h3 className="text-[20px] font-semibold text-primary-text">Global Digital Agency</h3>
              <p>A 50-person agency was hitting its growth ceiling due to coordination overhead. New client onboarding was slow and existing projects were suffering from delays.</p>
              <p>By implementing an automated resource management and client communication system, they were able to absorb a significant increase in client work without expanding their core team.</p>
            </div>

            {/* Right Metrics Box */}
            <div className="w-full lg:w-1/2">
              <div className="w-full p-6 md:p-8 bg-[#151A22] border border-[#2A313C] rounded-[8px]">
                <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-[#2A313C]">
                  {metrics.map((metric) => (
                    <div 
                      key={metric.label} 
                      className="flex-1 py-6 sm:py-0 sm:px-6 first:pt-0 sm:first:pl-0 last:pb-0 sm:last:pr-0 flex flex-col justify-center items-center sm:items-start text-center sm:text-left"
                    >
                      <p className="text-[36px] md:text-[40px] font-semibold text-primary-text leading-none whitespace-nowrap">
                        {metric.label.includes("Client") && "+"}
                        <AnimatedNumber value={metric.value} decimals={metric.decimals} suffix={metric.suffix} />
                      </p>
                      <p className="mt-3 text-[11px] md:text-[12px] uppercase tracking-[0.1em] text-[#7E8794]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};