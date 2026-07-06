import { motion } from 'framer-motion';
import clsx from 'clsx';

interface GradientOrbProps {
  className?: string;
  color?: 'accent' | 'violet' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  delay?: number;
}

export function GradientOrb({
  className,
  color = 'accent',
  size = 'md',
  delay = 0,
}: GradientOrbProps) {
  const colorMap = {
    accent: 'from-accent/20 to-accent-2/10',
    violet: 'from-violet-500/20 to-purple-600/10',
    blue: 'from-blue-500/20 to-cyan-500/10',
  };

  const sizeMap = {
    sm: 'w-[200px] h-[200px]',
    md: 'w-[400px] h-[400px]',
    lg: 'w-[600px] h-[600px]',
  };

  return (
    <motion.div
      className={clsx(
        'absolute rounded-full bg-gradient-to-br blur-[100px] pointer-events-none',
        colorMap[color],
        sizeMap[size],
        className
      )}
      animate={{
        y: [0, -30, 0],
        scale: [1, 1.05, 1],
        opacity: [0.4, 0.7, 0.4],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      aria-hidden="true"
    />
  );
}
