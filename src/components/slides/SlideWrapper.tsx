"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface SlideWrapperProps {
  children: ReactNode;
  slideNumber: number;
  totalSlides: number;
}

export default function SlideWrapper({
  children,
  slideNumber,
  totalSlides,
}: SlideWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="slide gradient-bg relative"
    >
      {children}

      {/* Page indicator */}
      <div className="absolute bottom-6 right-8 flex items-center gap-2">
        <div className="flex gap-1.5">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === slideNumber
                  ? "bg-[#FF6B9D] w-6"
                  : "bg-[#E9D5FF]"
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-[#6B7280] ml-2">
          {slideNumber + 1} / {totalSlides}
        </span>
      </div>
    </motion.div>
  );
}
