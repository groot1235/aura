"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  ingredients: string[];
  skinType: string;
  description: string;
  badge: string;
  color: string;
}

export default function Products() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const products: Product[] = [
    {
      id: "moisturizer",
      name: "Barrier Moisturizer",
      category: "Deep Hydration Daily Ritual",
      image: "/images/moisturizer.jpg",
      ingredients: ["Squalane", "Niacinamide", "Ceramides", "Glycerin"],
      skinType: "All skin types",
      description: "A lightweight whipped cream designed to repair the lipid barrier, lock in hydration, and soothe modern environmental skin fatigue.",
      badge: "Coming Soon",
      color: "bg-[#A7B89F]/10 text-[#A7B89F]",
    },
    {
      id: "sunscreen",
      name: "Sunscreen SPF 50",
      category: "Broad Spectrum daily protection",
      image: "/images/sunscreen.jpg",
      ingredients: ["Zinc Oxide", "Niacinamide", "Aloe Vera", "Vitamin E"],
      skinType: "All skin types, weightless finish",
      description: "A mineral shield providing high broad spectrum UVA + UVB protection. Formulated to leave zero white cast and double as a soft primer.",
      badge: "Coming Soon",
      color: "bg-[#C8846A]/10 text-[#C8846A]",
    },
  ];

  return (
    <section id="spotlight" className="py-24 sm:py-32 bg-[#F3EFE6] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#C8846A] block mb-3">
              The Collection
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-[#2B2B2B] tracking-tight">
              Product Spotlight
            </h2>
            <p className="text-[#2B2B2B]/60 font-sans font-light text-xs sm:text-sm mt-4">
              Two biocompatible essentials formulated to elevate daily skin resilience. Clean, non-toxic, and designed for optimal barrier support.
            </p>
          </div>
          <a
            href="#waitlist"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#2B2B2B] mt-6 md:mt-0 hover:text-[#C8846A] transition-colors"
          >
            Request Early Access
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Product Grid - Exactly 2 products */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
          {products.map((product) => {
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredId(product.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group flex flex-col bg-[#E3E0DA]/30 rounded-[2.5rem] border border-[#2B2B2B]/5 p-6 hover:bg-[#E3E0DA]/55 transition-all duration-500 shadow-organic hover:shadow-organic-lg"
              >
                {/* Image Frame */}
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#E3E0DA] mb-6">
                  {/* Coming soon badge */}
                  <span className="absolute top-4 left-4 z-20 text-[9px] uppercase tracking-wider font-semibold bg-[#2B2B2B] text-[#F3EFE6] px-3.5 py-1 rounded-full shadow-organic-sm">
                    {product.badge}
                  </span>

                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-w-768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-103"
                  />
                  
                  {/* Subtle hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#C8846A] font-semibold block mb-2">
                      {product.category}
                    </span>

                    <h3 className="font-heading text-2xl font-light text-[#2B2B2B] tracking-tight group-hover:text-[#C8846A] transition-colors mb-3">
                      {product.name}
                    </h3>

                    <p className="text-xs text-[#2B2B2B]/70 font-sans font-light leading-relaxed mb-4">
                      {product.description}
                    </p>

                    <p className="text-[11px] text-[#2B2B2B]/55 font-light leading-relaxed mb-6">
                      Skin Type: {product.skinType}
                    </p>

                    {/* Ingredients List */}
                    <div className="flex flex-wrap gap-1.5 mb-8">
                      {product.ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className={`text-[9px] font-semibold px-2.5 py-1 rounded-md tracking-wider uppercase ${product.color}`}
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Reserve button that scrolls to waitlist */}
                  <a
                    href="#waitlist"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-transparent border border-[#2B2B2B]/15 hover:border-[#2B2B2B]/85 hover:bg-[#2B2B2B] text-[#2B2B2B] hover:text-[#F3EFE6] rounded-full text-[10px] uppercase tracking-[0.25em] font-semibold transition-all duration-300 shadow-organic-sm hover:shadow-organic"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Reserve For Pre-Launch
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
