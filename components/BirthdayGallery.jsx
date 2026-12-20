"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import SectionTransition from "./SectionTransition";
import { BlossomSVG } from "./FloatingDecorations";

const ASPECT_CLASSES = {
  tall: "aspect-[3/4]",
  wide: "aspect-[16/10]",
  square: "aspect-square",
};

function PolaroidCard({ photo, index, onOpen }) {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(index)}
      initial={
        prefersReducedMotion
          ? {}
          : { opacity: 0, y: 34, scale: 0.96, rotate: photo.rotation }
      }
      whileInView={
        prefersReducedMotion
          ? {}
          : { opacity: 1, y: 0, scale: 1, rotate: photo.rotation }
      }
      viewport={{ once: true, amount: 0.12 }}
      whileHover={
        prefersReducedMotion
          ? {}
          : {
              y: -10,
              rotate: 0,
              scale: 1.025,
              transition: { type: "spring", stiffness: 260, damping: 18 },
            }
      }
      whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
      transition={{ duration: 0.75, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`View photo: ${photo.caption}`}
      className="break-inside-avoid mb-7 sm:mb-8 group relative w-full text-left bg-[#FFF9F3] p-3 pb-5 sm:p-4 sm:pb-6 rounded-sm shadow-[0_16px_38px_-14px_rgba(74,46,59,0.24)] hover:shadow-[0_24px_48px_-12px_rgba(157,98,125,0.34)] border border-[#F4BFD2]/55 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#9D627D] transition-shadow duration-300"
    >
      {/* Decorative washi tape */}
      <span
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#F4BFD2]/70 backdrop-blur-xs rotate-[-2deg] rounded-[2px] shadow-2xs z-10"
      />

      <div
        className={`relative w-full overflow-hidden bg-gradient-to-br from-[#F8DCE8] to-[#EEE8FA] ${
          ASPECT_CLASSES[photo.size] || "aspect-[4/5]"
        }`}
      >
        {!imgError ? (
          <img
            src={photo.src}
            alt={photo.caption}
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
            <BlossomSVG className="w-12 h-12 opacity-80" petalColor="#F4BFD2" />
            <p className="mt-2 font-editorial italic text-sm text-[#9D627D]">
              {photo.date}
            </p>
          </div>
        )}

        {/* Subtle glossy sheen on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        <div className="absolute inset-0 bg-[#4A2E3B]/0 group-hover:bg-[#4A2E3B]/10 transition-colors flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 rounded-full bg-[#FFF9F3]/90 p-2.5 text-[#9D627D] shadow-md">
            <ZoomIn className="w-4 h-4" />
          </span>
        </div>
      </div>

      <div className="mt-3.5 px-1 flex items-baseline justify-between gap-2">
        <p className="font-handwritten text-xl sm:text-2xl text-[#4A2E3B] leading-tight">
          {photo.caption}
        </p>
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#9D627D]/75 shrink-0">
          {photo.date}
        </span>
      </div>
    </motion.button>
  );
}

export default function BirthdayGallery() {
  const photos = birthdayConfig.gallery.photos;
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = () => setSelectedIndex(null);

  const showPrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const showNext = () => {
    setSelectedIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFF9F3] via-[#F8DCE8]/45 to-[#EEE8FA]/60 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionTransition className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-[#9D627D] font-medium">
            {birthdayConfig.gallery.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#4A2E3B]">
            {birthdayConfig.gallery.heading}
          </h2>
          <p className="mt-3 font-editorial italic text-lg sm:text-xl md:text-2xl text-[#6E495A]">
            {birthdayConfig.gallery.subtitle}
          </p>
        </SectionTransition>

        {/* Organic Masonry Scrapbook */}
        <div className="mt-10 sm:mt-14 columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-7 lg:gap-8">
          {photos.map((photo, index) => (
            <PolaroidCard
              key={photo.id}
              photo={photo}
              index={index}
              onOpen={setSelectedIndex}
            />
          ))}
        </div>
      </div>

      {/* Smooth Image Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            className="fixed inset-0 z-50 bg-[#2C1922]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-[#FFF9F3]/90 text-[#4A2E3B] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="hidden sm:flex absolute left-6 w-11 h-11 rounded-full bg-[#FFF9F3]/90 text-[#4A2E3B] items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-[#FFF9F3] p-4 sm:p-5 rounded-md shadow-2xl"
            >
              <div className="relative w-full max-h-[68vh] flex items-center justify-center bg-[#F8DCE8]/30 overflow-hidden rounded-xs">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 px-1">
                <div>
                  <p className="font-handwritten text-2xl sm:text-3xl text-[#4A2E3B]">
                    {activePhoto.caption}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9D627D]">
                    {activePhoto.date} · {selectedIndex + 1} / {photos.length}
                  </p>
                </div>

                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="w-9 h-9 rounded-full bg-[#F8DCE8] text-[#4A2E3B] flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="w-9 h-9 rounded-full bg-[#F8DCE8] text-[#4A2E3B] flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="hidden sm:flex absolute right-6 w-11 h-11 rounded-full bg-[#FFF9F3]/90 text-[#4A2E3B] items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
