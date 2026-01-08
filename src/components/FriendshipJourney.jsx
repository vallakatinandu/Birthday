import { useEffect, useState } from "react";

export default function FriendshipJourney() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className={`relative min-h-screen flex items-center justify-center px-4 transition-all duration-1000
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
    >
      <div className="relative max-w-6xl w-full">
        {/* 🌈 Soft background glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-pink-400/20 via-purple-400/20 to-blue-400/20 blur-3xl rounded-full" />

        {/* 💎 Glass Card */}
        <div className="bg-white/20 backdrop-blur-xl rounded-[2.5rem] p-6 sm:p-10 border border-white/30 shadow-[0_30px_80px_rgba(0,0,0,0.35)] text-white">
          {/* 🌟 Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-8">
            🌸 Our Friendship Journey 🌸
          </h1>

          {/* 📝 Content */}
          <div className="space-y-6 text-base sm:text-lg leading-relaxed text-white/90">
            <p>
              It all started in college — two strangers, two different worlds,
              but somehow the same classroom brought us together 🎓.
              What began as simple conversations slowly turned into something
              much deeper — a friendship that time only made stronger.
            </p>

            <p>
              Over these <span className="font-semibold text-yellow-300">5 years</span>,
              we didn’t just attend lectures or write exams —
              we shared dreams, stress, laughter, silence, and endless memories.
              From last-bench talks to canteen discussions,
              every moment became a chapter in our story.
            </p>

            <p>
              We fought. A lot 😅  
              Sometimes over silly things, sometimes over misunderstandings.
              There were days we stopped talking,
              days we thought this friendship might end.
              But somehow, we always found our way back.
            </p>

            <p>
              During tough times — exams, pressure, life struggles —
              we stood by each other in our own imperfect ways.
              Even when words failed, presence mattered.
              That’s when I realized —
              real friendship isn’t about perfection,
              it’s about staying even when it’s hard 💪.
            </p>

            <p>
              Today, when I look back,
              I don’t just see a best friend —
              I see a journey, growth, maturity,
              and a bond that survived time, ego, distance, and fights.
            </p>

            <p className="font-semibold text-pink-300 text-center">
              You are not just my best friend —  
              you are a part of my life story 💖
            </p>
          </div>

          {/* ✨ Footer Line */}
          <div className="mt-10 text-center text-sm sm:text-base text-white/80 italic">
            — From a best friend who’s grateful for every moment 🌼
          </div>
        </div>
      </div>
    </section>
  );
}
