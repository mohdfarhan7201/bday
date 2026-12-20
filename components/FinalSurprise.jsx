"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import FloatingDecorations, { BlossomSVG } from "./FloatingDecorations";
import SectionTransition from "./SectionTransition";

export default function FinalSurprise({ onReplay }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer
      id="final"
      className="relative min-h-[85vh] flex flex-col items-center justify-center px-5 py-24 bg-gradient-to-b from-[#F8DCE8]/55 via-[#EEE8FA]/80 to-[#F8DCE8] overflow-hidden text-center"
    >
      <FloatingDecorations variant="final" showPetals={true} />

      <div className="relative z-10 max-w-2xl mx-auto">
        <SectionTransition>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-10 bg-[#D8B77A]/70" />
            <BlossomSVG className="w-9 h-9" petalColor="#DCD3F5" />
            <span className="h-px w-10 bg-[#D8B77A]/70" />
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#4A2E3B] leading-tight">
            {birthdayConfig.final.heading}
          </h2>

          <p className="mt-6 font-editorial italic text-xl sm:text-2xl text-[#6E495A] leading-relaxed">
            {birthdayConfig.final.supportingMessage}
          </p>

          <div className="mt-10 space-y-1">
            <p className="font-handwritten text-2xl sm:text-3xl text-[#9D627D]">
              {birthdayConfig.final.signatureLine1}
            </p>
            <p className="font-handwritten text-3xl sm:text-4xl text-[#4A2E3B]">
              {birthdayConfig.final.signatureLine2}
            </p>
          </div>

          <motion.div
            whileHover={prefersReducedMotion ? {} : { scale: 1.04 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
            className="mt-12 inline-block"
          >
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 glass-stationery text-[#4A2E3B] font-medium hover:bg-[#FFF9F3] transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#9D627D]" />
              <span>{birthdayConfig.final.replayButtonText}</span>
            </button>
          </motion.div>
        </SectionTransition>
      </div>
    </footer>
  );
}
