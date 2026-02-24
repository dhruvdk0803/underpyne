import { ScrollAnimation } from "../scroll-animation";

const steps = [
  {
    step: "01",
    title: "Audit",
    description: "We perform a deep analysis of your current operational workflows, systems, and delivery bottlenecks.",
  },
  {
    step: "02",
    title: "Design",
    description: "A bespoke infrastructure plan is designed to address key constraints and unlock capacity.",
  },
  {
    step: "03",
    title: "Deploy",
    description: "We deploy the new systems, integrating them seamlessly with your existing tools and processes.",
  },
  {
    step: "04",
    title: "Operate",
    description: "Ongoing management and optimization to ensure the infrastructure scales with your agency's growth.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="process" className="py-14 md:py-20 lg:py-24 bg-structured-slate">
      <div className="container px-4 mx-auto">
        <ScrollAnimation>
          <h2 className="mb-16 text-4xl font-bold text-center tracking-tighter md:text-5xl">
            How It Works
          </h2>
        </ScrollAnimation>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <ScrollAnimation key={item.step} delay={index * 0.1}>
              <div className="relative">
                <div className="absolute -top-8 -left-2 text-8xl font-bold text-border-divider/20 -z-0">{item.step}</div>
                <div className="relative z-10">
                  <h3 className="mb-4 text-2xl font-bold">{item.title}</h3>
                  <p className="text-muted-text">{item.description}</p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};