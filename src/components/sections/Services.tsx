import { StickyScroll } from "../ui/StickyScroll";
import { motion } from "framer-motion";

const content = [
  {
    title: "Brand foundations.",
    description:
      "Positioning, visual direction, and a flexible identity system built to grow with you. We don't just design logos; we architect the emotional resonance of your company from the ground up.",
    content: (
      <div className="h-full w-full bg-surface-2 flex items-center justify-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-accent-glow),transparent_70%)] opacity-50" />
        {/* Abstract Identity Visual */}
        <div className="relative w-48 h-48 border-[1px] border-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
          <div className="w-32 h-32 border-[1px] border-accent/50 rounded-full animate-spin [animation-duration:10s]" />
          <div className="absolute w-16 h-16 bg-white rounded-full mix-blend-difference group-hover:scale-150 transition-transform duration-700" />
        </div>
      </div>
    ),
  },
  {
    title: "Web design & build.",
    description:
      "Focused, responsive websites designed and developed as one cohesive experience. We leverage modern frameworks to deliver cinematic, performant, and unforgettable digital experiences.",
    content: (
      <div className="h-full w-full bg-surface-3 flex items-center justify-center relative p-12 group [perspective:1000px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-success-glow),transparent_50%)] opacity-20" />
        {/* Abstract Browser/App Mockup */}
        <div className="w-full h-full border border-white/10 rounded-xl bg-bg/50 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden group-hover:[transform:rotateY(12deg)] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transformStyle: 'preserve-3d' }}>
          <div className="h-10 border-b border-white/10 flex items-center px-4 gap-2 bg-surface-2">
            <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
          </div>
          <div className="flex-1 p-6 flex flex-col gap-4">
            <div className="w-3/4 h-8 bg-white/5 rounded-md" />
            <div className="w-full h-24 bg-white/5 rounded-md" />
            <div className="w-1/2 h-4 bg-white/5 rounded-md" />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Product design.",
    description:
      "Clear interfaces and usable systems for products that need to earn trust. We dive deep into user psychology to architect flows that feel inevitable and intuitive.",
    content: (
      <div className="h-full w-full bg-surface-2 flex items-center justify-center relative">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.15),transparent_60%)]" />
         {/* Abstract Component System */}
         <div className="grid grid-cols-2 gap-4 w-full max-w-[80%] relative z-10">
            <div className="col-span-2 h-20 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md flex items-center px-6">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/50" />
              <div className="ml-4 w-32 h-2 bg-white/20 rounded-full" />
            </div>
            <div className="h-32 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md flex flex-col p-6 gap-3">
               <div className="w-full h-2 bg-white/20 rounded-full" />
               <div className="w-2/3 h-2 bg-white/10 rounded-full" />
               <div className="w-4/5 h-2 bg-white/10 rounded-full" />
            </div>
            <div className="h-32 bg-blue-500/10 rounded-2xl border border-blue-500/20 backdrop-blur-md flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border-2 border-blue-500/50 border-t-blue-500 animate-spin" />
            </div>
         </div>
      </div>
    ),
  },
  {
    title: "One close-knit partner.",
    description:
      "No account-manager layers and no production line. You work directly with the people shaping the strategy, design, and build from first conversation to launch.",
    content: (
      <div className="h-full w-full bg-bg flex items-center justify-center relative overflow-hidden">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.1),transparent_70%)]" />
         {/* Minimal 1:1 Visual */}
         <div className="flex items-center gap-8 relative z-10">
           <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center relative">
             <div className="absolute w-full h-full rounded-full border border-rose-500/50 animate-ping opacity-20" />
             <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
           </div>
           <div className="w-32 h-[1px] bg-gradient-to-r from-white/20 via-rose-500/50 to-white/20" />
           <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center">
             <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
           </div>
         </div>
      </div>
    ),
  },
];

export function Services() {
  return (
    <div id="services">
      <StickyScroll content={content} />
    </div>
  );
}
