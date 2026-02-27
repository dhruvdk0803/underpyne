import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CookiePolicyPage() {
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

        <h1 className="text-4xl md:text-5xl font-semibold mb-4 tracking-tight">Cookie Policy</h1>
        <p className="text-[#4B5563] mb-12">Last updated: December 24, 2025</p>
        
        <hr className="border-[#E5E7EB] mb-12" />

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-semibold mb-6">1. What Are Cookies?</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>Cookies are small text files stored on your device to improve website functionality and analytics.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">2. Why We Use Cookies</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>We use cookies for:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Analytics (e.g., Google Analytics)</li>
                <li>Performance monitoring</li>
                <li>Functional website improvements</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">3. Managing Cookies</h2>
            <div className="space-y-4 text-[#4B5563] leading-[1.8]">
              <p>Users may disable cookies in their browser settings.</p>
              <p>Disabling cookies may impact certain website functionality.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}