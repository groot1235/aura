"use client";

import React from "react";

export default function Marquee() {
  const row1 = [
    "ADAPTABLE PEPTIDES",
    "BIOCOMPATIBLE CERAMIDES",
    "HYALURONIC ACID Complex",
    "ORGANIC SAGE EXTRACT",
    "NON-TOXIC FORMULAS",
    "SQUALANE OIL",
    "TRANSPARENT SCIENCE",
  ];

  const row2 = [
    "BAKUCHIOL RETINOL ALTERNATIVE",
    "NIACINAMIDE 5%",
    "DERMATOLOGICALLY TESTED",
    "CRUELTY FREE",
    "BOTANICAL HYDRATION",
    "GEN Z + MILLENNIAL RITUALS",
    "BARRIER SUPPORT",
  ];

  return (
    <section className="py-8 bg-[#E3E0DA]/40 border-y border-[#2B2B2B]/5 overflow-hidden">
      <div className="flex flex-col gap-4">
        {/* Row 1: Left scrolling */}
        <div className="relative flex w-full overflow-x-hidden">
          <div className="animate-marquee flex whitespace-nowrap gap-12 text-[#2B2B2B]">
            {/* Repeat items to make seamless loop */}
            {[...row1, ...row1, ...row1].map((text, idx) => (
              <div key={idx} className="flex items-center gap-4 text-xs font-semibold tracking-[0.25em] uppercase">
                <span>{text}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8846A]" />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Right scrolling */}
        <div className="relative flex w-full overflow-x-hidden">
          <div className="animate-marquee-reverse flex whit  espace-nowrap gap-12 text-[#2B2B2B]/60">
            {[...row2, ...row2, ...row2].map((text, idx) => (
              <div key={idx} className="flex items-center gap-4 text-xs font-medium tracking-[0.25em] uppercase">
                <span>{text}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#A7B89F]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
