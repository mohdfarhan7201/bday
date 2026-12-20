"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import FloatingDecorations from "./FloatingDecorations";

const DAYS_IN_MONTH = {
  1: 31,
  2: 29, // allow Feb 29 for leap-year birthdays
  3: 31,
  4: 30,
  5: 31,
  6: 30,
  7: 31,
  8: 31,
  9: 30,
  10: 31,
  11: 30,
  12: 31,
};

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function LockIllustration({ unlocked }) {
  return (
    <motion.div
      className="mx-auto w-20 h-20 flex items-center justify-center animate-float-slow"
      animate={unlocked ? { scale: [1, 1.12, 1] } : {}}
      transition={{ duration: 0.6 }}
    >
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className="w-full h-full drop-shadow-sm"
        aria-hidden="true"
      >
        {/* Soft aura */}
        <circle cx="40" cy="44" r="30" fill="#F8DCE8" fillOpacity="0.65" />

        {/* Lock shackle */}
        <motion.path
          d="M27 36 V26 C27 18.8 32.8 13 40 13 C47.2 13 53 18.8 53 26 V36"
          stroke="#D8B77A"
          strokeWidth="3.8"
          strokeLinecap="round"
          initial={false}
          animate={
            unlocked
              ? { y: -7, rotate: -18, originX: "27px", originY: "36px" }
              : { y: 0, rotate: 0 }
          }
          transition={{ duration: 0.6, ease: "easeOut" }}
        />

        {/* Lock body */}
        <rect
          x="21"
          y="34"
          width="38"
          height="30"
          rx="9"
          fill="#FFF9F3"
          stroke="#9D627D"
          strokeWidth="2"
        />

        {/* Decorative inner frame */}
        <rect
          x="25"
          y="38"
          width="30"
          height="22"
          rx="6"
          fill="#F4BFD2"
          fillOpacity="0.28"
        />

        {/* Heart keyhole */}
        <path
          d="M40 54 C40 54 33 49.2 33 44.8 C33 42.6 34.8 41 36.8 41 C38.2 41 39.4 41.8 40 42.9 C40.6 41.8 41.8 41 43.2 41 C45.2 41 47 42.6 47 44.8 C47 49.2 40 54 40 54 Z"
          fill="#9D627D"
        />
      </svg>
    </motion.div>
  );
}

export default function BirthdayLock({ onUnlock }) {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [error, setError] = useState("");
  const [errorIndex, setErrorIndex] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (unlocked) return;

    const parsedDay = parseInt(day, 10);
    const parsedMonth = parseInt(month, 10);

    if (
      Number.isNaN(parsedMonth) ||
      parsedMonth < 1 ||
      parsedMonth > 12 ||
      Number.isNaN(parsedDay) ||
      parsedDay < 1 ||
      parsedDay > (DAYS_IN_MONTH[parsedMonth] || 31)
    ) {
      setError("Please enter a valid calendar day and month.");
      return;
    }

    if (
      parsedDay === birthdayConfig.birthday.day &&
      parsedMonth === birthdayConfig.birthday.month
    ) {
      setError("");
      setUnlocked(true);
      setTimeout(() => {
        onUnlock?.();
      }, 1350);
    } else {
      const messages = birthdayConfig.gate.errorMessages;
      setError(messages[errorIndex % messages.length]);
      setErrorIndex((prev) => prev + 1);
    }
  };

  return (
    <motion.section
      key="birthday-gate"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-[100dvh] w-full flex items-center justify-center px-4 sm:px-6 py-10 sm:py-12 bg-gradient-to-br from-[#F8DCE8] via-[#EEE8FA] to-[#FFF9F3] overflow-hidden"
    >
      {/* Ambient glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#F4BFD2]/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#DCD3F5]/55 blur-3xl"
        aria-hidden="true"
      />

      <FloatingDecorations
        sparkleBoost={unlocked}
        bloomFlowers={unlocked}
        showPetals={unlocked}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md glass-stationery rounded-3xl p-6 sm:p-9 md:p-10 text-center"
      >
        <LockIllustration unlocked={unlocked} />

        <p className="mt-4 text-xs uppercase tracking-[0.26em] text-[#9D627D] font-medium">
          {birthdayConfig.siteTitle}
        </p>

        <h1 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#4A2E3B] leading-snug">
          {birthdayConfig.gate.heading}
        </h1>

        <p className="mt-2.5 font-editorial italic text-lg sm:text-xl text-[#6E495A]">
          {birthdayConfig.gate.subtitle}
        </p>

        <p className="mt-4 text-sm text-[#6E495A]/90 font-medium">
          {birthdayConfig.gate.prompt}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div className="grid grid-cols-2 gap-3.5">
            <div className="text-left">
              <label
                htmlFor="bday-day"
                className="block text-[11px] uppercase tracking-[0.2em] text-[#9D627D] font-semibold mb-1.5 pl-1"
              >
                Day
              </label>
              <input
                id="bday-day"
                type="number"
                inputMode="numeric"
                min={1}
                max={31}
                placeholder="DD"
                value={day}
                onChange={(e) => {
                  setDay(e.target.value.slice(0, 2));
                  if (error) setError("");
                }}
                disabled={unlocked}
                className="w-full rounded-2xl bg-[#FFF9F3]/90 border border-[#F4BFD2] px-4 py-3 text-center text-lg font-medium text-[#4A2E3B] placeholder:text-[#9D627D]/45 focus:outline-none focus:ring-2 focus:ring-[#9D627D]/40 focus:border-[#9D627D] transition-all"
              />
            </div>

            <div className="text-left">
              <label
                htmlFor="bday-month"
                className="block text-[11px] uppercase tracking-[0.2em] text-[#9D627D] font-semibold mb-1.5 pl-1"
              >
                Month
              </label>
              <select
                id="bday-month"
                value={month}
                onChange={(e) => {
                  setMonth(e.target.value);
                  if (error) setError("");
                }}
                disabled={unlocked}
                className="w-full rounded-2xl bg-[#FFF9F3]/90 border border-[#F4BFD2] px-3 py-3 text-center text-base font-medium text-[#4A2E3B] focus:outline-none focus:ring-2 focus:ring-[#9D627D]/40 focus:border-[#9D627D] transition-all cursor-pointer"
              >
                <option value="">MM</option>
                {MONTH_NAMES.map((name, idx) => (
                  <option key={name} value={idx + 1}>
                    {String(idx + 1).padStart(2, "0")} · {name.slice(0, 3)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.p
                key={error}
                initial={{ opacity: 0, y: -6, x: 0 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  x: [0, -6, 6, -4, 4, 0],
                }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.4 }}
                role="alert"
                className="text-sm text-[#9D627D] font-medium bg-[#F8DCE8]/70 border border-[#F4BFD2] rounded-xl py-2 px-3"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            disabled={unlocked}
            whileHover={unlocked ? {} : { scale: 1.02 }}
            whileTap={unlocked ? {} : { scale: 0.98 }}
            className="w-full rounded-2xl py-3.5 px-6 bg-gradient-to-r from-[#9D627D] via-[#B47892] to-[#9D627D] text-[#FFF9F3] font-medium tracking-wide shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-80"
          >
            {unlocked ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Opening your world...</span>
              </>
            ) : (
              <span>{birthdayConfig.gate.buttonText}</span>
            )}
          </motion.button>
        </form>
      </motion.div>
    </motion.section>
  );
}
