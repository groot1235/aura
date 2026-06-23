"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, ShieldCheck, HelpCircle, Sun } from "lucide-react";

export default function Philosophy() {
  const principles = [
    {
      icon: Leaf,
      title: "Clean Ingredients",
      desc: "Vegan, cruelty-free, biocompatible plant extracts matched with pure active nutrients. Never formulated with synthetic fillers, fragrance, or known sensitizers.",
    },
    {
      icon: ShieldCheck,
      title: "Barrier Support",
      desc: "Luxe, non-comedogenic textures focused strictly on restoring and reinforcing the skin's lipid barrier to reduce moisture loss and defend against irritation.",
    },
    {
      icon: HelpCircle,
      title: "Transparent Formulas",
      desc: "Absolute formulation clarity. Every batch's origin, active ratios, and clinical safety thresholds are completely open for review.",
    },
    {
      icon: Sun,
      title: "Modern Rituals",
      desc: "We design minimal, easy-to-use routines that fit seamlessly into busy lifestyles while offering clinical-grade efficacy.",
    },
  ];

  return (
    <section id="philosophy" className="py-24 sm:py-32 bg-[#E3E0DA]/30 border-t border-b border-[#2B2B2B]/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
          
          {/* Left Text Column */}
          <div className="lg:col-span-4 sticky top-32">
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#C8846A] block mb-3">
              The Aura Method
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-[#2B2B2B] tracking-tight leading-[1.1]">
              A Conscious Approach to Skin
            </h2>
            <p className="text-[#2B2B2B]/70 font-sans font-light text-xs sm:text-sm leading-relaxed mt-6">
              We believe skin doesn't need more products—it needs smarter ones. Aura bridges the gap between natural biocompatibility and modern active delivery, offering a condensed, high-performance ritual that supports skin equilibrium.
            </p>
            <div className="mt-8 pt-8 border-t border-[#2B2B2B]/10">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#2B2B2B]/40">Brand Est. 2026</span>
            </div>
          </div>

          {/* Right Grid Column */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
            {principles.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F3EFE6] border border-[#2B2B2B]/5 flex items-center justify-center text-[#C8846A] mb-6 shadow-organic-sm">
                  <item.icon className="w-5 h-5 stroke-[1.25]" />
                </div>
                <h3 className="font-heading text-lg font-medium text-[#2B2B2B] mb-3">
                  {item.title}
                </h3>
                <p className="text-[#2B2B2B]/65 font-sans font-light text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
