"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw, Send } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import FloatingDecorations, { BlossomSVG } from "./FloatingDecorations";

gsap.registerPlugin(ScrollTrigger);

export default function FinalSurprise({ onReplay }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [giftMessage, setGiftMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".final-gsap",
        { opacity: 0, y: 34, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          stagger: 0.16,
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

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    const trimmed = giftMessage.trim();
    if (!trimmed) {
      setError("Write a little gift or birthday wish first ♡");
      return;
    }

    setError("");
    const phone = birthdayConfig.giftWish.whatsappNumber.replace(/\D/g, "");
    const formattedPhone = phone.length === 10 ? `91${phone}` : phone;
    const text = encodeURIComponent(
      `Hey! 💗 Here's my birthday gift wish from "A Little World for Aditi":\n\n${trimmed}`
    );
    const url = `https://wa.me/${formattedPhone}?text=${text}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <footer
      ref={sectionRef}
      id="final"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-4 sm:px-6 pt-16 sm:pt-24 pb-28 sm:pb-24 bg-gradient-to-b from-[#F8DCE8]/55 via-[#EEE8FA]/80 to-[#F8DCE8] overflow-hidden text-center"
    >
      <FloatingDecorations variant="final" showPetals={true} />

      <div className="relative z-10 w-full max-w-2xl mx-auto space-y-16">
        {/* Interactive Gift Wish -> WhatsApp Card */}
        <div className="final-gsap glass-stationery rounded-3xl p-7 sm:p-10 text-center border border-[#D8B77A]/45">
          <p className="text-xs uppercase tracking-[0.28em] text-[#9D627D] font-medium">
            {birthdayConfig.giftWish.eyebrow}
          </p>
          <h3 className="mt-2.5 font-display text-2xl sm:text-4xl font-semibold text-[#4A2E3B]">
            {birthdayConfig.giftWish.heading}
          </h3>
          <p className="mt-2.5 font-editorial italic text-lg sm:text-xl text-[#6E495A]">
            {birthdayConfig.giftWish.subtitle}
          </p>

          <form onSubmit={handleSendWhatsApp} className="mt-6 space-y-4">
            <label htmlFor="gift-wish-input" className="sr-only">
              {birthdayConfig.giftWish.heading}
            </label>
            <textarea
              id="gift-wish-input"
              rows={3}
              value={giftMessage}
              onChange={(e) => {
                setGiftMessage(e.target.value);
                if (error) setError("");
                if (sent) setSent(false);
              }}
              placeholder={birthdayConfig.giftWish.placeholder}
              className="w-full rounded-2xl bg-[#FFF9F3]/90 border border-[#F4BFD2] px-4 py-3.5 text-sm sm:text-base text-[#4A2E3B] placeholder:text-[#9D627D]/50 focus:outline-none focus:ring-2 focus:ring-[#9D627D]/40 focus:border-[#9D627D] transition-all resize-none"
            />

            {error && (
              <p role="alert" className="text-sm text-[#9D627D] font-medium">
                {error}
              </p>
            )}

            {sent && (
              <p className="text-sm text-[#6E495A] font-medium bg-[#F8DCE8]/70 rounded-xl py-2 px-3">
                Opening WhatsApp with your gift wish! 💗
              </p>
            )}

            <motion.button
              type="submit"
              whileHover={prefersReducedMotion ? {} : { scale: 1.03, y: -1 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-6 sm:px-7 py-3.5 bg-gradient-to-r from-[#9D627D] to-[#B67A95] text-[#FFF9F3] text-sm sm:text-base font-medium shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{birthdayConfig.giftWish.buttonText}</span>
            </motion.button>
          </form>
        </div>

        {/* Final Goodbye */}
        <div>
          <div className="final-gsap flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-10 bg-[#D8B77A]/70" />
            <BlossomSVG className="w-9 h-9" petalColor="#DCD3F5" />
            <span className="h-px w-10 bg-[#D8B77A]/70" />
          </div>

          <h2 className="final-gsap font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#4A2E3B] leading-tight">
            {birthdayConfig.final.heading}
          </h2>

          <p className="final-gsap mt-6 font-editorial italic text-xl sm:text-2xl text-[#6E495A] leading-relaxed">
            {birthdayConfig.final.supportingMessage}
          </p>

          <div className="final-gsap mt-10 space-y-1">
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
            className="final-gsap mt-12 inline-block"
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
        </div>
      </div>
    </footer>
  );
}
