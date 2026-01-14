"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Target, TrendingUp, Gift, Calendar, Sparkles } from "lucide-react";

const eventData = [
  { artist: "NCT 쿤", amount: 1729000, days: 3, color: "#FF6B9D" },
  { artist: "투어스 한진", amount: 536000, days: 2, color: "#A855F7" },
  { artist: "JB(임재범)", amount: 827000, days: 1, color: "#10B981" },
  { artist: "제로베이스원 박건욱", amount: 1920000, days: 3, color: "#FF7F6B" },
  { artist: "EXO 디오", amount: 1896000, days: 2, color: "#6366F1" },
];

const totalAmount = eventData.reduce((sum, e) => sum + e.amount, 0);
const goalProgress = 46;

export default function BirthdayTeamSlide() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-6"
      >
        <div className="w-10 h-10 rounded-xl bg-[#FFE4EC] flex items-center justify-center">
          <Gift className="w-5 h-5 text-[#FF6B9D]" />
        </div>
        <h2 className="text-3xl font-bold text-[#1F1F2E]">[1] 생일이벤트 팀</h2>
        <Badge className="bg-[#FF6B9D] text-white ml-2">Birthday Team</Badge>
      </motion.div>

      <div className="flex gap-6 flex-1">
        {/* Left: Goals */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-1/3 flex flex-col gap-4"
        >
          <motion.div variants={itemVariants}>
            <Card className="border-[#E9D5FF] bg-white/80 backdrop-blur">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#A855F7]" />
                  2026년 팀 목표
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2 p-3 bg-[#F3E8FF] rounded-lg">
                  <span className="text-[#A855F7] font-bold">1</span>
                  <p className="text-sm text-[#1F1F2E]">
                    다혜 언니에게 안정적으로 인수인계되기
                  </p>
                </div>
                <div className="flex items-start gap-2 p-3 bg-[#FFE4EC] rounded-lg">
                  <span className="text-[#FF6B9D] font-bold">2</span>
                  <p className="text-sm text-[#1F1F2E]">
                    월 평균 <span className="font-bold text-[#FF6B9D]">1,500만 원</span> 이상 안정적으로 확보
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-[#E9D5FF] bg-white/80 backdrop-blur">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#10B981]" />
                  목표 달성률
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6B7280]">12일간 진행률</span>
                    <span className="font-bold text-[#FF6B9D]">{goalProgress}%</span>
                  </div>
                  <Progress value={goalProgress} className="h-3 bg-[#F3E8FF]" />
                  <div className="flex justify-between text-xs text-[#6B7280]">
                    <span>현재: {(totalAmount / 10000).toFixed(0)}만원</span>
                    <span>목표: 1,500만원</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-[#D1FAE5] bg-[#D1FAE5]/30 backdrop-blur">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#10B981]" />
                  <span className="text-sm text-[#1F1F2E]">1월 잔여 이벤트</span>
                </div>
                <p className="text-3xl font-bold text-[#10B981] mt-2">6.5개</p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Right: Event List */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex-1"
        >
          <Card className="border-[#E9D5FF] bg-white/80 backdrop-blur h-full">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF6B9D]" />
                1/1~1/12 이벤트 집계
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {eventData.map((event, index) => (
                  <motion.div
                    key={event.artist}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-4 p-3 bg-[#F8F4FC] rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div
                      className="w-3 h-full min-h-[40px] rounded-full"
                      style={{ backgroundColor: event.color }}
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-[#1F1F2E]">{event.artist}</p>
                      <p className="text-xs text-[#6B7280]">{event.days}일 운영</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg" style={{ color: event.color }}>
                        {(event.amount / 10000).toFixed(0)}만원
                      </p>
                      <div className="w-24 h-1.5 bg-[#E9D5FF] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(event.amount / 2000000) * 100}%` }}
                          transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: event.color }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Total */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 }}
                  className="mt-4 p-4 bg-gradient-to-r from-[#FF6B9D] to-[#A855F7] rounded-xl text-white"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">합계</span>
                    <span className="text-2xl font-bold">
                      {(totalAmount / 10000).toFixed(0)}만원
                    </span>
                  </div>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
