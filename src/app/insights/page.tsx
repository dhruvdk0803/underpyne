"use client";

import { Suspense, useState } from "react";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { ScrollAnimation } from "@/components/scroll-animation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { articles, categories, type Article, type Category } from "@/lib/mock-data/insights";
import { useReadingTracker } from "@/hooks/use-reading-tracker";
import { X } from "lucide-react";

function InsightsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentCategory = searchParams.get("category") || "all";
  const { shouldShowBanner, dismissBanner } = useReadingTracker();

  const [isPending, setIsPending] = useState(false);

  // Filter logic
  const filteredArticles = currentCategory === "all" 
    ? articles 
    : articles.filter((a: Article) => a.category.slug === currentCategory);

  const featuredArticle = currentCategory === "all" 
    ? articles.find((a: Article) => a.isFeatured) 
    : null;

  const gridArticles = featuredArticle 
    ? filteredArticles.filter((a: Article) => a.slug !== featuredArticle.slug)
    : filteredArticles;

  const handleCategoryChange = (slug: string) => {
    setIsPending(true);
    const url = slug === "all" ? "/insights" : `/insights?category=${slug}`;
    router.push(url, { scroll: false });
    setTimeout(() => setIsPending(false), 200); // Simulate slight transition
  };

  return (
    <main className="min-h-screen bg-infra-black selection:bg-[#2C3647] selection:text-white pb-[120px]">
      {/* HERO SECTION */}
      <section className="pt-[140px] pb-[80px] flex flex-col items-center text-center px-6">
        <div className="max-w-[900px] w-full">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-[40px] md:text-[52px] font-semibold text-[#E6EAF0] tracking-tight mb-6"
          >
            Operational Insights
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-[18px] md:text-[20px] text-[#AAB2BF] leading-relaxed max-w-[700px] mx-auto"
          >
            Strategic perspectives on automation, infrastructure, and scalable delivery systems.
          </motion.p>
        </div>
      </section>

      {/* BEHAVIORAL BANNER */}
      <AnimatePresence>
        {shouldShowBanner && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full border-y border-[#2C3647] bg-[#151A22] overflow-hidden"
          >
            <div className="container mx-auto max-w-[1100px] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="text-[15px] font-medium text-[#E6EAF0]">Analyze Your Delivery System</span>
                <span className="text-[13px] text-[#AAB2BF]">Identify operational leverage inside your agency structure.</span>
              </div>
              <div className="flex items-center gap-4">
                <Link href="/assessment" className="text-[13px] font-medium text-[#3A5CCC] hover:text-[#E6EAF0] transition-colors">
                  Start Infrastructure Assessment →
                </Link>
                <button onClick={dismissBanner} className="text-[#7E8794] hover:text-[#E6EAF0] transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CATEGORY FILTER BAR */}
      <div className="sticky top-[80px] z-40 bg-infra-black/80 backdrop-blur-md border-b border-[#1F2937]">
        <div className="container mx-auto max-w-[1100px] px-6">
          <div className="flex items-center gap-8 overflow-x-auto no-scrollbar py-4 md:justify-center">
            <button
              onClick={() => handleCategoryChange("all")}
              className={`whitespace-nowrap text-[14px] font-medium transition-colors relative pb-1 ${
                currentCategory === "all" ? "text-[#E6EAF0]" : "text-[#7E8794] hover:text-[#3A5CCC]"
              }`}
            >
              All
              {currentCategory === "all" && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#3A5CCC]" />
              )}
            </button>
            {categories.map((cat: Category) => (
              <button
                key={cat.slug}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`whitespace-nowrap text-[14px] font-medium transition-colors relative pb-1 ${
                  currentCategory === cat.slug ? "text-[#E6EAF0]" : "text-[#7E8794] hover:text-[#3A5CCC]"
                }`}
              >
                {cat.name}
                {currentCategory === cat.slug && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#3A5CCC]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-[1100px] px-6 pt-[80px]">
        <div className={`transition-opacity duration-200 ${isPending ? "opacity-50" : "opacity-100"}`}>
          
          {/* FEATURED ARTICLE */}
          {featuredArticle && (
            <ScrollAnimation>
              <Link href={`/insights/${featuredArticle.slug}`} className="block mb-[100px] group">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-10 md:gap-16 items-center">
                  <div className="order-2 md:order-1">
                    <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-4">
                      {featuredArticle.category.name}
                    </div>
                    <h2 className="text-[28px] md:text-[36px] font-semibold text-[#E6EAF0] mb-4 leading-[1.2] relative inline-block group-hover:text-[#3A5CCC] transition-colors duration-300">
                      {featuredArticle.title}
                      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#3A5CCC] transition-all duration-500 group-hover:w-full" />
                    </h2>
                    <p className="text-[16px] text-[#AAB2BF] leading-relaxed mb-8">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-[13px] text-[#7E8794] font-mono">
                      <span>{featuredArticle.readTime} min read</span>
                      <span>•</span>
                      <span>{new Date(featuredArticle.publishedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>
                  <div className="order-1 md:order-2 relative aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-[#151A22] border border-[#2C3647] rounded-[4px]">
                    {featuredArticle.featuredImage && (
                      <img 
                        src={featuredArticle.featuredImage} 
                        alt={featuredArticle.title}
                        className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-out"
                      />
                    )}
                  </div>
                </div>
              </Link>
            </ScrollAnimation>
          )}

          {/* ARTICLE GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {gridArticles.map((article: Article, i: number) => (
              <ScrollAnimation key={article.slug} delay={i * 0.1}>
                <Link href={`/insights/${article.slug}`} className="block group h-full flex flex-col">
                  <div className="text-[11px] text-[#7E8794] font-mono uppercase tracking-wider mb-3">
                    {article.category.name}
                  </div>
                  <h3 className="text-[20px] font-medium text-[#E6EAF0] mb-3 leading-snug group-hover:text-[#3A5CCC] transition-colors duration-300 relative inline-block self-start">
                    {article.title}
                    <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-[#3A5CCC] transition-all duration-300 group-hover:w-full" />
                  </h3>
                  <p className="text-[15px] text-[#AAB2BF] leading-relaxed mb-6 flex-grow line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="pt-5 border-t border-[#1F2937] flex items-center gap-3 text-[12px] text-[#7E8794] font-mono mt-auto">
                    <span>{article.readTime} min read</span>
                    <span>•</span>
                    <span>{new Date(article.publishedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </Link>
              </ScrollAnimation>
            ))}
          </div>

          {gridArticles.length === 0 && !featuredArticle && (
            <div className="text-center py-20 text-[#7E8794]">
              No insights found for this category.
            </div>
          )}

        </div>
      </div>
    </main>
  );
}

export default function InsightsPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<div className="min-h-screen bg-infra-black" />}>
        <InsightsContent />
      </Suspense>
      <Footer />
    </>
  );
}