import { useEffect, useState } from "react";

export default function BirthdayCard() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className={`relative transition-all duration-1000
        flex items-center justify-center min-h-screen px-4
        sm:block sm:min-h-0 sm:px-0
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      `}
    >
      {/* 🎂 Card */}
      <div className="relative bg-white/20 backdrop-blur-xl rounded-[2.5rem] p-10 text-center border border-white/30 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
        {/* 🌈 Animated Border */}
        <div className="absolute inset-0 rounded-[2.5rem] animated-border pointer-events-none" />

        {/* 🎉 Heading */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg glow-text">
          🎉 Happy Birthday Sathuuu 🎉
        </h1>

        {/* 💖 Subheading */}
        <h2 className="text-2xl md:text-3xl mt-6">
          My{" "}
          <span className="font-bold text-yellow-300 shimmer-text">
            Dear Best Friend 💖
          </span>
        </h2>

        {/* ✨ Main Message */}
        <p className="mt-6 text-lg md:text-xl leading-relaxed text-white/90">
          Wishing you endless happiness, success, and smiles on your special
          day! 🎂✨ May every dream you wish for come true 🌈
        </p>

        {/* 🌟 NEW: Highlight Message */}
        <p className="mt-4 text-base md:text-lg text-white/80">
          Thank you for being the reason behind so many smiles and unforgettable
          memories 💫
        </p>

        {/* 🎁 NEW: Wishes Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-white">
          <div className="bg-white/10 rounded-xl p-4">
            🎯 <span className="font-semibold">Success</span>
            <p className="text-sm mt-1">
              May all your goals turn into achievements.
            </p>
          </div>

          <div className="bg-white/10 rounded-xl p-4">
            ❤️ <span className="font-semibold">Happiness</span>
            <p className="text-sm mt-1">May joy follow you wherever you go.</p>
          </div>

          <div className="bg-white/10 rounded-xl p-4">
            🌈 <span className="font-semibold">Health</span>
            <p className="text-sm mt-1">
              Stay strong, positive, and energetic always.
            </p>
          </div>

          <div className="bg-white/10 rounded-xl p-4">
            ✨ <span className="font-semibold">Dreams</span>
            <p className="text-sm mt-1">
              Never stop dreaming big and believing in yourself.
            </p>
          </div>
        </div>

        {/* 📅 Date Badge */}
        <div className="mt-10 inline-block px-6 py-2 rounded-full bg-yellow-400/90 text-black font-bold shadow-lg">
          📅 27th January
        </div>
      </div>
    </section>
  );
}
