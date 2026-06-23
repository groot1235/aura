"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#F3EFE6] text-[#2B2B2B] pt-20 pb-12 border-t border-[#2B2B2B]/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16 border-b border-[#2B2B2B]/10 items-start">
          {/* Brand Info */}
          <div className="md:col-span-6 flex flex-col items-start gap-4">
            <a href="#" className="flex items-center gap-1.5 group">
              <span className="font-heading text-2xl font-normal tracking-[0.25em] text-[#2B2B2B]">
                aura
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8846A] self-end mb-1.5" />
            </a>
            <p className="text-[#2B2B2B]/60 font-sans font-light text-xs leading-relaxed max-w-sm mt-2">
              Conscious skin rituals. We focus on skin equilibrium, clean botanical formulations, and transparent delivery of daily essentials.
            </p>
          </div>

          {/* Links: Campaign */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#C8846A]">The Ritual</h4>
            <nav className="flex flex-col gap-2.5">
              <a href="#spotlight" className="text-xs text-[#2B2B2B]/75 hover:text-[#C8846A] transition-colors font-light">
                Spotlight
              </a>
              <a href="#philosophy" className="text-xs text-[#2B2B2B]/75 hover:text-[#C8846A] transition-colors font-light">
                Philosophy
              </a>
              <a href="#reviews" className="text-xs text-[#2B2B2B]/75 hover:text-[#C8846A] transition-colors font-light">
                Reviews
              </a>
            </nav>
          </div>

          {/* Links: Connect */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#C8846A]">Collective</h4>
            <nav className="flex flex-col gap-2.5">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-xs text-[#2B2B2B]/75 hover:text-[#C8846A] transition-colors font-light">
                Instagram
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-xs text-[#2B2B2B]/75 hover:text-[#C8846A] transition-colors font-light">
                TikTok
              </a>
              <a href="#" className="text-xs text-[#2B2B2B]/75 hover:text-[#C8846A] transition-colors font-light">
                Journal
              </a>
              <a href="#" className="text-xs text-[#2B2B2B]/75 hover:text-[#C8846A] transition-colors font-light">
                Contact
              </a>
              <a href="#waitlist" className="text-xs text-[#2B2B2B]/75 hover:text-[#C8846A] transition-colors font-light">
                Waitlist
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom Details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-[10px] text-[#2B2B2B]/50 uppercase tracking-widest font-medium">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span>© {new Date().getFullYear()} Aura Skin inc. All rights reserved.</span>
            <a href="#" className="hover:text-[#2B2B2B] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#2B2B2B] transition-colors">Terms</a>
          </div>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#2B2B2B]/10 hover:border-[#2B2B2B]/60 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
