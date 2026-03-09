"use client";

import { ScrollAnimation } from "../scroll-animation";

const technologies = [
  "AWS",
  "Vercel",
  "OpenAI",
  "Cloudflare",
  "N8N",
  "Meta",
  "PostgreSQL"
];

export const TrustSection = () => {
  return (
    <section className="pt-8 md:pt-12 pb-12 md:pb-16 bg-infra-black relative z-10">
      <div className="container px-4 mx-auto max-w-[1100px]">
        <ScrollAnimation>
          <h3 className="text-center text-[13px] font-medium tracking-wide text-[#7E8794] mb-10 md:mb-12">
            Built for the Modern Infrastructure Ecosystem
          </h3>
          
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-8 md:gap-x-16">
            {technologies.map((tech, index) => (
              <div 
                key={index} 
                className="text-[18px] md:text-[20px] font-semibold tracking-tight text-[#4B5563] hover:text-[#AAB2BF] transition-colors duration-300 ease-in-out select-none cursor-default"
              >
                {tech}
              </div>
            ))}
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};