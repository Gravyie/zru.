import { useRef } from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Check } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function Pricing() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  
  // Rotate the gradient multiple times as you scroll past the section
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 1080]);

  const features = [
    'Custom Brand Identity',
    'Premium Web Design (Figma)',
    'Next.js / React Development',
    'Complex Motion & Animations',
    'CMS Integration',
    'SEO Optimization',
    'Direct communication channel',
  ];

  return (
    <section ref={targetRef} id="pricing" className="py-32 relative bg-bg">
      <Container>
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-display italic font-medium text-white mb-6">
            Engagements.
          </h2>
          <p className="text-xl text-text-secondary font-body max-w-xl mx-auto">
            We partner with a select few visionary founders at a time.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          {/* Main Card Wrapper */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl p-[1px] overflow-hidden group shadow-[0_0_80px_rgba(192,132,252,0.1)]"
          >
            {/* The Animated Scroll-Linked Border Gradient */}
            <motion.div
              style={{ rotate }}
              className="absolute inset-[-100%] origin-center bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0%,transparent_75%,var(--color-accent)_90%,transparent_100%)] opacity-70 group-hover:opacity-100 transition-opacity duration-500"
            />
            
            {/* Inner Content Card */}
            <div className="relative z-10 bg-surface-2 rounded-[calc(1.5rem-1px)] p-8 md:p-12 h-full w-full flex flex-col items-center justify-between shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.1)]">
              <div className="w-full mb-8">
                <h3 className="text-2xl font-body font-semibold text-white mb-2">Studio Partner</h3>
                <p className="text-text-secondary">End-to-end design and engineering for ambitious companies.</p>
              </div>
              
              <div className="w-full mb-8 pb-8 border-b border-white/10">
                <span className="text-5xl font-display font-medium text-white">$10k+</span>
                <span className="text-text-muted ml-2">/project</span>
              </div>
              
              <ul className="w-full space-y-4 mb-10 flex-grow">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-text-secondary font-body">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button href="#contact" variant="primary" size="lg" className="w-full justify-center">
                Inquire availability
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
