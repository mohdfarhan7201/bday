"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BirthdayLock from "@/components/BirthdayLock";
import WelcomeSection from "@/components/WelcomeSection";
import StorySection from "@/components/StorySection";
import BirthdayGallery from "@/components/BirthdayGallery";
import BirthdayLetter from "@/components/BirthdayLetter";
import BirthdayCake from "@/components/BirthdayCake";
import GiftSection from "@/components/GiftSection";
import FinalSurprise from "@/components/FinalSurprise";
import MusicPlayer from "@/components/MusicPlayer";

export default function HomePage() {
  const [unlocked, setUnlocked] = useState(false);
  const [musicTriggered, setMusicTriggered] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);

  const handleUnlock = () => {
    setUnlocked(true);
    setMusicTriggered(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const handleReplay = () => {
    setUnlocked(false);
    setSessionKey((prev) => prev + 1);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <main className="relative min-h-screen w-full bg-[#FFF9F3] overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <BirthdayLock key={`gate-${sessionKey}`} onUnlock={handleUnlock} />
        ) : (
          <motion.div
            key={`world-${sessionKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <WelcomeSection onEnter={() => setMusicTriggered(true)} />
            <StorySection />
            <BirthdayGallery />
            <BirthdayLetter />
            <BirthdayCake />
            <GiftSection />
            <FinalSurprise onReplay={handleReplay} />
          </motion.div>
        )}
      </AnimatePresence>

      <MusicPlayer shouldStart={musicTriggered} />
    </main>
  );
}
