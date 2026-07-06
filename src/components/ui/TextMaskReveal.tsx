import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

interface TextMaskRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
}

export function TextMaskReveal({
  children,
  delay = 0,
  duration = 1.2,
  className,
  ...props
}: TextMaskRevealProps) {
  return (
    <div className={`overflow-hidden inline-flex ${className || ""}`}>
      <motion.div
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1], // Very smooth cubic-bezier (Apple/Linear style)
        }}
        {...props}
      >
        {children}
      </motion.div>
    </div>
  );
}
