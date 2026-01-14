"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TrendingUp, Users, Upload, Handshake, Send, Megaphone, ArrowUp } from "lucide-react";

const progressData = {
  jan7: { invited: 50, confirmed: 18, uploaded: 10 },
  jan13: { invited: 71, confirmed: 30, uploaded: 16 },
};

// 조회수 기준으로 정렬된 데이터 (views = 기존 followers 컬럼)
const influencerRanking = [
  { views: "2317", likes: "?", shares: "?", saves: "1", comments: "3", upload: "2026/01/13", id: "withskyee", name: "Skyler Lee" },
  { views: "1877", likes: "?", shares: "0", saves: "2", comments: "2", upload: "2025/12/25", id: "ddcollect.zip", name: "디디의취향제zip" },
  { views: "5596", likes: "98", shares: "66", saves: "6", comments: "4", upload: "2025/01/02", id: "gaedoongee", name: "개둥이" },
  { views: "666", likes: "16", shares: "15", saves: "3", comments: "0", upload: "2025/12/17", id: "soydotcom", name: "soyzzing" },
  { views: "6270", likes: "278", shares: "1571", saves: "5", comments: "10", upload: "2026/01/02", id: "bini_anidb", name: "DABI" },
  { views: "1459", likes: "?", shares: "?", saves: "2", comments: "3", upload: "2026/01/13", id: "kiddoya_nolja", name: "키도야놀자" },
  { views: "3.4만", likes: "1922", shares: "1233", saves: "12", comments: "69", upload: "2025/12/23", id: "haboozak", name: "하부작" },
  { views: "522", likes: "12", shares: "13", saves: "2", comments: "1", upload: "2026/01/13", id: "goraniragoyo", name: "고라니라고요" },
  { views: "5115", likes: "248", shares: "101", saves: "2", comments: "6", upload: "2026/01/09", id: "mywishfullife_0221", name: "위시한 내 인생" },
  { views: "4.6만", likes: "1922", shares: "1642", saves: "18", comments: "100", upload: "2026/01/01", id: "mui_onlylife", name: "무이지로의길인생" },
  { views: "12.5만", likes: "5272", shares: "3877", saves: "13", comments: "203", upload: "2026/01/10", id: "jeong_guru", name: "정구루" },
  { views: "19.5만", likes: "4861", shares: "8614", saves: "35", comments: "199", upload: "2025/12/21", id: "mingjikim_107", name: "밍작킴" },
  { views: "2999", likes: "72", shares: "46", saves: "2", comments: "1", upload: "2025/12/31", id: "heyseonhwa", name: "heyseonhwa" },
  { views: "5077", likes: "89", shares: "44", saves: "7", comments: "5", upload: "2026/01/06", id: "seo.labu_drawer", name: "서라부" },
  { views: "2193", likes: "66", shares: "11", saves: "14", comments: "1", upload: "2026/01/09", id: "jjeong_gu__", name: "JJEONG E" },
];

// 조회수 순위 (1등~4등)
const rankingIds: Record<string, { rank: number; emoji: string; color: string }> = {
  "mingjikim_107": { rank: 1, emoji: "🥇", color: "#FFD700" },  // 19.5만 - 1등
  "jeong_guru": { rank: 2, emoji: "🥈", color: "#C0C0C0" },     // 12.5만 - 2등
  "mui_onlylife": { rank: 3, emoji: "🥉", color: "#CD7F32" },   // 4.6만 - 3등
  "haboozak": { rank: 4, emoji: "4️⃣", color: "#A855F7" },       // 3.4만 - 4등
};

export default function InfluencerViralSlide() {
  const increase = {
    invited: progressData.jan13.invited - progressData.jan7.invited,
    confirmed: progressData.jan13.confirmed - progressData.jan7.confirmed,
    uploaded: progressData.jan13.uploaded - progressData.jan7.uploaded,
  };

  const percentIncrease = {
    invited: Math.round((increase.invited / progressData.jan7.invited) * 100),
    confirmed: Math.round((increase.confirmed / progressData.jan7.confirmed) * 100),
    uploaded: Math.round((increase.uploaded / progressData.jan7.uploaded) * 100),
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-4"
      >
        <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] flex items-center justify-center">
          <Megaphone className="w-5 h-5 text-[#A855F7]" />
        </div>
        <h2 className="text-2xl font-bold text-[#1F1F2E]">[2] 마케팅팀 - A. 뿌리는덕질 진행 상황</h2>
        <Badge className="bg-[#A855F7] text-white ml-2">A-1</Badge>
      </motion.div>

      <div className="flex gap-4 flex-1 min-h-0">
        {/* Left: Progress Stats */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="w-1/3 flex flex-col gap-3"
        >
          <Card className="border-[#E9D5FF] bg-white/80 backdrop-blur">
            <CardHeader className="pb-2 pt-3">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#10B981]" />
                인플루언서 바이럴 마케팅
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Date comparison header */}
              <div className="flex items-center justify-between p-2 bg-gradient-to-r from-[#F8F4FC] to-[#FFE4EC] rounded-lg">
                <div className="text-center flex-1">
                  <p className="text-xs text-[#6B7280]">1월 7일</p>
                </div>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <ArrowUp className="w-4 h-4 text-[#10B981] rotate-90" />
                </motion.div>
                <div className="text-center flex-1">
                  <p className="text-xs font-bold text-[#FF6B9D]">1월 13일</p>
                </div>
              </div>

              {/* Stats with enhanced comparison visualization */}
              {[
                { label: "초청", icon: Send, old: progressData.jan7.invited, new: progressData.jan13.invited, increase: increase.invited, percent: percentIncrease.invited, color: "#FF6B9D" },
                { label: "협업 확정", icon: Handshake, old: progressData.jan7.confirmed, new: progressData.jan13.confirmed, increase: increase.confirmed, percent: percentIncrease.confirmed, color: "#A855F7" },
                { label: "업로드 완료", icon: Upload, old: progressData.jan7.uploaded, new: progressData.jan13.uploaded, increase: increase.uploaded, percent: percentIncrease.uploaded, color: "#10B981" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="p-3 bg-[#F8F4FC] rounded-xl"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                    <span className="text-sm font-medium text-[#1F1F2E]">{stat.label}</span>
                  </div>

                  {/* Visual comparison bar */}
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#6B7280]">{stat.old}건</span>
                        <span className="font-bold" style={{ color: stat.color }}>{stat.new}건</span>
                      </div>
                      <div className="h-2 bg-[#E9D5FF] rounded-full overflow-hidden relative">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(stat.old / stat.new) * 100}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                          className="h-full bg-[#D1D5DB] rounded-full absolute"
                        />
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                          className="h-full rounded-full absolute"
                          style={{ backgroundColor: stat.color }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Increase badges */}
                  <div className="flex gap-2">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                    >
                      <Badge className="bg-[#D1FAE5] text-[#10B981] text-xs">
                        +{stat.increase}건
                      </Badge>
                    </motion.div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.9 + index * 0.1, type: "spring" }}
                    >
                      <Badge className="text-white text-xs" style={{ backgroundColor: stat.color }}>
                        +{stat.percent}%
                      </Badge>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Right: Influencer Ranking Table */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex-1"
        >
          <Card className="border-[#E9D5FF] bg-white/80 backdrop-blur h-full flex flex-col">
            <CardHeader className="pb-2 pt-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="w-4 h-4 text-[#FF6B9D]" />
                인플루언서 바이럴 순위
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow className="text-xs">
                    <TableHead className="w-[60px] py-2">조회수</TableHead>
                    <TableHead className="w-[50px] py-2">좋아요</TableHead>
                    <TableHead className="w-[50px] py-2">공유</TableHead>
                    <TableHead className="w-[40px] py-2">저장</TableHead>
                    <TableHead className="w-[40px] py-2">댓글</TableHead>
                    <TableHead className="w-[80px] py-2">업로드</TableHead>
                    <TableHead className="py-2">ID</TableHead>
                    <TableHead className="py-2">이름</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {influencerRanking.map((inf, index) => {
                    const rankInfo = rankingIds[inf.id];
                    const isRanked = !!rankInfo;
                    const isFirst = rankInfo?.rank === 1;

                    return (
                      <motion.tr
                        key={inf.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{
                          opacity: 1,
                          x: 0,
                          backgroundColor: isFirst ? ["#FFE4EC", "#F3E8FF", "#FFE4EC"] : isRanked ? "#FEF9FF" : "transparent"
                        }}
                        transition={{
                          delay: 0.5 + index * 0.03,
                          backgroundColor: isFirst ? { repeat: Infinity, duration: 2 } : {}
                        }}
                        className={`text-xs transition-colors ${isRanked ? "font-semibold" : "hover:bg-[#F8F4FC]"}`}
                      >
                        <TableCell className={`py-1.5 font-semibold ${isRanked ? "text-[#FF6B9D]" : "text-[#A855F7]"}`}>
                          {isRanked && (
                            <motion.span
                              animate={isFirst ? { scale: [1, 1.2, 1] } : {}}
                              transition={isFirst ? { repeat: Infinity, duration: 1.5 } : {}}
                              className="inline-block mr-1"
                            >
                              {rankInfo.emoji}
                            </motion.span>
                          )}
                          {inf.views}
                        </TableCell>
                        <TableCell className="py-1.5">{inf.likes}</TableCell>
                        <TableCell className="py-1.5">{inf.shares}</TableCell>
                        <TableCell className="py-1.5">{inf.saves}</TableCell>
                        <TableCell className="py-1.5">{inf.comments}</TableCell>
                        <TableCell className="py-1.5 text-[#6B7280]">{inf.upload}</TableCell>
                        <TableCell className={`py-1.5 ${isRanked ? "text-[#FF6B9D] font-bold" : "text-[#FF6B9D]"}`}>
                          @{inf.id}
                        </TableCell>
                        <TableCell className={`py-1.5 ${isRanked ? "text-[#A855F7]" : "font-medium"}`}>
                          {inf.name}
                        </TableCell>
                      </motion.tr>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
