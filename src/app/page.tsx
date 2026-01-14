"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import SlideWrapper from "@/components/slides/SlideWrapper";
import TitleSlide from "@/components/slides/TitleSlide";
import BirthdayTeamSlide from "@/components/slides/BirthdayTeamSlide";
import InfluencerViralSlide from "@/components/slides/InfluencerViralSlide";
import DiffuserReservationSlide from "@/components/slides/DiffuserReservationSlide";
import ReferenceSlide from "@/components/slides/ReferenceSlide";
import OperationPlanSlide from "@/components/slides/OperationPlanSlide";
import EndSlide from "@/components/slides/EndSlide";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { id: 0, component: TitleSlide, title: "표지" },
  { id: 1, component: BirthdayTeamSlide, title: "생일이벤트 팀" },
  { id: 2, component: InfluencerViralSlide, title: "인플루언서 바이럴" },
  { id: 3, component: DiffuserReservationSlide, title: "디퓨저 예약 현황" },
  { id: 4, component: ReferenceSlide, title: "레퍼런스 분석" },
  { id: 5, component: OperationPlanSlide, title: "운영 구성" },
  { id: 6, component: EndSlide, title: "끝" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        goToNext();
      } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
        e.preventDefault();
        goToPrev();
      } else if (e.key === "Home") {
        e.preventDefault();
        setCurrentSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrentSlide(slides.length - 1);
      } else if (e.key >= "1" && e.key <= "9") {
        const slideNum = parseInt(e.key) - 1;
        if (slideNum < slides.length) {
          setCurrentSlide(slideNum);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev]);

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="slide-container relative">
      <AnimatePresence mode="wait">
        <SlideWrapper
          key={currentSlide}
          slideNumber={currentSlide}
          totalSlides={slides.length}
        >
          <CurrentSlideComponent />
        </SlideWrapper>
      </AnimatePresence>

      {/* Navigation buttons */}
      <button
        onClick={goToPrev}
        disabled={currentSlide === 0}
        className={`absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur shadow-lg flex items-center justify-center transition-all hover:scale-110 ${
          currentSlide === 0 ? "opacity-30 cursor-not-allowed" : "opacity-70 hover:opacity-100"
        }`}
      >
        <ChevronLeft className="w-6 h-6 text-[#A855F7]" />
      </button>

      <button
        onClick={goToNext}
        disabled={currentSlide === slides.length - 1}
        className={`absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur shadow-lg flex items-center justify-center transition-all hover:scale-110 ${
          currentSlide === slides.length - 1 ? "opacity-30 cursor-not-allowed" : "opacity-70 hover:opacity-100"
        }`}
      >
        <ChevronRight className="w-6 h-6 text-[#A855F7]" />
      </button>

      {/* Slide menu */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2 bg-white/80 backdrop-blur rounded-full px-4 py-2 shadow-lg">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            className={`px-3 py-1 rounded-full text-sm transition-all ${
              currentSlide === index
                ? "bg-[#FF6B9D] text-white"
                : "text-[#6B7280] hover:bg-[#F3E8FF]"
            }`}
          >
            {slide.title}
          </button>
        ))}
      </div>
    </div>
  );
}
