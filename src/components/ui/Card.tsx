import { type ReactNode, useRef, useState, type PointerEvent, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ children, className, interactive = false }: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [light, setLight] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setLight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setLight((prev) => ({ ...prev, active: false }));
  };

  const style = {
    '--light-x': `${light.x}%`,
    '--light-y': `${light.y}%`,
  } as CSSProperties;

  return (
    <motion.div
      ref={ref}
      className={clsx(
        'relative overflow-hidden rounded-[var(--radius-xl)] bg-surface-2 border border-border p-6 md:p-8',
        'transition-all duration-300',
        interactive && 'hover:border-border-hover hover:shadow-card-hover group',
        className
      )}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Interactive hover glow */}
      {interactive && (
        <div
          className={clsx(
            'absolute inset-0 z-0 pointer-events-none transition-opacity duration-300',
            light.active ? 'opacity-100' : 'opacity-0'
          )}
          style={{
            background: `radial-gradient(circle at var(--light-x) var(--light-y), rgba(255,255,255,0.06), transparent 40%)`,
          }}
          aria-hidden="true"
        />
      )}

      {/* Content */}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
