"use client";

import { motion, useReducedMotion } from "framer-motion";

function ButterflySVG({ className = "", color = "#9D627D", accent = "#DCD3F5" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left wings */}
      <motion.path
        d="M31 32 C22 14, 6 12, 8 28 C10 38, 22 38, 31 34 Z"
        fill={accent}
        fillOpacity="0.82"
        stroke={color}
        strokeWidth="1.2"
        animate={{ scaleX: [1, 0.72, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "32px 32px" }}
      />
      <motion.path
        d="M31 34 C22 38, 12 48, 18 54 C24 58, 30 46, 31 36 Z"
        fill="#F4BFD2"
        fillOpacity="0.78"
        stroke={color}
        strokeWidth="1.2"
        animate={{ scaleX: [1, 0.72, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "32px 32px" }}
      />
      {/* Right wings */}
      <motion.path
        d="M33 32 C42 14, 58 12, 56 28 C54 38, 42 38, 33 34 Z"
        fill={accent}
        fillOpacity="0.82"
        stroke={color}
        strokeWidth="1.2"
        animate={{ scaleX: [1, 0.72, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "32px 32px" }}
      />
      <motion.path
        d="M33 34 C42 38, 52 48, 46 54 C40 58, 34 46, 33 36 Z"
        fill="#F4BFD2"
        fillOpacity="0.78"
        stroke={color}
        strokeWidth="1.2"
        animate={{ scaleX: [1, 0.72, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "32px 32px" }}
      />
      {/* Body & antennae */}
      <line x1="32" y1="22" x2="32" y2="44" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M32 23 C29 17, 26 16, 25 17" stroke={color} strokeWidth="1" strokeLinecap="round" />
      <path d="M32 23 C35 17, 38 16, 39 17" stroke={color} strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function BlossomSVG({
  className = "",
  petalColor = "#F4BFD2",
  centerColor = "#D8B77A",
  bloomed = false,
}) {
  return (
    <motion.svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-hidden="true"
      animate={bloomed ? { scale: [1, 1.25, 1.12], rotate: [0, 12, 6] } : {}}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="40"
          cy="22"
          rx="11"
          ry="17"
          fill={petalColor}
          fillOpacity="0.82"
          stroke="#9D627D"
          strokeOpacity="0.28"
          strokeWidth="1"
          transform={`rotate(${angle} 40 40)`}
        />
      ))}
      <circle cx="40" cy="40" r="7.5" fill={centerColor} fillOpacity="0.9" />
      <circle cx="40" cy="40" r="3.5" fill="#FFF9F3" fillOpacity="0.85" />
    </motion.svg>
  );
}

const STARS = [
  { id: 1, top: "10%", left: "12%", size: 10, delay: 0 },
  { id: 2, top: "18%", left: "82%", size: 14, delay: 0.8 },
  { id: 3, top: "34%", left: "8%", size: 8, delay: 1.4 },
  { id: 4, top: "48%", left: "90%", size: 12, delay: 0.4 },
  { id: 5, top: "68%", left: "14%", size: 11, delay: 1.9 },
  { id: 6, top: "78%", left: "84%", size: 9, delay: 1.1 },
  { id: 7, top: "24%", left: "46%", size: 8, delay: 2.2 },
  { id: 8, top: "88%", left: "38%", size: 12, delay: 0.6 },
];

const PETALS = [
  { id: 1, left: "8%", delay: 0, duration: 12, size: 14, color: "#F4BFD2" },
  { id: 2, left: "22%", delay: 2.5, duration: 14, size: 11, color: "#DCD3F5" },
  { id: 3, left: "38%", delay: 1.2, duration: 11, size: 13, color: "#F8DCE8" },
  { id: 4, left: "56%", delay: 4.1, duration: 15, size: 12, color: "#F4BFD2" },
  { id: 5, left: "74%", delay: 0.8, duration: 13, size: 15, color: "#DCD3F5" },
  { id: 6, left: "89%", delay: 3.3, duration: 12.5, size: 11, color: "#F8DCE8" },
];

export default function FloatingDecorations({
  variant = "ambient",
  sparkleBoost = false,
  bloomFlowers = false,
  showPetals = false,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Glowing stars */}
      {STARS.map((star) => (
        <motion.div
          key={star.id}
          style={{ top: star.top, left: star.left }}
          className="absolute"
          animate={
            prefersReducedMotion
              ? {}
              : {
                  opacity: sparkleBoost ? [0.4, 1, 0.4] : [0.2, 0.8, 0.2],
                  scale: sparkleBoost ? [0.9, 1.45, 0.9] : [0.85, 1.15, 0.85],
                }
          }
          transition={{
            duration: sparkleBoost ? 1.4 : 3.2,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            width={star.size}
            height={star.size}
            viewBox="0 0 24 24"
            fill="#D8B77A"
          >
            <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
          </svg>
        </motion.div>
      ))}

      {/* Corner & floating blossoms */}
      <motion.div
        className="absolute -top-4 left-4 md:left-12 w-20 h-20 md:w-28 md:h-28 opacity-75"
        animate={
          prefersReducedMotion
            ? {}
            : { y: [0, -10, 0], rotate: [0, 6, 0] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <BlossomSVG petalColor="#F4BFD2" bloomed={bloomFlowers} />
      </motion.div>

      <motion.div
        className="absolute top-16 -right-4 md:right-10 w-16 h-16 md:w-24 md:h-24 opacity-70"
        animate={
          prefersReducedMotion
            ? {}
            : { y: [0, 12, 0], rotate: [0, -8, 0] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <BlossomSVG petalColor="#DCD3F5" bloomed={bloomFlowers} />
      </motion.div>

      <motion.div
        className="hidden sm:block absolute bottom-12 left-8 md:left-16 w-16 h-16 md:w-20 md:h-20 opacity-65"
        animate={
          prefersReducedMotion
            ? {}
            : { y: [0, -8, 0], rotate: [0, 10, 0] }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <BlossomSVG petalColor="#F8DCE8" bloomed={bloomFlowers} />
      </motion.div>

      {/* Butterflies */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="absolute top-[18%] left-[12%] md:left-[18%] w-10 h-10 md:w-12 md:h-12 opacity-80"
            animate={{
              x: [0, 26, -12, 0],
              y: [0, -20, -8, 0],
              rotate: [-6, 8, -4, -6],
            }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          >
            <ButterflySVG accent="#DCD3F5" color="#9D627D" />
          </motion.div>

          <motion.div
            className="absolute bottom-[20%] right-[10%] md:right-[16%] w-9 h-9 md:w-11 md:h-11 opacity-75"
            animate={{
              x: [0, -24, 14, 0],
              y: [0, -18, 10, 0],
              rotate: [6, -8, 4, 6],
            }}
            transition={{
              duration: 13,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          >
            <ButterflySVG accent="#F8DCE8" color="#9D627D" />
          </motion.div>
        </>
      )}

      {/* Optional falling petals for Welcome & Final screens */}
      {showPetals &&
        !prefersReducedMotion &&
        PETALS.map((petal) => (
          <div
            key={petal.id}
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.35,
              backgroundColor: petal.color,
              animation: `petalFall ${petal.duration}s linear ${petal.delay}s infinite`,
            }}
            className="absolute -top-6 rounded-tl-full rounded-br-full opacity-0 shadow-xs"
          />
        ))}

      {variant === "final" && !prefersReducedMotion && (
        <motion.div
          className="absolute top-[42%] right-[22%] w-10 h-10 opacity-75"
          animate={{
            x: [0, -30, 10, 0],
            y: [0, -25, 8, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <ButterflySVG accent="#EEE8FA" color="#9D627D" />
        </motion.div>
      )}
    </div>
  );
}
