"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import SectionTransition from "./SectionTransition";
import { BlossomSVG } from "./FloatingDecorations";

export default function BirthdayLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="letter"
      className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#EEE8FA]/60 via-[#FFF9F3] to-[#F8DCE8]/50 overflow-hidden"
    >
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <SectionTransition>
          <p className="text-xs uppercase tracking-[0.28em] text-[#9D627D] font-medium">
            {birthdayConfig.letter.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#4A2E3B]">
            {birthdayConfig.letter.heading}
          </h2>
        </SectionTransition>

        <div className="mt-14 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -12 }}
                transition={{ duration: 0.55 }}
                className="relative w-full max-w-md"
              >
                {/* 3D-styled Stationery Envelope */}
                <div
                  onClick={() => setIsOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setIsOpen(true);
                    }
                  }}
                  aria-label={birthdayConfig.letter.buttonText}
                  className="group relative mx-auto w-full aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#F8DCE8] via-[#FFF9F3] to-[#EEE8FA] border border-[#D8B77A]/45 shadow-[0_24px_60px_-15px_rgba(157,98,125,0.28)] cursor-pointer overflow-hidden transition-transform duration-500 hover:-translate-y-1.5"
                >
                  {/* Envelope flap triangle */}
                  <div
                    className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#F4BFD2]/65 to-[#F8DCE8]/50 border-b border-[#D8B77A]/35 transition-transform duration-500 origin-top group-hover:scale-y-95"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    }}
                  />

                  {/* Diagonal fold lines */}
                  <svg
                    viewBox="0 0 400 300"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="0"
                      y1="300"
                      x2="165"
                      y2="135"
                      stroke="#D8B77A"
                      strokeOpacity="0.35"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="400"
                      y1="300"
                      x2="235"
                      y2="135"
                      stroke="#D8B77A"
                      strokeOpacity="0.35"
                      strokeWidth="1.2"
                    />
                  </svg>

                  {/* Floral corner accent */}
                  <BlossomSVG
                    className="absolute bottom-3 left-3 w-12 h-12 opacity-80"
                    petalColor="#F4BFD2"
                  />
                  <BlossomSVG
                    className="absolute top-3 right-3 w-10 h-10 opacity-75"
                    petalColor="#DCD3F5"
                  />

                  {/* Wax Seal */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-[#B5728E] to-[#8C4D69] border-2 border-[#D8B77A]/70 shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="font-display italic text-xl text-[#FFF9F3]">
                      A
                    </span>
                  </div>

                  <p className="absolute bottom-4 inset-x-0 text-center font-handwritten text-xl text-[#6E495A]">
                    For {birthdayConfig.friendName}
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-8 inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 bg-gradient-to-r from-[#9D627D] to-[#B67A95] text-[#FFF9F3] font-medium shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <MailOpen className="w-4 h-4" />
                  <span>{birthdayConfig.letter.buttonText}</span>
                </motion.button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-2xl bg-[#FFF9F3] rounded-2xl p-7 sm:p-12 text-left border border-[#D8B77A]/40 shadow-[0_28px_70px_-15px_rgba(157,98,125,0.22)] paper-texture"
              >
                <div className="flex items-center justify-between border-b border-[#F4BFD2]/60 pb-4 mb-6">
                  <span className="font-handwritten text-2xl sm:text-3xl text-[#9D627D]">
                    {birthdayConfig.letter.salutation}
                  </span>
                  <BlossomSVG className="w-9 h-9" petalColor="#F4BFD2" />
                </div>

                <div className="space-y-4">
                  {birthdayConfig.letter.paragraphs.map((line, index) => (
                    <motion.p
                      key={index}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.65,
                        delay: prefersReducedMotion ? 0 : 0.22 + index * 0.16,
                      }}
                      className="font-editorial text-lg sm:text-[21px] text-[#4A2E3B] leading-relaxed"
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                <motion.p
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay:
                      prefersReducedMotion
                        ? 0
                        : 0.3 + birthdayConfig.letter.paragraphs.length * 0.16,
                  }}
                  className="mt-8 pt-4 border-t border-[#F4BFD2]/50 font-handwritten text-2xl sm:text-3xl text-[#9D627D]"
                >
                  {birthdayConfig.letter.closing}
                </motion.p>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
