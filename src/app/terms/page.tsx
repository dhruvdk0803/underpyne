import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsOfServicePage() {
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

        <h1 className="text-4xl md:text-5xl font-semibold mb-4 tracking-tight">Terms of Service</h1>
        <p className="text-[#4B5563] mb-12">Last updated: December 24, 2025</p>
        
        <hr className="border-[#E5E7EB] mb-12" />

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-semibold mb-6">1. Agreement</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>By accessing this website, you agree to these terms.</p>
              <p>If you do not agree, you should not use this website.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">2. Services</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>Underpyne provides backend infrastructure services under structured engagement agreements.</p>
              <p>Specific terms, deliverables, and responsibilities are defined in formal contracts.</p>
              <p>Website content does not constitute a service agreement.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">3. Intellectual Property</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>All website content, branding, design elements, and materials are the property of Underpyne.</p>
              <p>Unauthorized reproduction, distribution, or modification is prohibited.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">4. Limitation of Liability</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>Underpyne is not liable for indirect, incidental, or consequential damages arising from website use.</p>
              <p>Detailed liability terms are defined within formal service agreements.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">5. External Links</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>We are not responsible for the content or policies of third-party websites linked from this site.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">6. Modifications</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>We reserve the right to update these terms at any time.</p>
              <p>Continued use of the website constitutes acceptance of updated terms.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">7. Governing Law</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>These terms are governed by the laws of the State of New York, USA.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}