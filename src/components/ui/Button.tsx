import { type ReactNode, useRef, useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import clsx from 'clsx';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  magnetic?: boolean;
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  magnetic = true,
}: ButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouse = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    // Spotlight coordinates
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);

    if (magnetic) {
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      setPosition({ x: x * 0.15, y: y * 0.15 });
    }
  };

  const resetPosition = () => {
    setPosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const baseClasses = clsx(
    'relative inline-flex items-center justify-center font-medium font-display tracking-[-0.01em] rounded-[var(--radius-md)] cursor-pointer transition-all duration-300 overflow-hidden',
    {
      'px-5 py-2.5 text-sm': size === 'sm',
      'px-7 py-3.5 text-[15px]': size === 'md',
      'px-9 py-4.5 text-base': size === 'lg',
    },
    {
      'bg-surface-2 text-white border border-border shadow-[0_4px_20px_rgba(0,0,0,0.5)] active:scale-[0.97]':
        variant === 'primary',
      'bg-surface-2 text-text-primary border border-border hover:border-border-hover hover:bg-surface-3 active:scale-[0.97]':
        variant === 'secondary',
      'text-text-secondary hover:text-text-primary bg-transparent active:scale-[0.97] overflow-visible':
        variant === 'ghost',
    },
    className
  );

  const motionProps = {
    animate: { x: position.x, y: position.y },
    transition: { type: 'spring' as const, stiffness: 350, damping: 15, mass: 0.5 },
    onMouseMove: handleMouse,
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: resetPosition,
    "data-magnetic": magnetic ? "true" : undefined,
    "data-hover": "true"
  };

  const backgroundTemplate = useMotionTemplate`radial-gradient(120px circle at ${mouseX}px ${mouseY}px, var(--color-accent-glow), transparent 80%)`;

  const InnerGlow = () => variant === 'primary' ? (
    <>
      <motion.div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{ background: backgroundTemplate, opacity: isHovered ? 1 : 0 }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      <div className="absolute inset-0 border border-white/10 rounded-[inherit] pointer-events-none" />
    </>
  ) : null;

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={baseClasses}
        {...motionProps}
      >
        <InnerGlow />
        <span className="relative z-10">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={baseClasses}
      onClick={onClick}
      {...motionProps}
    >
      <InnerGlow />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
