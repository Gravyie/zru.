import { useRef } from 'react';
import { Meteors } from '../ui/Meteors';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TextMaskReveal } from '../ui/TextMaskReveal';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const yText = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scaleText = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-bg">
      <Meteors number={40} />
      
      <motion.div 
        style={{ y: yText, opacity: opacityText, scale: scaleText }}
        className="relative z-10 flex flex-col items-center justify-center pointer-events-none"
      >
        <div className="flex flex-col items-center">
          <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[12rem] text-text-primary tracking-tighter leading-none m-0 p-0 flex items-center justify-center mix-blend-difference flex-wrap">
            <TextMaskReveal delay={0.1}>
              <span className="font-body font-light tracking-[-0.08em] mr-[-0.05em]">WE</span>
            </TextMaskReveal>
            <TextMaskReveal delay={0.3}>
              <span className="font-display italic font-medium mx-4 sm:mx-8 text-accent-light">ARE</span>
            </TextMaskReveal>
            <TextMaskReveal delay={0.5}>
              <span className="font-body font-bold tracking-[-0.05em] uppercase">Zru.</span>
            </TextMaskReveal>
          </h1>
          
          <TextMaskReveal delay={0.8} className="mt-12">
            <p className="text-text-secondary font-body tracking-[0.2em] text-sm md:text-base uppercase max-w-xl text-center">
              An independent design and development studio.
            </p>
          </TextMaskReveal>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{ opacity: opacityText }} // Fade out on scroll too
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-text-muted font-body">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-text-muted to-transparent" />
      </motion.div>

      {/* Fade at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-bg to-transparent pointer-events-none z-10" />
    </section>
  );
}
