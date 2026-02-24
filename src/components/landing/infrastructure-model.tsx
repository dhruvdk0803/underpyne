import { ScrollAnimation } from "../scroll-animation";

const Layer = ({ title, className, widthClass }: { title: string; className?: string; widthClass: string }) => (
  <div className={`w-full p-4 text-center border rounded-md border-border-divider bg-structured-slate ${widthClass} ${className}`}>
    <span className="font-semibold text-primary-text">{title}</span>
  </div>
);

export const InfrastructureModel = () => {
  return (
    <section id="model" className="py-[72px] md:py-[90px] lg:py-[120px] bg-infra-black border-t border-white/5">
      <div className="container px-4 mx-auto text-center max-w-[1200px]">
        <ScrollAnimation>
          <h2 className="mb-12 text-4xl font-semibold tracking-tight text-center text-primary-text md:text-5xl max-w-[820px] mx-auto">
            The Infrastructure Model
          </h2>
        </ScrollAnimation>
        <div className="relative flex flex-col items-center">
          <div className="absolute top-0 bottom-0 flex justify-center w-full">
             <div className="w-px h-full bg-border-divider"></div>
          </div>
          <ScrollAnimation delay={0.1}>
            <Layer title="Client Growth" widthClass="max-w-[220px]" />
          </ScrollAnimation>
          <div className="h-[60px]"></div>
          <ScrollAnimation delay={0.2}>
            <div className="relative w-full max-w-[480px] p-6 text-center border rounded-lg border-accent-core bg-structured-slate shadow-[0_0_30px_rgba(91,95,246,0.08)]">
              <div className="absolute inset-0 border-t border-white/10 rounded-lg"></div>
              <span className="font-bold text-accent-highlight">Underpyne Infrastructure Layer</span>
            </div>
          </ScrollAnimation>
          <div className="h-[60px]"></div>
          <ScrollAnimation delay={0.3}>
            <Layer title="Internal Agency Team" widthClass="max-w-[240px]" />
          </ScrollAnimation>
        </div>
        <ScrollAnimation delay={0.4}>
          <p className="max-w-2xl mx-auto mt-12 text-lg text-muted-text">
            Our model inserts a scalable infrastructure layer between your team and your clients, absorbing complexity and enabling growth without proportional increases in internal workload.
          </p>
        </ScrollAnimation>
      </div>
    </section>
  );
};