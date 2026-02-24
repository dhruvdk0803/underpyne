import { ScrollAnimation } from "../scroll-animation";

const Layer = ({ title, className }: { title: string; className?: string }) => (
  <div className={`w-full max-w-md p-4 text-center border rounded-md border-border-divider bg-structured-slate ${className}`}>
    <span className="font-semibold text-primary-text">{title}</span>
  </div>
);

const DataFlowLine = ({ delay }: { delay: string }) => (
  <div className="absolute top-0 bottom-0 w-px bg-border-divider">
    <div 
      className="absolute top-0 w-full h-12 bg-accent-highlight animate-line-pulse-slow"
      style={{ animationDelay: delay }}
    ></div>
  </div>
);

export const InfrastructureModel = () => {
  return (
    <section id="model" className="py-14 md:py-20 lg:py-24 bg-infra-black">
      <div className="container px-4 mx-auto text-center">
        <ScrollAnimation>
          <h2 className="mb-12 text-4xl font-bold tracking-tighter md:text-5xl">
            The Infrastructure Model
          </h2>
        </ScrollAnimation>
        <div className="relative flex flex-col items-center gap-2">
          <div className="absolute top-0 bottom-0 flex justify-center w-full gap-24">
            <DataFlowLine delay="0s" />
            <DataFlowLine delay="1s" />
            <DataFlowLine delay="2s" />
            <DataFlowLine delay="3s" />
          </div>
          <ScrollAnimation delay={0.1}>
            <Layer title="Client Growth" />
          </ScrollAnimation>
          <ScrollAnimation delay={0.2}>
            <div className="w-px h-8 bg-transparent"></div>
          </ScrollAnimation>
          <ScrollAnimation delay={0.3}>
            <div className="relative w-full max-w-xl p-6 text-center border-2 rounded-lg border-accent-core bg-structured-slate animate-pulse-glow">
              <div className="absolute inset-0 border-t border-white/10 rounded-lg"></div>
              <span className="font-bold text-accent-highlight">Underpyne Infrastructure Layer</span>
            </div>
          </ScrollAnimation>
          <ScrollAnimation delay={0.4}>
            <div className="w-px h-8 bg-transparent"></div>
          </ScrollAnimation>
          <ScrollAnimation delay={0.5}>
            <Layer title="Internal Agency Team" />
          </ScrollAnimation>
        </div>
        <ScrollAnimation delay={0.6}>
          <p className="max-w-2xl mx-auto mt-12 text-lg text-muted-text">
            Our model inserts a scalable infrastructure layer between your team and your clients, absorbing complexity and enabling growth without proportional increases in internal workload.
          </p>
        </ScrollAnimation>
      </div>
    </section>
  );
};