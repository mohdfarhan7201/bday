"use client";

import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { birthdayConfig } from "@/config/birthday";

export default function MusicPlayer({ shouldStart = false }) {
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const chimeIntervalRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [showControls, setShowControls] = useState(false);
  const [useFallbackChime, setUseFallbackChime] = useState(false);

  // Stop Web Audio fallback chime
  const stopChime = () => {
    if (chimeIntervalRef.current) {
      clearInterval(chimeIntervalRef.current);
      chimeIntervalRef.current = null;
    }
  };

  // Gentle music-box fallback when birthday-music.mp3 is not yet placed
  const startChime = (vol) => {
    stopChime();
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    // Soft dreamy pentatonic notes (C5, E5, G5, B5, A5, G5)
    const notes = [523.25, 659.25, 783.99, 987.77, 880.0, 783.99, 659.25, 587.33];
    let step = 0;

    const playNote = () => {
      if (!audioCtxRef.current) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[step % notes.length];
      step += 1;

      const now = ctx.currentTime;
      const peak = Math.max(0.01, vol * 0.08);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.45);
    };

    playNote();
    chimeIntervalRef.current = setInterval(playNote, 950);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopChime();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const startPlayback = async () => {
    const audio = audioRef.current;
    if (audio && !useFallbackChime) {
      try {
        audio.volume = volume;
        await audio.play();
        setIsPlaying(true);
        return;
      } catch {
        // File missing or blocked — fall back to gentle chime
        setUseFallbackChime(true);
        startChime(volume);
        setIsPlaying(true);
        return;
      }
    }
    startChime(volume);
    setIsPlaying(true);
  };

  const pausePlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopChime();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  };

  // Start only after explicit user unlock/trigger if requested
  useEffect(() => {
    if (!shouldStart || isPlaying) return;
    let cancelled = false;
    const timer = setTimeout(() => {
      if (!cancelled) {
        startPlayback();
      }
    }, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldStart]);

  const handleVolumeChange = (e) => {
    const nextVol = parseFloat(e.target.value);
    setVolume(nextVol);
    if (audioRef.current) {
      audioRef.current.volume = nextVol;
    }
    if (isPlaying && useFallbackChime) {
      startChime(nextVol);
    }
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2">
      <audio
        ref={audioRef}
        src={birthdayConfig.music.src}
        loop
        preload="none"
        onError={() => setUseFallbackChime(true)}
      />

      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="glass-stationery rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg"
          >
            <button
              type="button"
              onClick={() =>
                handleVolumeChange({
                  target: { value: volume === 0 ? "0.55" : "0" },
                })
              }
              aria-label={volume === 0 ? "Unmute music" : "Mute music"}
              className="text-[#9D627D] hover:text-[#4A2E3B] transition-colors cursor-pointer"
            >
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              aria-label="Music volume"
              className="w-24 accent-[#9D627D] cursor-pointer"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="glass-stationery rounded-full p-1.5 pl-3 pr-2 flex items-center gap-2.5 shadow-md">
        <button
          type="button"
          onClick={() => setShowControls((prev) => !prev)}
          aria-label="Toggle volume controls"
          className="flex items-center gap-2 text-xs font-medium text-[#4A2E3B] hover:text-[#9D627D] transition-colors cursor-pointer"
        >
          <Music className="w-3.5 h-3.5 text-[#9D627D]" />
          <span className="hidden sm:inline">
            {isPlaying ? "Playing" : "Paused"}
          </span>
          {isPlaying && (
            <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
              <span className="w-0.5 h-full bg-[#9D627D] rounded-full animate-music-bar-1" />
              <span className="w-0.5 h-full bg-[#D8B77A] rounded-full animate-music-bar-2" />
              <span className="w-0.5 h-full bg-[#9D627D] rounded-full animate-music-bar-3" />
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause background music" : "Play background music"}
          className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F4BFD2] to-[#DCD3F5] text-[#4A2E3B] flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5 ml-0.5" />
          )}
        </button>
      </div>
    </div>
  );
}
