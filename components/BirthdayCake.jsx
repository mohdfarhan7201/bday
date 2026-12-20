"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import SectionTransition from "./SectionTransition";
import Confetti from "./Confetti";

gsap.registerPlugin(ScrollTrigger);

function Candle({ x, blownOut }) {
  return (
    <g transform={`translate(${x}, 40)`}>
      {/* Candle stick */}
      <rect
        x="-4"
        y="16"
        width="8"
        height="34"
        rx="3"
        fill="#FFF9F3"
        stroke="#D8B77A"
        strokeWidth="1.2"
      />
      {/* Diagonal stripe */}
      <line x1="-3" y1="24" x2="3" y2="30" stroke="#F4BFD2" strokeWidth="2" />
      <line x1="-3" y1="36" x2="3" y2="42" stroke="#DCD3F5" strokeWidth="2" />
      {/* Wick */}
      <line x1="0" y1="11" x2="0" y2="16" stroke="#4A2E3B" strokeWidth="1.5" />

      {/* Flame or gentle rising smoke wisp */}
      {!blownOut ? (
        <g className="animate-flame">
          <ellipse cx="0" cy="4" rx="8" ry="11" fill="#D8B77A" fillOpacity="0.28" />
          <path
            d="M0 -5 C4 1, 5 7, 0 11 C-5 7, -4 1, 0 -5 Z"
            fill="#F6B951"
          />
          <path
            d="M0 1 C2 4, 2.5 7, 0 9.5 C-2.5 7, -2 4, 0 1 Z"
            fill="#FFF3C4"
          />
        </g>
      ) : (
        <motion.path
          d="M0 10 C-4 2, 4 -4, 0 -14"
          stroke="#9D627D"
          strokeOpacity="0.38"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ opacity: 0.7, y: 0, scale: 0.8 }}
          animate={{ opacity: 0, y: -16, scale: 1.25 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        />
      )}
    </g>
  );
}

export default function BirthdayCake() {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const cakeRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || !cakeRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cakeRef.current,
        { y: 24, opacity: 0.85 },
        {
          y: -12,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: cakeRef.current,
            start: "top 85%",
            end: "bottom 25%",
            scrub: 0.8,
          },
        }
      );
    }, cakeRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleBlowCandles = () => {
    if (candlesBlown) return;
    setCandlesBlown(true);
  };

  return (
    <section
      id="cake"
      className={`relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 transition-colors duration-1000 overflow-hidden ${
        candlesBlown
          ? "bg-gradient-to-b from-[#F8DCE8]/70 via-[#EEE8FA]/80 to-[#FFF9F3]"
          : "bg-gradient-to-b from-[#F8DCE8]/50 via-[#FFF9F3] to-[#EEE8FA]/60"
      }`}
    >
      <Confetti active={candlesBlown} />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <SectionTransition>
          <p className="text-xs uppercase tracking-[0.28em] text-[#9D627D] font-medium">
            {birthdayConfig.cake.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#4A2E3B]">
            {birthdayConfig.cake.heading}
          </h2>
          <p className="mt-3 font-editorial italic text-xl text-[#6E495A]">
            {birthdayConfig.cake.instruction}
          </p>
        </SectionTransition>

        {/* Illustrated Layered Floral Cake */}
        <motion.div
          ref={cakeRef}
          initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.94 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mt-8 sm:mt-10 mx-auto max-w-[280px] sm:max-w-sm md:max-w-md"
        >
          <svg
            viewBox="0 0 320 260"
            fill="none"
            className="w-full h-auto drop-shadow-[0_22px_36px_rgba(157,98,125,0.2)]"
            aria-label="Birthday cake with glowing candles"
          >
            {/* Soft warm candlelight glow */}
            {!candlesBlown && (
              <ellipse
                cx="160"
                cy="62"
                rx="95"
                ry="42"
                fill="#F6D38A"
                fillOpacity="0.22"
              />
            )}

            {/* Candles */}
            <Candle x={120} blownOut={candlesBlown} />
            <Candle x={160} blownOut={candlesBlown} />
            <Candle x={200} blownOut={candlesBlown} />

            {/* Top Cake Layer (Lavender) */}
            <rect
              x="92"
              y="88"
              width="136"
              height="48"
              rx="14"
              fill="#DCD3F5"
              stroke="#9D627D"
              strokeOpacity="0.25"
              strokeWidth="1.5"
            />
            {/* Top Cream Icing Drips */}
            <path
              d="M92 98 C92 90, 102 88, 110 88 H210 C218 88, 228 90, 228 98 V108 C220 115, 212 104, 204 111 C196 118, 188 104, 180 110 C172 117, 164 104, 156 111 C148 118, 140 105, 132 111 C124 117, 116 105, 108 111 C100 116, 92 108, 92 108 Z"
              fill="#FFF9F3"
            />

            {/* Bottom Cake Layer (Blush Pink) */}
            <rect
              x="62"
              y="134"
              width="196"
              height="68"
              rx="18"
              fill="#F4BFD2"
              stroke="#9D627D"
              strokeOpacity="0.25"
              strokeWidth="1.5"
            />
            {/* Bottom Cream Icing Drips */}
            <path
              d="M62 146 C62 138, 72 134, 82 134 H238 C248 134, 258 138, 258 146 V156 C248 164, 238 151, 228 159 C218 167, 208 151, 198 159 C188 167, 178 151, 168 159 C158 167, 148 152, 138 159 C128 166, 118 151, 108 159 C98 166, 88 152, 78 159 C68 165, 62 156, 62 156 Z"
              fill="#FFF9F3"
            />

            {/* Floral accents on cake */}
            <circle cx="96" cy="178" r="7" fill="#F8DCE8" stroke="#9D627D" strokeOpacity="0.3" />
            <circle cx="96" cy="178" r="2.5" fill="#D8B77A" />
            <circle cx="160" cy="180" r="8" fill="#EEE8FA" stroke="#9D627D" strokeOpacity="0.3" />
            <circle cx="160" cy="180" r="3" fill="#D8B77A" />
            <circle cx="224" cy="178" r="7" fill="#F8DCE8" stroke="#9D627D" strokeOpacity="0.3" />
            <circle cx="224" cy="178" r="2.5" fill="#D8B77A" />

            {/* Cake Stand */}
            <ellipse cx="160" cy="206" rx="118" ry="12" fill="#FFF9F3" stroke="#D8B77A" strokeWidth="1.5" />
            <path d="M138 217 L130 238 H190 L182 217 Z" fill="#F8DCE8" stroke="#D8B77A" strokeWidth="1.5" />
            <ellipse cx="160" cy="239" rx="44" ry="7" fill="#FFF9F3" stroke="#D8B77A" strokeWidth="1.5" />
          </svg>
        </motion.div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {!candlesBlown ? (
              <motion.button
                key="blow-btn"
                type="button"
                onClick={handleBlowCandles}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                exit={{ opacity: 0, y: -10 }}
                className="inline-flex items-center gap-2.5 rounded-full px-8 py-4 bg-gradient-to-r from-[#9D627D] to-[#B67A95] text-[#FFF9F3] font-medium shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{birthdayConfig.cake.buttonText}</span>
              </motion.button>
            ) : (
              <motion.div
                key="wish-revealed"
                initial={{ opacity: 0, y: 18, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="glass-stationery rounded-3xl p-7 sm:p-9 max-w-xl mx-auto"
              >
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A2E3B]">
                  {birthdayConfig.cake.wishHeadline}
                </h3>
                <p className="mt-3 font-editorial italic text-xl text-[#6E495A]">
                  {birthdayConfig.cake.wishSubtext}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
