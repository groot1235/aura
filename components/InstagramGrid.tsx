"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface InstaPost {
  image: string;
  likes: string;
  comments: string;
  caption: string;
}

export default function InstagramGrid() {
  const posts: InstaPost[] = [
    {
      image: "/images/moisturizer.jpg",
      likes: "2,408",
      comments: "56",
      caption: "Good skin. Good energy. Good aura. Reserve your spot for the launch of Batch 01.",
    },
    {
      image: "/images/insta-texture.png",
      likes: "1,120",
      comments: "24",
      caption: "A macro look at our whipped, biocompatible barrier formula. Decadent comfort, rapid absorption.",
    },
    {
      image: "/images/sunscreen.jpg",
      likes: "2,192",
      comments: "41",
      caption: "Sunscreen SPF 50. Daily mineral protection crafted to sink in weightlessly and defend against blue light.",
    },
    {
      image: "/images/insta-flatlay.png",
      likes: "1,805",
      comments: "32",
      caption: "Consciously curated skincare rituals. Launching soon in limited batch quantities.",
    },
  ];

  return (
    <section id="community" className="py-24 sm:py-32 bg-[#F3EFE6] border-b border-[#2B2B2B]/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-16 sm:mb-20">
          <InstagramIcon className="w-6 h-6 text-[#C8846A] mb-4 stroke-[1.25]" />
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#C8846A] block mb-2">
            Campaign Preview
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-light text-[#2B2B2B] tracking-tight">
            Follow @aura.skin
          </h2>
          <p className="text-[#2B2B2B]/60 font-sans font-light text-xs sm:text-sm leading-relaxed mt-3">
            Step behind the scenes of our initial pre-launch campaigns and skin science diaries.
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {posts.map((post, idx) => (
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              key={idx}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-square rounded-[2rem] overflow-hidden bg-[#E3E0DA] shadow-organic cursor-pointer"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                sizes="(max-w-640px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#2B2B2B]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 text-[#F3EFE6]">
                <div className="flex justify-end">
                  <InstagramIcon className="w-4 h-4 stroke-[1.5]" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <p className="text-[10px] font-sans font-light line-clamp-2 text-[#F3EFE6]/90">
                    {post.caption}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs font-semibold mt-2">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 fill-[#C8846A] stroke-none" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5 fill-[#F3EFE6] stroke-none" />
                      {post.comments}
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
