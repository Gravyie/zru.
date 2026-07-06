import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

function MouseParallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const x = useTransform(springX, [0, 1], [-20, 20]);
  const y = useTransform(springY, [0, 1], [-20, 20]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div 
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="absolute inset-0 flex items-center justify-center w-full h-full"
    >
      <motion.div style={{ x, y }} className="w-full h-full flex items-center justify-center">
        {children}
      </motion.div>
    </div>
  );
}

export const StickyScroll = ({
  content,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode | any;
  }[];
}) => {
  return (
    <section className="relative w-full">
      {content.map((item, index) => (
        <div 
          key={index}
          className="sticky top-0 h-screen w-full bg-bg flex items-center shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
        >
          <div className="w-full flex items-center justify-between px-6 md:px-16 max-w-7xl mx-auto gap-12 lg:gap-20">
            
            {/* Left: Text Content */}
            <div className="w-full md:w-1/2 relative flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-6 leading-tight">
                  {item.title}
                </h2>
                <p className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-md">
                  {item.description}
                </p>
              </motion.div>
            </div>

            {/* Right: Visual Content */}
            <div className="hidden md:flex w-1/2 h-[60vh] rounded-2xl overflow-hidden relative border border-white/5 bg-surface-2 items-center justify-center shadow-[0_0_80px_rgba(255,255,255,0.03)] perspective-1000">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0 flex items-center justify-center w-full h-full"
              >
                <MouseParallax>
                  {item.content ?? null}
                </MouseParallax>
              </motion.div>
            </div>
            
          </div>
        </div>
      ))}
    </section>
  );
};
