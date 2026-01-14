"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Video, Users, ExternalLink, Lightbulb, Search, Footprints } from "lucide-react";
import Image from "next/image";

const references = [
  {
    name: "어쩔 수 없는 윤화",
    subscribers: "31.2만 명",
    started: "1년 전",
    color: "#FF6B9D",
    description: "사회적 호기심을 체험 및 검증",
    link: "https://youtu.be/DFP50UJquog?si=4T0Rn4W1vOGRkc46",
    image: "/images/2.png",
  },
  {
    name: "한체스",
    subscribers: "17.1만 명",
    started: "1년 전",
    color: "#A855F7",
    description: "인간의 한계에 도전하는 극한의 상황을 체험 및 검증",
    link: "https://youtu.be/GOQYoJW_Z0A?si=b70XoZH4fijbE7WE",
    image: "/images/3.png",
  },
];

const analysisPoints = [
  {
    title: "이색 체험 및 검증",
    icon: Search,
    description: "사람들이 궁금해하지만 직접 하기엔 망설여지는 일들을 대신 체험하고 검증",
    application: "체험형 AI 컨텐츠들을 통해 사람들이 궁금해하는 상황들을 해결",
    color: "#FF6B9D",
  },
  {
    title: "직접 발로 뛰는 진정성",
    icon: Footprints,
    description: "유튜버가 직접 움직이며 과정과 결과 모두를 보여줌",
    application: "진정성 있는 콘텐츠로 신뢰도 구축",
    color: "#A855F7",
  },
];

export default function ReferenceSlide() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-3"
      >
        <div className="w-10 h-10 rounded-xl bg-[#FFE4EC] flex items-center justify-center">
          <Video className="w-5 h-5 text-[#FF6B9D]" />
        </div>
        <h2 className="text-2xl font-bold text-[#1F1F2E]">안건 B. 네안데르랩 영상콘텐츠 촬영 컨셉</h2>
        <Badge className="bg-[#FF6B9D] text-white ml-2">B-1, B-2</Badge>
      </motion.div>

      <div className="flex gap-4 flex-1 min-h-0">
        {/* Left: References */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="w-2/5 flex flex-col gap-2"
        >
          <h3 className="text-base font-semibold text-[#1F1F2E] flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#A855F7]" />
            레퍼런스
          </h3>

          {references.map((ref, index) => (
            <motion.div
              key={ref.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.15 }}
            >
              <Card className="border-[#E9D5FF] bg-white/80 backdrop-blur hover:shadow-lg transition-shadow">
                <CardContent className="p-3">
                  <div className="flex gap-3">
                    {/* Image */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + index * 0.15 }}
                      className="relative w-28 h-20 rounded-lg overflow-hidden shrink-0 border-2"
                      style={{ borderColor: ref.color }}
                    >
                      <Image
                        src={ref.image}
                        alt={ref.name}
                        fill
                        className="object-cover"
                      />
                      <div
                        className="absolute top-1 left-1 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: ref.color }}
                      >
                        {index + 1}
                      </div>
                    </motion.div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-[#1F1F2E]">{ref.name}</h4>
                      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                        <Badge variant="outline" className="text-xs border-[#E9D5FF] py-0">
                          <Users className="w-2.5 h-2.5 mr-0.5" />
                          {ref.subscribers}
                        </Badge>
                        <Badge variant="outline" className="text-xs border-[#E9D5FF] py-0">
                          {ref.started} 시작
                        </Badge>
                      </div>
                      <p className="text-xs text-[#6B7280] mt-1 line-clamp-2">{ref.description}</p>

                      {/* YouTube Link */}
                      <motion.a
                        href={ref.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.15 }}
                        className="inline-flex items-center gap-1 mt-1.5 text-xs font-medium hover:underline"
                        style={{ color: ref.color }}
                      >
                        <ExternalLink className="w-3 h-3" />
                        영상 보기
                      </motion.a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Right: Analysis */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex-1"
        >
          <Card className="border-[#E9D5FF] bg-white/80 backdrop-blur h-full flex flex-col">
            <CardHeader className="pb-2 pt-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Search className="w-4 h-4 text-[#10B981]" />
                레퍼런스 분석
              </CardTitle>
              <p className="text-xs text-[#6B7280]">두 레퍼런스 선정 이유</p>
            </CardHeader>
            <CardContent className="space-y-3 flex-1 overflow-auto py-2">
              {analysisPoints.map((point, index) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.2 }}
                  className="p-3 bg-[#F8F4FC] rounded-xl"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${point.color}20` }}
                    >
                      <point.icon className="w-3 h-3" style={{ color: point.color }} />
                    </div>
                    <h4 className="font-bold text-sm text-[#1F1F2E]">{point.title}</h4>
                  </div>

                  <div className="space-y-2 ml-8">
                    <p className="text-xs text-[#6B7280]">{point.description}</p>

                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.2 }}
                      className="p-2 bg-white rounded-lg border-l-4"
                      style={{ borderColor: point.color }}
                    >
                      <p className="text-xs text-[#6B7280] mb-0.5">적용 방안</p>
                      <p className="text-xs font-medium" style={{ color: point.color }}>
                        {point.application}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              ))}

              {/* Video Structure */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="p-3 bg-gradient-to-r from-[#FF6B9D]/10 to-[#A855F7]/10 rounded-xl"
              >
                <h4 className="font-bold text-sm text-[#1F1F2E] mb-2">영상 구성 요소</h4>
                <div className="flex gap-1.5 flex-wrap">
                  {[
                    "자극적 썸네일",
                    "용어 정의",
                    "탐구 과정",
                    "결론/마무리",
                  ].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1 + i * 0.1 }}
                    >
                      <Badge
                        className="text-white text-xs"
                        style={{
                          backgroundColor: i % 2 === 0 ? "#FF6B9D" : "#A855F7",
                        }}
                      >
                        {i + 1}. {item}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
