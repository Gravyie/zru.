import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 300, mass: 0.2 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      let targetX = e.clientX;
      let targetY = e.clientY;
      
      const target = e.target as HTMLElement;
      
      // Check for hover state
      const isClickable = !!(
        target?.tagName?.toLowerCase() === 'a' ||
        target?.tagName?.toLowerCase() === 'button' ||
        (typeof target?.closest === 'function' && (
          target.closest('a') ||
          target.closest('button') ||
          target.closest('[data-hover="true"]')
        ))
      );
      setIsHovering(isClickable);

      // Check for magnetic pull
      let magneticElement = null;
      if (typeof target?.closest === 'function') {
        magneticElement = target.closest('[data-magnetic="true"]') as HTMLElement | null;
      }
      if (magneticElement) {
        const { left, top, width, height } = magneticElement.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        // 50% pull towards center
        targetX = e.clientX + (centerX - e.clientX) * 0.5;
        targetY = e.clientY + (centerY - e.clientY) * 0.5;
      }

      // Offset by half the size of the cursor (8px normal, 20px hovered)
      const offset = isClickable ? 20 : 8;
      cursorX.set(targetX - offset);
      cursorY.set(targetY - offset);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
      animate={{
        width: isHovering ? 40 : 16,
        height: isHovering ? 40 : 16,
      }}
      transition={{
        width: { type: "spring", stiffness: 300, damping: 20 },
        height: { type: "spring", stiffness: 300, damping: 20 }
      }}
    />
  );
}
