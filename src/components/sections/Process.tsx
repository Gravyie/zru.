import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Process() {
  const processSteps = [
    {
      title: "Discovery & Strategy",
      description: "We don't start with pixels. We start with absolute clarity on your business objectives, target audience, and market positioning. Through rigorous workshops and architectural mapping, we define the exact scope, technical requirements, and strategic narrative before a single line of code is written.",
      badge: "01",
    },
    {
      title: "Design & Prototyping",
      description: "We establish the visual language—typography, color, layout systems—and rapidly move into high-fidelity prototyping. You won't look at static mockups; you will interact with the flows exactly as your users will, allowing for rapid iteration and perfect alignment.",
      badge: "02",
    },
    {
      title: "Development & Motion",
      description: "Our engineering team brings the design to life using modern, production-ready stacks (Next.js, React, Tailwind). This is where we implement the complex scroll physics, micro-interactions, and cinematic motion that separate standard websites from Godly-tier experiences.",
      badge: "03",
    },
    {
      title: "Launch & Iterate",
      description: "A launch is a beginning, not an end. We ensure flawless deployment, comprehensive QA, and SEO optimization. Post-launch, we monitor analytics and user behavior to refine, iterate, and continuously scale the platform.",
      badge: "04",
    },
  ];

  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // The track needs to move left by exactly (Total Width - Viewport Width)
  // Framer Motion can interpolate between identically structured strings.
  // calc(0% + 0vw) to calc(-100% + 100vw) guarantees it stops exactly at the right edge!
  const x = useTransform(scrollYProgress, [0, 1], ["calc(0% + 0vw)", "calc(-100% + 100vw)"]);

  return (
    <section ref={targetRef} id="process" className="relative h-[400vh] bg-bg">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        
        <div className="px-6 md:px-16 max-w-7xl mx-auto w-full mb-16 shrink-0">
          <h2 className="text-4xl md:text-6xl font-display font-medium text-white mb-6">
            The Process.
          </h2>
          <p className="text-xl text-text-secondary font-body max-w-xl">
            A rigorous, transparent, and highly collaborative approach to digital product creation.
          </p>
        </div>

        {/* The horizontal track */}
        <motion.div 
          style={{ x }} 
          className="flex w-max px-6 md:px-16 gap-6 md:gap-8 items-stretch"
        >
          {processSteps.map((item, index) => (
            <div 
              key={`process-${index}`} 
              className="w-[85vw] md:w-[45vw] lg:w-[32vw] shrink-0 h-full bg-surface-2 border border-border p-8 md:p-12 rounded-3xl flex flex-col justify-between group hover:border-border-hover transition-colors duration-500"
            >
              <div>
                <div className="flex items-center justify-between mb-8 md:mb-12">
                  <span className="text-5xl md:text-7xl font-display font-light text-white/10 group-hover:text-accent/20 transition-colors duration-500">
                    {item.badge}
                  </span>
                  <div className="w-3 h-3 rounded-full bg-white/20 group-hover:bg-accent transition-colors duration-500" />
                </div>
                
                <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-6">
                  {item.title}
                </h3>
                
                <p className="text-base md:text-lg text-text-secondary font-body leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
