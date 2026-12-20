"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { birthdayConfig } from "@/config/birthday";
import { BlossomSVG } from "./FloatingDecorations";

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".story-reveal",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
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

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#FFF9F3] paper-texture overflow-hidden"
    >
      {/* Soft pastel watercolor blobs */}
      <div
        className="pointer-events-none absolute top-16 -left-24 w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#F8DCE8]/55 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 -right-24 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#EEE8FA]/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center story-reveal">
          <p className="text-xs uppercase tracking-[0.28em] text-[#9D627D] font-medium">
            {birthdayConfig.story.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#4A2E3B]">
            {birthdayConfig.story.heading}
          </h2>
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#D8B77A]/60" />
            <BlossomSVG className="w-7 h-7" petalColor="#DCD3F5" />
            <span className="h-px w-12 bg-[#D8B77A]/60" />
          </div>
        </div>

        {/* Editorial stationery layout: stacked on mobile, 3-col cards on tablet, 2-pane on desktop */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {birthdayConfig.story.paragraphs.map((text, idx) => (
              <p
                key={idx}
                className={`story-reveal ${
                  idx === 0
                    ? "font-editorial italic text-xl sm:text-2xl md:text-[26px] text-[#4A2E3B] leading-relaxed"
                    : "text-base sm:text-[17px] text-[#6E495A] leading-relaxed font-light"
                }`}
              >
                {text}
              </p>
            ))}
          </div>

          <aside className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {birthdayConfig.story.highlights.map((item, idx) => (
              <div
                key={item.label}
                className="story-reveal glass-stationery rounded-2xl p-5 border-l-2 border-l-[#D8B77A]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-medium text-[#4A2E3B]">
                    {item.label}
                  </span>
                  <span className="text-xs font-editorial italic text-[#9D627D]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#6E495A]/90">{item.note}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
