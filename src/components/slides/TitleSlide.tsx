"use client";

import { motion } from "framer-motion";
import { Calendar, Users, Sparkles } from "lucide-react";

export default function TitleSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-8">
      {/* Decorative elements */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="absolute top-16 left-16"
      >
        <div className="w-16 h-16 rounded-full bg-[#FFE4EC] flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-[#FF6B9D]" />
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
        className="absolute top-24 right-24"
      >
        <div className="w-12 h-12 rounded-full bg-[#F3E8FF] flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-[#A855F7]" />
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
        className="absolute bottom-32 left-24"
      >
        <div className="w-10 h-10 rounded-full bg-[#D1FAE5] flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-[#10B981]" />
        </div>
      </motion.div>

      {/* Date badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg border border-[#E9D5FF]"
      >
        <Calendar className="w-5 h-5 text-[#A855F7]" />
        <span className="text-[#6B21A8] font-medium">1월 14일</span>
      </motion.div>

      {/* Main title */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 150 }}
        className="text-6xl font-bold gradient-text text-center"
      >
        1월 2차 전체 회의
      </motion.h1>

      {/* Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex items-center gap-3 mt-4"
      >
        <div className="w-12 h-0.5 bg-gradient-to-r from-[#FF6B9D] to-transparent" />
        <div className="flex items-center gap-2 text-xl text-[#6B7280]">
          <Users className="w-5 h-5 text-[#A855F7]" />
          <span>마케팅 & 생일이벤트 팀</span>
        </div>
        <div className="w-12 h-0.5 bg-gradient-to-l from-[#A855F7] to-transparent" />
      </motion.div>

      {/* Presenter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-8 px-8 py-4 bg-white rounded-2xl shadow-md border border-[#E9D5FF]"
      >
        <p className="text-lg text-[#1F1F2E]">
          발표자: <span className="font-semibold text-[#FF6B9D]">유선화</span>
        </p>
      </motion.div>

      {/* Navigation hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-sm text-[#6B7280]"
      >
        <span>키보드 화살표 또는 스페이스바로 이동</span>
        <motion.div
          animate={{ x: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          →
        </motion.div>
      </motion.div>
    </div>
  );
}
