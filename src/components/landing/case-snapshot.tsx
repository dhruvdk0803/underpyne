import { ScrollAnimation } from "../scroll-animation";
import { AnimatedNumber } from "../animated-number";

const metrics = [
  { value: 83, suffix: "%", label: "Client Capacity" },
  { value: 0, label: "Additional Internal Hires" },
  { value: 99.9, decimals: 1, suffix: "%", label: "Operational Visibility" },
];

export const CaseSnapshot = () => {
  return (
    <section id="snapshot" className="py-14 md:py-20 lg:py-24" style={{ backgroundColor: '#1A103D' }}>
      <div className="container px-4 mx-auto">
        <ScrollAnimation>
          <h2 className="mb-12 text-4xl font-bold text-center tracking-tighter md:text-5xl">
            Capacity in Practice
          </h2>
        </ScrollAnimation>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <ScrollAnimation delay={0.1}>
            <div className="space-y-4 text-lg text-muted-text">
              <h3 className="text-2xl font-bold text-primary-text">Global Digital Agency</h3>
              <p>A 50-person agency was hitting its growth ceiling due to coordination overhead. New client onboarding was slow and existing projects were suffering from delays.</p>
              <p>By implementing an automated resource management and client communication system, they were able to absorb a significant increase in client work without expanding their core team.</p>
            </div>
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <div className="relative p-10 border rounded-lg bg-infra-black/50 border-white/10 backdrop-blur-sm shadow-2xl">
              <div className="absolute inset-0 rounded-lg shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"></div>
              <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
                {metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-5xl font-bold text-accent-highlight">
                      {metric.label.includes("Client") && "+"}
                      <AnimatedNumber value={metric.value} decimals={metric.decimals} suffix={metric.suffix} />
                    </p>
                    <p className="mt-2 text-muted-text">{metric.label}</p>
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