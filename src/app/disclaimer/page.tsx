import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111827] selection:bg-gray-200">
      <div className="max-w-[900px] mx-auto px-6 pt-[120px] pb-[120px]">
        <Link 
          href="/" 
          className="inline-flex items-center text-sm text-[#4B5563] hover:text-[#111827] mb-12 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <h1 className="text-4xl md:text-5xl font-semibold mb-4 tracking-tight">Website Disclaimer</h1>
        <p className="text-[#4B5563] mb-12">Last updated: December 24, 2025</p>
        
        <hr className="border-[#E5E7EB] mb-12" />

        <div className="space-y-12">
          <section>
            <div className="space-y-6 text-[#4B5563] leading-[1.8]">
              <p>Information provided on this website is for general informational purposes only.</p>
              <p>Nothing on this site constitutes legal, financial, or operational guarantees.</p>
              <p>Infrastructure outcomes vary based on agency operational structure and engagement scope.</p>
              <p>Formal agreements govern all service engagements.</p>
              <p>This website does not create a contractual relationship unless explicitly stated in a signed agreement.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}