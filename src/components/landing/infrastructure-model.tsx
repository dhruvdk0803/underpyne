const Layer = ({ title, className }: { title: string; className?: string }) => (
  <div className={`w-full max-w-md p-4 text-center border rounded-md border-border-divider bg-structured-slate ${className}`}>
    <span className="font-semibold text-primary-text">{title}</span>
  </div>
);

export const InfrastructureModel = () => {
  return (
    <section id="model" className="py-14 md:py-20 lg:py-24 bg-infra-black">
      <div className="container px-4 mx-auto text-center">
        <h2 className="mb-12 text-4xl font-bold tracking-tighter md:text-5xl">
          The Infrastructure Model
        </h2>
        <div className="flex flex-col items-center gap-2">
          <Layer title="Client Growth" />
          <div className="w-px h-8 bg-border-divider"></div>
          <div className="w-full max-w-lg p-6 text-center border-2 rounded-lg border-accent-core bg-structured-slate">
            <span className="font-bold text-accent-highlight">Underpyne Infrastructure Layer</span>
          </div>
          <div className="w-px h-8 bg-border-divider"></div>
          <Layer title="Internal Agency Team" />
        </div>
        <p className="max-w-2xl mx-auto mt-12 text-lg text-muted-text">
          Our model inserts a scalable infrastructure layer between your team and your clients, absorbing complexity and enabling growth without proportional increases in internal workload.
        </p>
      </div>
    </section>
  );
};