"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  context: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      quote: "My skin has never felt calmer.",
      author: "Sofia L.",
      role: "Batch 01 Tester",
      context: "Dry & Sensitive Skin",
    },
    {
      quote: "Minimal skincare done right.",
      author: "Marcus T.",
      role: "Dermatologist & Advisor",
      context: "Combination Skin",
    },
    {
      quote: "The weightless finish I've been waiting for.",
      author: "Amina K.",
      role: "Batch 01 Tester",
      context: "Oily & Sensitive Skin",
    },
  ];

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-[#F3EFE6] relative">
      {/* Background decoration */}
      <div className="absolute top-[30%] left-[20%] w-[300px] h-[300px] rounded-full bg-[#A7B89F]/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 sm:mb-20">
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#C8846A] block mb-3">
            Early Feedback
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-light text-[#2B2B2B] tracking-tight">
            The Aura Experience
          </h2>
          <p className="text-[#2B2B2B]/60 font-sans font-light text-xs sm:text-sm mt-3">
            Real feedback from our private laboratory batch trialists.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel p-8 rounded-[2rem] border border-white/50 flex flex-col justify-between shadow-organic hover:shadow-organic-lg transition-shadow duration-300 min-h-[220px]"
            >
              <div>
                <div className="flex gap-0.5 text-[#C8846A] mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current stroke-none" />
                  ))}
                </div>
                <blockquote className="font-heading text-xl sm:text-2xl font-light text-[#2B2B2B] leading-tight mb-8">
                  “{test.quote}”
                </blockquote>
              </div>

              <div className="flex items-center justify-between text-[10px] border-t border-[#2B2B2B]/5 pt-4">
                <div>
                  <p className="font-semibold text-[#2B2B2B]">{test.author}</p>
                  <p className="text-[#2B2B2B]/40 mt-0.5">{test.role}</p>
                </div>
                <span className="text-[9px] tracking-wider text-[#C8846A] bg-[#C8846A]/5 px-2.5 py-1 rounded-md uppercase font-semibold">
                  {test.context}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
