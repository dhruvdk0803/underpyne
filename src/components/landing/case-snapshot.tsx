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
        <ScrollAnimation>
          <h2 className="mb-12 text-[32px] font-semibold tracking-tight text-left text-primary-text">
            Capacity in Practice
          </h2>
        </ScrollAnimation>
        <div className="grid items-start gap-12 md:grid-cols-2">
          <ScrollAnimation delay={0.1}>
            <div className="space-y-6 text-[16px] text-secondary-text leading-relaxed">
              <h3 className="text-[20px] font-semibold text-primary-text">Global Digital Agency</h3>
              <p>A 50-person agency was hitting its growth ceiling due to coordination overhead. New client onboarding was slow and existing projects were suffering from delays.</p>
              <p>By implementing an automated resource management and client communication system, they were able to absorb a significant increase in client work without expanding their core team.</p>
            </div>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <div className="p-8 border rounded-[10px] bg-structured-slate border-border-divider shadow-none">
              <div className="grid grid-cols-1 gap-8 text-left sm:grid-cols-3">
                {metrics.map((metric) => (
                  <div key={metric.label} className="border-l border-border-divider pl-4">
                    <p className="text-[32px] font-semibold text-primary-text">
                      {metric.label.includes("Client") && "+"}
                      <AnimatedNumber value={metric.value} decimals={metric.decimals} suffix={metric.suffix} />
                    </p>
                    <p className="mt-2 text-sm text-muted-text">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};