import { type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import clsx from 'clsx';

interface SectionHeadingProps {
  label?: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className={clsx(
        'mb-16 md:mb-20',
        { 'text-center': align === 'center' },
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {label && (
        <motion.span
          className="inline-block mb-4 text-sm font-medium font-display tracking-widest uppercase text-accent-light"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {label}
        </motion.span>
      )}
      <h2
        className={clsx(
          'font-display font-semibold tracking-[-0.03em] text-text-warm',
          'text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1]',
          { 'max-w-3xl mx-auto': align === 'center', 'max-w-2xl': align === 'left' }
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <motion.p
          className={clsx(
            'mt-5 text-text-secondary text-lg leading-relaxed',
            { 'max-w-xl mx-auto': align === 'center', 'max-w-xl': align === 'left' }
          )}
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
