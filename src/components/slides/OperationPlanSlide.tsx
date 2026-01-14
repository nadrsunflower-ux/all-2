"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Rocket,
  Instagram,
  Youtube,
  Church,
  Camera,
  Upload,
  Bird,
  Sparkles,
  CheckCircle
} from "lucide-react";

const steps = [
  {
    step: 1,
    title: "인스타그램과 유튜브 본 계정 개설",
    icon: Instagram,
    color: "#FF6B9D",
    details: [
      "지인들이 네안데르를 알 것이므로 새로운 이름의 본 계정 필요",
      "가명 후보: 앵모새 (AI로 모든 걸 해보는 새끼들)",
    ],
  },
  {
    step: 2,
    title: "AI교 종교 계정으로 패러디",
    icon: Church,
    color: "#A855F7",
    details: [
      "통일교 등 종교 게시물 패러디하여 AI교 관련 게시글 업로드",
      "기괴하면서도 논리적인 영상 제작",
      "AI교 설교행사 홍보 컨텐츠로 기대감 증폭",
    ],
  },
  {
    step: 3,
    title: "체험 행사 진행 (+촬영 병행)",
    icon: Camera,
    color: "#10B981",
    details: ["일정 기간 동안 체험 행사 참여", "촬영 병행하며 콘텐츠 수집"],
  },
  {
    step: 4,
    title: "최종 영상 업로드",
    icon: Upload,
    color: "#6366F1",
    details: ["준비 및 체험 과정을 담은 최종 영상 공개"],
  },
];

const brandFeatures = [
  "사람의 지식을 습득하고 흉내내는데 탁월한 '앵무새'에서 기원",
  "다양한 앵무새 가면을 쓰고 활동",
  "예술단체라고 하기엔 허접하고 저급하다는 단점 존재",
];

export default function OperationPlanSlide() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-4"
      >
        <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] flex items-center justify-center">
          <Rocket className="w-5 h-5 text-[#A855F7]" />
        </div>
        <h2 className="text-2xl font-bold text-[#1F1F2E]">네안데르랩 운영 구성</h2>
        <Badge className="bg-[#A855F7] text-white ml-2">B-3 AI교 가안</Badge>
      </motion.div>

      <div className="flex gap-4 flex-1">
        {/* Left: Steps Timeline */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="w-3/5"
        >
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#FF6B9D] via-[#A855F7] to-[#6366F1]" />

            {steps.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.15 }}
                className="relative flex gap-4 mb-4"
              >
                {/* Step circle */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.15, type: "spring" }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold z-10 shrink-0"
                  style={{ backgroundColor: item.color }}
                >
                  <item.icon className="w-5 h-5" />
                </motion.div>

                {/* Content card */}
                <Card className="flex-1 border-[#E9D5FF] bg-white/80 backdrop-blur hover:shadow-lg transition-all">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        className="text-white text-xs"
                        style={{ backgroundColor: item.color }}
                      >
                        {item.step}단계
                      </Badge>
                      <h4 className="font-bold text-[#1F1F2E] text-sm">{item.title}</h4>
                    </div>
                    <ul className="space-y-1">
                      {item.details.map((detail, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + index * 0.15 + i * 0.05 }}
                          className="flex items-start gap-2 text-xs text-[#6B7280]"
                        >
                          <CheckCircle className="w-3 h-3 shrink-0 mt-0.5" style={{ color: item.color }} />
                          <span>{detail}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Brand Identity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="w-2/5"
        >
          <Card className="border-[#E9D5FF] bg-white/80 backdrop-blur h-full">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bird className="w-5 h-5 text-[#FF6B9D]" />
                가명 후보: 앵모새
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Name explanation */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="p-4 bg-gradient-to-r from-[#FF6B9D]/10 to-[#A855F7]/10 rounded-xl"
              >
                <p className="text-sm text-[#1F1F2E]">
                  <span className="font-bold text-[#FF6B9D]">&apos;AI로 모든 걸 해보는 새끼들&apos;</span>
                  의 준말이자
                  <br />
                  <span className="font-bold text-[#A855F7]">&apos;앵 모하는 새끼들이지&apos;</span>
                  의 준말
                </p>
              </motion.div>

              {/* Features */}
              <div>
                <h4 className="font-bold text-[#1F1F2E] mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#A855F7]" />
                  특징
                </h4>
                <div className="space-y-2">
                  {brandFeatures.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className={`p-3 rounded-lg text-sm ${
                        index === 2
                          ? "bg-[#FFE4E1] text-[#FF7F6B]"
                          : "bg-[#F8F4FC] text-[#1F1F2E]"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs shrink-0"
                          style={{
                            backgroundColor:
                              index === 0
                                ? "#FF6B9D"
                                : index === 1
                                ? "#A855F7"
                                : "#FF7F6B",
                          }}
                        >
                          {index + 1}
                        </span>
                        <span>{feature}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Visual mascot hint */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="p-4 bg-[#F3E8FF] rounded-xl text-center"
              >
                <div className="w-16 h-16 mx-auto mb-2 bg-white rounded-full flex items-center justify-center">
                  <Bird className="w-8 h-8 text-[#A855F7]" />
                </div>
                <p className="text-xs text-[#6B7280]">
                  다양한 앵무새 가면을 활용한 브랜딩
                </p>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
