import { useState, useRef, useEffect } from "react";

import BirthdayCard from "../components/BirthdayCard";
import Wishes from "../components/Wishes";
import PhotoGallery from "../components/PhotoGallery";
import Footer from "../components/Footer";
import ConfettiEffect from "../components/ConfettiEffect";
import MusicPlayer from "../components/MusicPlayer";
import FlipCard from "../components/FlipCard";
import FireworksEffect from "../components/FireworksEffect";
import BlowCandle from "../components/BlowCandle";
import FriendshipJourney from "../components/FriendshipJourney";
import Section from "../components/Layout/Section";
import ThankYou from "../components/Thankyou";

export default function Home() {
  const [showFireworks, setShowFireworks] = useState(false);
  const [showConfetti, setShowConfetti] = useState(true); // ⭐ default ON

  const fireworksAudioRef = useRef(null);
  const fireworksTimeoutRef = useRef(null);

  const handleBlow = () => {
    // 🎆 Start fireworks
    setShowFireworks(true);

    // ❌ Stop confetti
    setShowConfetti(false);

    // 🔊 Play fireworks sound
    if (fireworksAudioRef.current) {
      fireworksAudioRef.current.currentTime = 0;
      fireworksAudioRef.current.play().catch(() => {});
    }

    // ⏱️ Stop fireworks after 20 seconds
    fireworksTimeoutRef.current = setTimeout(() => {
      setShowFireworks(false);
      setShowConfetti(true); // ✅ Restart confetti
    }, 20000);
  };

  // 🛑 Stop sound when fireworks stop
  useEffect(() => {
    if (!showFireworks && fireworksAudioRef.current) {
      fireworksAudioRef.current.pause();
      fireworksAudioRef.current.currentTime = 0;
    }
  }, [showFireworks]);

  // 🧹 Cleanup
  useEffect(() => {
    return () => {
      if (fireworksTimeoutRef.current) {
        clearTimeout(fireworksTimeoutRef.current);
      }
      fireworksAudioRef.current?.pause();
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* 🔊 Fireworks Audio */}
      <audio
        ref={fireworksAudioRef}
        src="/sounds/fireworks.mp3"
        preload="auto"
      />

      {/* 🎊 Confetti (controlled) */}
      {showConfetti && <ConfettiEffect />}

      {/* 🎆 Fireworks */}
      {showFireworks && <FireworksEffect />}

      {/* 🌌 MAIN CONTENT */}
      <div className="relative z-10 flex flex-col gap-28 ">
        <Section fullHeight>
          <BirthdayCard />
        </Section>

        <Section fullHeight>
          <FriendshipJourney />
        </Section>

        <Section>
          <PhotoGallery />
        </Section>

        <Section fullHeight>
          <BlowCandle onBlow={handleBlow} />
        </Section>

        <Section>
          <Wishes />
        </Section>

        <Section>
          <FlipCard />
        </Section>

        <Section>
          <ThankYou />
        </Section>
      </div>

      {/* <MusicPlayer /> */}
      <Footer />
    </div>
  );
}
