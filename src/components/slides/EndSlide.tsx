"use client";

import { motion } from "framer-motion";
import { Heart, MessageCircle, Sparkles } from "lucide-react";

export default function EndSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 relative">
      {/* Decorative floating elements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute top-20 left-20"
      >
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="w-16 h-16 rounded-2xl bg-[#FFE4EC] flex items-center justify-center"
        >
          <Heart className="w-8 h-8 text-[#FF6B9D]" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute top-32 right-32"
      >
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
          className="w-12 h-12 rounded-xl bg-[#F3E8FF] flex items-center justify-center"
        >
          <Sparkles className="w-6 h-6 text-[#A855F7]" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-32 left-32"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, delay: 1 }}
          className="w-10 h-10 rounded-full bg-[#D1FAE5] flex items-center justify-center"
        >
          <div className="w-4 h-4 rounded-full bg-[#10B981]" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-40 right-24"
      >
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
          className="w-14 h-14 rounded-xl bg-[#FFE4E1] flex items-center justify-center"
        >
          <MessageCircle className="w-7 h-7 text-[#FF7F6B]" />
        </motion.div>
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 150 }}
        className="text-center"
      >
        <motion.h1
          className="text-7xl font-bold gradient-text mb-4"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          감사합니다
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl text-[#6B7280]"
        >
          질문이나 의견이 있으시면 말씀해 주세요
        </motion.p>
      </motion.div>

      {/* Presenter info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-8 px-10 py-5 bg-white rounded-2xl shadow-lg border border-[#E9D5FF]"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#FF6B9D] to-[#A855F7] flex items-center justify-center text-white font-bold text-lg">
            선
          </div>
          <div className="text-left">
            <p className="font-bold text-[#1F1F2E]">유선화</p>
            <p className="text-sm text-[#6B7280]">마케팅 & 생일이벤트 팀</p>
          </div>
        </div>
      </motion.div>

      {/* Date badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2"
      >
        <div className="flex items-center gap-2 text-sm text-[#6B7280]">
          <span>2026년 1월 14일</span>
          <span className="text-[#E9D5FF]">|</span>
          <span>1월 2차 전체 회의</span>
        </div>
      </motion.div>

      {/* Animated hearts background */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 100, x: (i - 2) * 150 }}
          animate={{
            opacity: [0, 0.3, 0],
            y: [100, -100],
            x: (i - 2) * 150 + Math.sin(i) * 50,
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            delay: i * 0.8,
            ease: "easeOut",
          }}
          className="absolute bottom-0"
        >
          <Heart className="w-6 h-6 text-[#FFE4EC]" />
        </motion.div>
      ))}
    </div>
  );
}
