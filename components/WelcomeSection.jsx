"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import FloatingDecorations, { BlossomSVG } from "./FloatingDecorations";

export default function WelcomeSection({ onEnter }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 36, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out", delay: 0.15 }
      );
      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", delay: 0.45 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 18;
    const y = (e.clientY / innerHeight - 0.5) * 18;
    setParallax({ x, y });
  };

  const handleEnterClick = () => {
    const storyEl = document.getElementById("story");
    if (storyEl) {
      storyEl.scrollIntoView({ behavior: "smooth" });
    }
    onEnter?.();
  };

  return (
    <section
      ref={sectionRef}
      id="welcome"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 py-16 sm:py-20 bg-gradient-to-b from-[#F8DCE8]/75 via-[#EEE8FA]/70 to-[#FFF9F3] overflow-hidden"
    >
      {/* Background atmospheric shapes with subtle parallax */}
      <motion.div
        animate={{ x: parallax.x, y: parallax.y }}
        transition={{ type: "spring", stiffness: 60, damping: 20 }}
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] md:w-[560px] md:h-[560px] rounded-full bg-gradient-to-tr from-[#F4BFD2]/35 via-[#DCD3F5]/35 to-[#FFF9F3]/20 blur-3xl"
        aria-hidden="true"
      />

      <FloatingDecorations showPetals={true} />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Floral crest above heading */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mx-auto mb-5 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#D8B77A]" />
          <BlossomSVG className="w-10 h-10" petalColor="#F4BFD2" />
          <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#D8B77A]" />
        </motion.div>

        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#9D627D] font-medium mb-4">
          {birthdayConfig.siteTitle}
        </p>

        {/* Main Heading framed with subtle botanical accents */}
        <div className="relative inline-block">
          <BlossomSVG
            className="hidden sm:block absolute -left-14 -top-6 w-12 h-12 opacity-75"
            petalColor="#DCD3F5"
          />
          <BlossomSVG
            className="hidden sm:block absolute -right-14 -bottom-4 w-12 h-12 opacity-75"
            petalColor="#F4BFD2"
          />
          <h1
            ref={headingRef}
            className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold text-[#4A2E3B] leading-[1.12] tracking-tight"
          >
            {birthdayConfig.welcome.heading}
          </h1>
        </div>

        <p
          ref={subRef}
          className="mt-6 font-editorial italic text-xl sm:text-2xl md:text-3xl text-[#6E495A] max-w-2xl mx-auto leading-relaxed"
        >
          {birthdayConfig.welcome.subheading}
        </p>

        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-10"
        >
          <motion.button
            type="button"
            onClick={handleEnterClick}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 rounded-full px-8 py-4 bg-gradient-to-r from-[#9D627D] to-[#B67A95] text-[#FFF9F3] font-medium tracking-wide shadow-lg shadow-[#9D627D]/20 hover:shadow-xl transition-all cursor-pointer"
          >
            <span>{birthdayConfig.welcome.ctaText}</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
