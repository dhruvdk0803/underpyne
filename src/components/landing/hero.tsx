import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Hero = () => {
  return (
    <section className="relative flex items-center justify-center min-h-screen bg-infra-black text-primary-text">
      <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#2C3647_1px,transparent_1px),linear-gradient(to_bottom,#2C3647_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.05]"></div>
      <div className="relative z-10 flex flex-col items-center max-w-5xl px-4 mx-auto text-center pt-20">
        <p className="mb-4 text-sm font-bold tracking-widest uppercase text-muted-text">
          Scale. Deliver. Repeat.
        </p>
        <h1 className="text-5xl font-bold md:text-7xl lg:text-8xl tracking-tighter text-primary-text">
          Infrastructure for Scale.
        </h1>
        <p className="max-w-2xl mt-6 text-lg md:text-xl text-muted-text">
          AI-powered backend systems that increase delivery capacity without increasing headcount.
        </p>
        <div className="flex flex-col gap-4 mt-10 sm:flex-row">
          <Button size="lg" className="font-semibold text-white bg-cta-gradient hover:opacity-90 transition-opacity px-8 py-6">
            Request Infrastructure Assessment
          </Button>
          <Button size="lg" variant="outline" className="font-semibold border-border-divider bg-transparent hover:bg-structured-slate/50 px-8 py-6">
            Explore the Model
          </Button>
        </div>
        <div className="w-full max-w-md mt-12">
          <Input
            type="text"
            placeholder="Ask how we increase delivery capacity"
            className="w-full text-center bg-structured-slate border-border-divider h-12 placeholder:text-muted-text focus:ring-accent-highlight focus:ring-1"
          />
        </div>
      </div>
    </section>
  );
};