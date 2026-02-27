import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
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

        <h1 className="text-4xl md:text-5xl font-semibold mb-4 tracking-tight">Privacy Policy</h1>
        <p className="text-[#4B5563] mb-12">Last updated: December 24, 2025</p>
        
        <hr className="border-[#E5E7EB] mb-12" />

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-semibold mb-6">1. Introduction</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>Underpyne (“we,” “our,” or “us”) operates as a backend infrastructure partner for agencies.</p>
              <p>This Privacy Policy explains how we collect, use, and protect information when you use our website or engage with our services.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">2. Information We Collect</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>We may collect:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Contact information (name, email, company)</li>
                <li>Agency operational details submitted through assessment forms</li>
                <li>Usage data (IP address, browser type, device data)</li>
                <li>Communication records</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">3. How We Use Information</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>Information is used to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Respond to inquiries</li>
                <li>Conduct infrastructure assessments</li>
                <li>Improve website performance</li>
                <li>Deliver services</li>
                <li>Communicate relevant updates</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">4. Data Protection</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>We implement reasonable security measures to protect submitted information.</p>
              <p>Access is limited to authorized personnel only.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">5. Data Sharing</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>We do not sell personal information.</p>
              <p>Data may be shared with trusted service providers strictly for operational purposes.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">6. Cookies</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>We use cookies for:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Website analytics</li>
                <li>Performance monitoring</li>
                <li>Functional improvements</li>
              </ul>
              <p>Users may disable cookies in browser settings.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">7. Data Retention</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>Information is retained only as long as necessary for operational or legal purposes.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">8. Contact</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>For privacy inquiries:</p>
              <p>legal@underpyne.com</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}