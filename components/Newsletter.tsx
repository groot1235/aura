"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1200);
  };

  return (
    <section id="waitlist" className="py-24 sm:py-32 bg-[#C8846A] text-[#F3EFE6] relative overflow-hidden">
      {/* Background organic light flares */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-[30%] left-[20%] w-[400px] h-[400px] rounded-full bg-white/10 blur-[110px]" />
        <div className="absolute -bottom-[30%] right-[20%] w-[450px] h-[450px] rounded-full bg-[#2B2B2B]/15 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#2B2B2B]/70 block mb-3">
          Early Access Reservation
        </span>
        <h2 className="font-heading text-4xl sm:text-5xl font-light tracking-tight mb-4 text-[#F3EFE6]">
          Join the Aura Community
        </h2>
        <p className="text-[#F3EFE6]/80 font-sans font-light text-xs sm:text-sm max-w-lg mx-auto leading-relaxed mb-10">
          Get early access, batch launch updates, and exclusive skin rituals. Enter your email to reserve your placement in our first limited batch release.
        </p>

        <form onSubmit={handleSubmit} className="max-w-md w-full relative">
          <AnimatePresence mode="wait">
            {status !== "success" ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col sm:flex-row items-center gap-3 w-full"
              >
                <div className="relative w-full">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email address"
                    className="w-full px-6 py-4 rounded-full bg-[#F3EFE6] border border-white/10 focus:border-white focus:outline-none text-xs tracking-wider text-[#2B2B2B] placeholder:text-[#2B2B2B]/45 transition-colors shadow-organic"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-[#2B2B2B] hover:bg-[#F3EFE6] hover:text-[#2B2B2B] text-[#F3EFE6] rounded-full text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 shadow-organic"
                >
                  {status === "loading" ? (
                    <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                  ) : (
                    <>
                      <span>Reserve</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 rounded-[2rem] bg-white/15 border border-white/20 flex flex-col items-center justify-center shadow-organic-lg backdrop-blur-md"
              >
                <div className="w-10 h-10 rounded-full bg-white/20 text-[#F3EFE6] flex items-center justify-center mb-3">
                  <Check className="w-5 h-5 stroke-[2.5]" />
                </div>
                <h4 className="font-heading text-sm font-semibold text-[#F3EFE6]">Spot Reserved Successfully</h4>
                <p className="text-[11px] text-[#F3EFE6]/75 font-light mt-1">We will notify you the moment Batch 01 is finalized.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <span className="text-[9px] text-[#F3EFE6]/65 block mt-6">
          By reserving, you agree to our launch communications guidelines.
        </span>
      </div>
    </section>
  );
}
