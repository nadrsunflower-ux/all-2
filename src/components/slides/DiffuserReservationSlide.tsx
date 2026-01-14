"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sparkles, Calendar, Play, TrendingUp, Star } from "lucide-react";

const reservationData = [
  { date: "12월 30일", count: 33, period: null },
  { date: "1월 7일", count: 53, period: "8일 동안", increase: 20 },
  { date: "1월 13일", count: 68, period: "6일 동안", increase: 15 },
];

const reelsData = [
  { period: "~12/30", uploaded: 5, viral: 2 },
  { period: "12/30~1/7", uploaded: 5, viral: 1 },
  { period: "1/7~1/13", uploaded: 6, viral: 1 },
];

export default function DiffuserReservationSlide() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-4"
      >
        <div className="w-10 h-10 rounded-xl bg-[#D1FAE5] flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-[#10B981]" />
        </div>
        <h2 className="text-2xl font-bold text-[#1F1F2E]">뿌리는덕질 디퓨저 예약 현황</h2>
        <Badge className="bg-[#10B981] text-white ml-2">A-2</Badge>
      </motion.div>

      <div className="flex gap-4 flex-1 min-h-0">
        {/* Left: Reservation Progress */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="w-1/2"
        >
          <Card className="border-[#E9D5FF] bg-white/80 backdrop-blur h-full">
            <CardHeader className="pb-2 pt-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#A855F7]" />
                예약 확정 현황
              </CardTitle>
            </CardHeader>
            <CardContent className="py-2">
              {/* Progress Timeline */}
              <div className="relative">
                {reservationData.map((item, index) => (
                  <motion.div
                    key={item.date}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.15 }}
                    className="flex items-center gap-3 mb-4"
                  >
                    {/* Timeline dot */}
                    <div className="relative">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          index === reservationData.length - 1
                            ? "bg-[#10B981]"
                            : "bg-[#E9D5FF]"
                        }`}
                      />
                      {index < reservationData.length - 1 && (
                        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-[#E9D5FF]" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-[#6B7280]">{item.date}</span>
                        {item.increase && (
                          <Badge className="bg-[#D1FAE5] text-[#10B981] text-xs py-0">
                            +{item.increase}건 ({item.period})
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-[#1F1F2E]">{item.count}개</span>
                        <Progress
                          value={(item.count / 100) * 100}
                          className="flex-1 h-2 bg-[#F3E8FF]"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Total Growth */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-2 p-3 bg-gradient-to-r from-[#10B981] to-[#A855F7] rounded-xl text-white"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">총 성장률</span>
                  </div>
                  <span className="text-xl font-bold">+106%</span>
                </div>
                <p className="text-xs opacity-80 mt-1">33개 → 68개 (14일간)</p>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right: Reels Performance */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="w-1/2"
        >
          <Card className="border-[#E9D5FF] bg-white/80 backdrop-blur h-full flex flex-col">
            <CardHeader className="pb-2 pt-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Play className="w-4 h-4 text-[#FF6B9D]" />
                릴스 업로드 현황
              </CardTitle>
            </CardHeader>
            <CardContent className="py-2 flex-1 overflow-auto">
              <div className="space-y-2">
                {reelsData.map((item, index) => (
                  <motion.div
                    key={item.period}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.15 }}
                    className="p-2.5 bg-[#F8F4FC] rounded-xl"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm text-[#1F1F2E]">{item.period}</span>
                      <Badge
                        variant="outline"
                        className="border-[#FF6B9D] text-[#FF6B9D] text-xs py-0"
                      >
                        {item.uploaded}건 업로드
                      </Badge>
                    </div>

                    <div className="flex gap-2">
                      {/* Total uploads */}
                      <div className="flex-1 p-2 bg-white rounded-lg">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Play className="w-3 h-3 text-[#A855F7]" />
                          <span className="text-xs text-[#6B7280]">업로드</span>
                        </div>
                        <span className="text-lg font-bold text-[#A855F7]">{item.uploaded}건</span>
                      </div>

                      {/* Viral videos */}
                      <div className="flex-1 p-2 bg-[#FFE4EC] rounded-lg">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Star className="w-3 h-3 text-[#FF6B9D]" />
                          <span className="text-xs text-[#6B7280]">상위 바이럴</span>
                        </div>
                        <span className="text-lg font-bold text-[#FF6B9D]">{item.viral}건</span>
                      </div>
                    </div>

                    {/* Visual indicator */}
                    <div className="flex gap-1.5 mt-2">
                      {Array.from({ length: item.uploaded }).map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.7 + index * 0.1 + i * 0.05 }}
                          className={`w-5 h-5 rounded-full flex items-center justify-center ${
                            i < item.viral ? "bg-[#FF6B9D]" : "bg-[#E9D5FF]"
                          }`}
                        >
                          {i < item.viral && (
                            <Star className="w-2.5 h-2.5 text-white fill-white" />
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-2 p-3 bg-white border border-[#E9D5FF] rounded-xl"
              >
                <div className="flex justify-around text-center">
                  <div>
                    <p className="text-xl font-bold text-[#A855F7]">16건</p>
                    <p className="text-xs text-[#6B7280]">총 릴스</p>
                  </div>
                  <div className="w-px bg-[#E9D5FF]" />
                  <div>
                    <p className="text-xl font-bold text-[#FF6B9D]">4건</p>
                    <p className="text-xs text-[#6B7280]">상위 바이럴</p>
                  </div>
                  <div className="w-px bg-[#E9D5FF]" />
                  <div>
                    <p className="text-xl font-bold text-[#10B981]">25%</p>
                    <p className="text-xs text-[#6B7280]">바이럴률</p>
                  </div>
                </div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
