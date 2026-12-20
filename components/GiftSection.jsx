"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Gift } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import SectionTransition from "./SectionTransition";
import { BlossomSVG } from "./FloatingDecorations";
import Confetti from "./Confetti";

gsap.registerPlugin(ScrollTrigger);

const FLORAL_BURST = [
  { id: 1, x: -110, y: -70, color: "#F4BFD2", delay: 0 },
  { id: 2, x: 110, y: -75, color: "#DCD3F5", delay: 0.06 },
  { id: 3, x: -140, y: 10, color: "#F8DCE8", delay: 0.12 },
  { id: 4, x: 140, y: 15, color: "#F4BFD2", delay: 0.1 },
  { id: 5, x: -65, y: -115, color: "#DCD3F5", delay: 0.08 },
  { id: 6, x: 65, y: -115, color: "#F8DCE8", delay: 0.14 },
];

export default function GiftSection() {
  const [opened, setOpened] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gift-gsap",
        { opacity: 0, y: 28, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="gift"
      className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#EEE8FA]/60 via-[#FFF9F3] to-[#F8DCE8]/55 overflow-hidden"
    >
      <Confetti active={opened} duration={3600} />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <SectionTransition>
          <p className="text-xs uppercase tracking-[0.28em] text-[#9D627D] font-medium">
            {birthdayConfig.gift.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#4A2E3B]">
            {birthdayConfig.gift.heading}
          </h2>
        </SectionTransition>

        <div className="gift-gsap relative mt-14 min-h-[260px] flex flex-col items-center justify-center">
          {/* Floral explosion when opened */}
          {opened &&
            !prefersReducedMotion &&
            FLORAL_BURST.map((b) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, scale: 0.2, x: 0, y: 0 }}
                animate={{ opacity: [0, 1, 0.85], scale: [0.3, 1.15, 1], x: b.x, y: b.y }}
                transition={{ duration: 1.1, delay: b.delay, ease: "easeOut" }}
                className="pointer-events-none absolute w-12 h-12"
              >
                <BlossomSVG petalColor={b.color} bloomed={true} />
              </motion.div>
            ))}

          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="wrapped-gift"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
              >
                {/* Illustrated Gift Box */}
                <motion.button
                  type="button"
                  onClick={() => setOpened(true)}
                  animate={prefersReducedMotion ? {} : { y: [0, -7, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={prefersReducedMotion ? {} : { y: -10, rotate: [-2, 2, -2, 0], scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={birthdayConfig.gift.buttonText}
                  className="relative w-44 h-44 flex items-center justify-center cursor-pointer focus:outline-none"
                >
                  <svg viewBox="0 0 180 180" fill="none" className="w-full h-full drop-shadow-lg">
                    {/* Ribbon bow */}
                    <path
                      d="M90 48 C72 24, 48 34, 62 50 C70 58, 86 52, 90 48 Z"
                      fill="#D8B77A"
                    />
                    <path
                      d="M90 48 C108 24, 132 34, 118 50 C110 58, 94 52, 90 48 Z"
                      fill="#D8B77A"
                    />
                    {/* Lid */}
                    <rect
                      x="26"
                      y="48"
                      width="128"
                      height="26"
                      rx="8"
                      fill="#F4BFD2"
                      stroke="#9D627D"
                      strokeOpacity="0.3"
                      strokeWidth="1.5"
                    />
                    {/* Box body */}
                    <rect
                      x="34"
                      y="74"
                      width="112"
                      height="82"
                      rx="10"
                      fill="#F8DCE8"
                      stroke="#9D627D"
                      strokeOpacity="0.3"
                      strokeWidth="1.5"
                    />
                    {/* Vertical ribbon */}
                    <rect x="81" y="48" width="18" height="108" fill="#D8B77A" fillOpacity="0.85" />
                    {/* Horizontal ribbon */}
                    <rect x="34" y="106" width="112" height="16" fill="#D8B77A" fillOpacity="0.55" />
                  </svg>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => setOpened(true)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="mt-6 inline-flex items-center gap-2.5 rounded-full px-8 py-4 bg-gradient-to-r from-[#9D627D] to-[#B67A95] text-[#FFF9F3] font-medium shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                  <Gift className="w-4 h-4" />
                  <span>{birthdayConfig.gift.buttonText}</span>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="gift-message"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="glass-stationery rounded-3xl p-8 sm:p-12 max-w-2xl mx-auto border border-[#D8B77A]/50"
              >
                <BlossomSVG className="w-12 h-12 mx-auto mb-4" petalColor="#F4BFD2" bloomed={true} />
                <p className="font-editorial italic text-2xl sm:text-3xl text-[#4A2E3B] leading-relaxed">
                  &ldquo;{birthdayConfig.gift.finalMessage}&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
