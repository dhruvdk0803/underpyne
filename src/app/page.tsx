import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { InfrastructureOutcomes } from "@/components/landing/infrastructure-outcomes";
import { TargetAudience } from "@/components/landing/target-audience";
import { CapacityCeiling } from "@/components/landing/capacity-ceiling";
import { InfrastructureCapabilities } from "@/components/landing/infrastructure-capabilities";
import { InfrastructureModel } from "@/components/landing/infrastructure-model";
import { HowItWorks } from "@/components/landing/how-it-works";
import { InteractivePreview } from "@/components/landing/interactive-preview";
import { CaseSnapshot } from "@/components/landing/case-snapshot";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="bg-infra-black">
      <Header />
      <main>
        <Hero />
        <InfrastructureOutcomes />
        <CapacityCeiling />
        <TargetAudience />
        <InfrastructureCapabilities />
        <InfrastructureModel />
        <HowItWorks />
        <InteractivePreview />
        <CaseSnapshot />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}