"use client";

import React, { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function PreLaunch() {
  const [count, setCount] = useState(12400);
  const containerRef = React.useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 12400;
    const end = 12842;
    const duration = 2000; // 2 seconds
    const fps = 60;
    const totalFrames = (duration / 1000) * fps;
    const increment = (end - start) / totalFrames;

    let currentFrame = 0;
    const timer = setInterval(() => {
      currentFrame++;
      const nextCount = Math.floor(start + increment * currentFrame);
      if (currentFrame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(nextCount);
      }
    }, 1000 / fps);

    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <section ref={containerRef} className="py-24 sm:py-32 bg-[#E3E0DA]/30 border-y border-[#2B2B2B]/5 relative overflow-hidden">
      {/* Dynamic light gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-[#A7B89F]/5 blur-[100px] z-0" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A7B89F]/10 text-[#A7B89F] border border-[#A7B89F]/15 text-[9px] uppercase tracking-[0.25em] font-semibold mb-6 shadow-organic-sm"
        >
          <Sparkles className="w-3 h-3 stroke-[2]" />
          Ritual Aspiration
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-heading text-4xl sm:text-5xl font-light text-[#2B2B2B] tracking-tight mb-6"
        >
          Launching Soon
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[#2B2B2B]/75 font-sans font-light text-base sm:text-lg max-w-2xl leading-relaxed mb-10"
        >
          A new era of skincare focused on simplicity, transparency, and elevated rituals. We form skincare batches tailored to support daily cellular barriers against modern environmental factors.
        </motion.p>

        {/* Counter Widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel px-10 py-6 rounded-[2rem] border border-[#2B2B2B]/5 shadow-organic mb-10 flex flex-col items-center justify-center min-w-[260px] sm:min-w-[320px]"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#2B2B2B]/50 font-semibold mb-1">
            Global Waitlist
          </span>
          <span className="font-heading text-3xl sm:text-4xl font-light text-[#C8846A] tabular-nums">
            {count.toLocaleString()}
          </span>
          <span className="text-[10px] text-[#2B2B2B]/60 uppercase tracking-widest mt-1">
            skin ritualists joined
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a
            href="#waitlist"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[#2B2B2B] hover:bg-[#C8846A] text-[#F3EFE6] text-xs uppercase tracking-[0.2em] font-semibold rounded-full shadow-organic hover:shadow-organic-lg transition-all duration-300"
          >
            <span>Reserve Your Spot</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
