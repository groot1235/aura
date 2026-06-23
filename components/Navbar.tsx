"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-4 bg-[#F3EFE6]/85 backdrop-blur-md border-b border-[#2B2B2B]/5 shadow-organic-sm"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-1.5 group">
            <span className="font-heading text-2xl font-normal tracking-[0.25em] text-[#2B2B2B] relative">
              aura
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C8846A] transition-all duration-300 group-hover:w-full" />
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8846A] self-end mb-1.5" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {["Spotlight", "Philosophy", "Reviews", "Community"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs font-medium uppercase tracking-[0.2em] text-[#2B2B2B]/75 hover:text-[#C8846A] transition-colors duration-300 relative py-1"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Action Button */}
          <div className="flex items-center gap-5">
            <a
              href="#waitlist"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#2B2B2B] hover:bg-[#C8846A] text-[#F3EFE6] rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 shadow-organic-sm hover:shadow-organic"
            >
              Join Waitlist
            </a>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#2B2B2B] hover:text-[#C8846A] transition-colors duration-300 md:hidden"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-55 bg-[#2B2B2B]/20 backdrop-blur-sm md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-[#F3EFE6] px-8 py-10 shadow-organic-lg flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex justify-between items-center mb-12">
                  <span className="font-heading text-2xl font-light tracking-[0.25em] text-[#2B2B2B]">
                    aura
                  </span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-[#2B2B2B] hover:text-[#C8846A]"
                  >
                    <X className="w-6 h-6 stroke-[1.5]" />
                  </button>
                </div>

                <nav className="flex flex-col gap-6">
                  {["Spotlight", "Philosophy", "Reviews", "Community"].map((item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-lg font-medium text-[#2B2B2B] hover:text-[#C8846A] transition-colors"
                    >
                      {item}
                    </a>
                  ))}
                  <a
                    href="#waitlist"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-medium text-[#C8846A] hover:underline"
                  >
                    Join Waitlist
                  </a>
                </nav>
              </div>

              <div className="border-t border-[#2B2B2B]/10 pt-8 flex items-center justify-between">
                <div className="flex gap-4">
                  <a href="#" className="text-xs uppercase tracking-widest text-[#2B2B2B]/60 hover:text-[#2B2B2B]">
                    Instagram
                  </a>
                  <a href="#" className="text-xs uppercase tracking-widest text-[#2B2B2B]/60 hover:text-[#2B2B2B]">
                    TikTok
                  </a>
                </div>
                <span className="text-[10px] text-[#2B2B2B]/40">© {new Date().getFullYear()} aura</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
