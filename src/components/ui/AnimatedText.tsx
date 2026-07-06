import { motion } from 'framer-motion';
import { useRef, ElementType } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  el?: ElementType;
  once?: boolean;
}

export function AnimatedText({
  text,
  className = '',
  el: Wrapper = 'p',
  once = true,
}: AnimatedTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '-20% 0px' });

  // Split text into words, keeping track of spaces
  const words = text.split(' ').map(word => `${word}\u00A0`);

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 40, // Increased distance for a more dramatic entrance
      transition: {
        type: 'spring' as const,
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <Wrapper className={className} ref={ref}>
      <motion.span
        variants={container}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="flex flex-wrap" // Ensure words wrap correctly
      >
        {words.map((word, index) => (
          <span key={index} className="overflow-hidden inline-block pb-2 -mb-2"> {/* Added padding/margin to prevent cutting off descenders */}
             <motion.span
              variants={child}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Wrapper>
  );
}
