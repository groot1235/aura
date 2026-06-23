"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#F3EFE6]">
      {/* Background Soft Floating Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] left-[5%] w-[450px] h-[450px] rounded-full bg-[#A7B89F]/8 blur-[110px] animate-pulse" style={{ animationDuration: "12s" }} />
        <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full bg-[#C8846A]/8 blur-[130px] animate-pulse" style={{ animationDuration: "16s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center relative z-10">
        
        {/* Left Side: Cinematic Copy */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C8846A]/10 text-[#C8846A] border border-[#C8846A]/15 text-[10px] uppercase tracking-[0.25em] font-semibold mb-6 shadow-organic-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8846A] animate-ping" />
            Launching Soon
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-light text-[#2B2B2B] tracking-tight leading-[1.08] mb-6"
          >
            Good skin.<br />
            Good energy.<br />
            <span className="italic font-normal text-[#C8846A] relative">
              Good aura.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-[#2B2B2B]/70 font-sans text-base sm:text-lg max-w-md md:max-w-lg leading-relaxed mb-10 font-light"
          >
            Modern skincare rituals designed for calm, healthy skin. Focused on structural skin health, botanical biocompatibility, and conscious simplicity.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#waitlist"
              className="group relative flex items-center justify-center gap-2 px-8 py-4 bg-[#2B2B2B] text-[#F3EFE6] rounded-full text-xs uppercase tracking-[0.2em] font-medium overflow-hidden shadow-organic hover:shadow-organic-lg transition-all duration-350 w-full sm:w-auto"
            >
              <span className="absolute inset-0 bg-[#C8846A] translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out" />
              <span className="relative z-10">Join Waitlist</span>
              <ArrowUpRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#spotlight"
              className="group flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-[#2B2B2B] border border-[#2B2B2B]/15 hover:border-[#2B2B2B]/80 rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-all duration-350 w-full sm:w-auto"
            >
              Explore the Ritual
            </a>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 sm:gap-10 pt-10 mt-12 border-t border-[#2B2B2B]/10 w-full"
          >
            {[
              { val: "100%", lbl: "Clean formulas" },
              { val: "Barrier", lbl: "Support focus" },
              { val: "Conscious", lbl: "Minimalism" },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center lg:items-start">
                <span className="font-heading text-lg sm:text-xl font-light text-[#2B2B2B]/85">{stat.val}</span>
                <span className="text-[9px] uppercase tracking-wider text-[#2B2B2B]/50 text-center lg:text-left mt-1">{stat.lbl}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side: Double Cinematic Renders Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="lg:col-span-6 relative flex items-center justify-center h-[520px] md:h-[600px] w-full"
        >
          {/* First Render: Sage Green Moisturizer Bottle */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-4 md:left-12 top-6 w-[45%] aspect-[5/8] rounded-[2rem] overflow-hidden shadow-organic-lg bg-[#E3E0DA]"
          >
            <Image
              src="/images/moisturizer.jpg"
              alt="Aura Moisturizer glass pump bottle on a minimalist stone display"
              fill
              priority
              sizes="(max-w-768px) 50vw, 300px"
              className="object-cover"
            />
            {/* Soft label badge */}
            <div className="absolute top-4 left-4 bg-white/70 backdrop-blur-sm px-3 py-1 rounded-full border border-white/40 shadow-organic-sm text-[8px] uppercase tracking-widest font-semibold text-[#2B2B2B]">
              Moisturizer
            </div>
          </motion.div>

          {/* Second Render: Terracotta Sunscreen Tube */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute right-4 md:right-12 bottom-6 w-[45%] aspect-[5/8] rounded-[2rem] overflow-hidden shadow-organic-lg bg-[#E3E0DA]"
          >
            <Image
              src="/images/sunscreen.jpg"
              alt="Aura Sunscreen squeeze tube standing on a matching cream-colored base"
              fill
              priority
              sizes="(max-w-768px) 50vw, 300px"
              className="object-cover"
            />
            {/* Soft label badge */}
            <div className="absolute top-4 left-4 bg-white/70 backdrop-blur-sm px-3 py-1 rounded-full border border-white/40 shadow-organic-sm text-[8px] uppercase tracking-widest font-semibold text-[#2B2B2B]">
              Sunscreen SPF 50
            </div>
          </motion.div>

          {/* Soft central tagline floating badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="absolute z-20 bg-[#F3EFE6]/90 backdrop-blur-md border border-white/50 p-4 rounded-2xl shadow-organic flex items-center justify-center text-center max-w-[150px]"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#2B2B2B]/75 leading-relaxed">
              Designed For Calm.
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
