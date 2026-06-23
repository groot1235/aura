import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import PreLaunch from "@/components/PreLaunch";
import Products from "@/components/Products";
import Philosophy from "@/components/Philosophy";
import Testimonials from "@/components/Testimonials";
import InstagramGrid from "@/components/InstagramGrid";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden selection:bg-[#C8846A]/20 selection:text-[#2B2B2B]">
      {/* Sticky Glassmorphic Navbar */}
      <Navbar />

      <main className="flex-grow">
        {/* Cinematic Hero Section */}
        <Hero />

        {/* Brand Ingredients & Values Ticker */}
        <Marquee />

        {/* Coming Soon Pre-Launch Section */}
        <PreLaunch />

        {/* Product Spotlight (Moisturizer & Sunscreen Only) */}
        <Products />

        {/* Editorial Philosophy */}
        <Philosophy />

        {/* Soft Testimonials Review Section */}
        <Testimonials />

        {/* Instagram Style Campaign Gallery */}
        <InstagramGrid />

        {/* Large Waitlist Email Capture */}
        <Newsletter />
      </main>

      {/* Brand Footer */}
      <Footer />
    </div>
  );
}
