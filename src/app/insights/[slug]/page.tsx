"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { articles, type Article } from "@/lib/mock-data/insights";
import { useReadingTracker } from "@/hooks/use-reading-tracker";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  
  // Track reading behavior
  useReadingTracker(slug);

  const article = articles.find((a: Article) => a.slug === slug);

  const { scrollYProgress } = useScroll();
  const [showCta, setShowCta] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.7 && !showCta) {
      setShowCta(true);
    }
  });

  if (!article) {
    return (
      <div className="min-h-screen bg-infra-black flex items-center justify-center text-[#E6EAF0]">
        Article not found.
      </div>
    );
  }

  // JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.seoTitle,
    "description": article.seoDescription,
    "author": {
      "@type": "Person",
      "name": article.author.name
    },
    "datePublished": article.publishedDate,
  };

  return (
    <div className="bg-infra-black min-h-screen selection:bg-[#2C3647] selection:text-white">
      <Header />
      
      {/* Inject JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="pt-[160px] pb-[120px]">
        <article className="container mx-auto max-w-[760px] px-6">
          
          {/* Back Link */}
          <Link 
            href="/insights" 
            className="inline-flex items-center text-[13px] font-mono text-[#7E8794] hover:text-[#E6EAF0] transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Insights
          </Link>

          {/* HEADER */}
          <header className="mb-16">
            <div className="text-[12px] text-[#7E8794] font-mono uppercase tracking-wider mb-6">
              {article.category.name}
            </div>
            <h1 className="text-[36px] md:text-[48px] font-semibold text-[#E6EAF0] leading-[1.15] tracking-tight mb-8">
              {article.title}
            </h1>
            
            <div className="flex items-center gap-4 text-[14px] text-[#AAB2BF] font-mono">
              <span className="text-[#E6EAF0]">{article.author.name}</span>
              <span className="text-[#4B5563]">•</span>
              <span>{article.readTime} min read</span>
              <span className="text-[#4B5563]">•</span>
              <span>{new Date(article.publishedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
          </header>

          <div className="w-full h-px bg-[#1F2937] mb-16" />

          {/* BODY CONTENT */}
          <div 
            className="text-[18px] text-[#AAB2BF] leading-[1.75] 
              [&>p]:mb-6 
              [&>h2]:mt-[64px] [&>h2]:mb-6 [&>h2]:text-[28px] [&>h2]:font-semibold [&>h2]:text-[#E6EAF0] [&>h2]:tracking-tight
              [&>h3]:mt-[40px] [&>h3]:mb-4 [&>h3]:text-[22px] [&>h3]:font-medium [&>h3]:text-[#E6EAF0]
              [&>blockquote]:border-l-2 [&>blockquote]:border-[#3A5CCC] [&>blockquote]:pl-6 [&>blockquote]:py-1 [&>blockquote]:my-8 [&>blockquote]:text-[20px] [&>blockquote]:text-[#E6EAF0] [&>blockquote]:font-medium [&>blockquote]:leading-snug
              [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:mb-2
              [&>a]:text-[#3A5CCC] [&>a]:transition-colors hover:[&>a]:text-[#4B70F5] hover:[&>a]:underline [&>a]:underline-offset-4"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* POST-READ CTA */}
          <div className="mt-[100px] min-h-[200px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={showCta ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="border-t border-[#2C3647] pt-12"
            >
              <h3 className="text-[24px] font-semibold text-[#E6EAF0] mb-3">
                Analyze Your Delivery System
              </h3>
              <p className="text-[16px] text-[#AAB2BF] mb-8">
                Identify operational leverage inside your agency structure.
              </p>
              <Link href="/assessment">
                <Button className="bg-[#E6EAF0] hover:bg-[#D0D6E0] text-[#0E1116] px-8 h-12 rounded-[4px] font-medium shadow-none border-none transition-colors duration-200">
                  Start Infrastructure Assessment
                </Button>
              </Link>
            </motion.div>
          </div>

        </article>
      </main>

      <Footer />
    </div>
  );
}