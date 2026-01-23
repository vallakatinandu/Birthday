import { useEffect, useState } from "react";

export default function BirthdayStoryCard() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className={`relative min-h-screen  flex items-center justify-center px-4 py-16
        transition-all duration-1000
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      `}
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-blue-500/20 blur-3xl" />

      {/* Main Card */}
      <div className="relative max-w-4xl w-full mx-auto bg-white/20 backdrop-blur-xl rounded-[2.8rem] p-8 md:p-14 text-center border border-white/30 shadow-[0_40px_100px_rgba(0,0,0,0.4)]">

        {/* Animated Border */}
        <div className="absolute inset-0 rounded-[2.8rem] animated-border pointer-events-none" />

        {/* Header */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-md">
          Happy Birthday Sathuuu 🎉
        </h1>

        <h2 className="text-xl sm:text-2xl md:text-3xl mt-4 text-white/90">
          My{" "}
          <span className="font-semibold text-yellow-300 shimmer-text">
            dearest best friend 🤍
          </span>
        </h2>

        {/* Intro */}
        <div className="mt-10 space-y-5">
          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
            Today is more than just a birthday.
            <br />
            It’s a reminder of how special your presence is in my life.
          </p>

          <p className="text-base md:text-lg text-white/80 leading-relaxed">
            You have this beautiful way of making people feel understood, safe,
            and genuinely valued. Your smile comforts, your words heal,
            and your heart carries a kindness that never goes unnoticed.
          </p>

          <p className="text-base md:text-lg text-white/80 leading-relaxed">
            Through every laugh, every late-night conversation,
            every quiet moment — you’ve been constant.
            And that means more to me than you’ll ever know 🤍
          </p>
        </div>

        {/* Divider */}
        <div className="mt-12 h-px w-32 mx-auto bg-white/30 rounded-full" />

        {/* Why Special */}
        <div className="mt-12 bg-white/10 rounded-2xl p-8 text-left">
          <h3 className="text-2xl font-semibold text-white mb-5 text-center">
            🌸 Why You’re So Special
          </h3>

          <ul className="space-y-4 text-white/85 text-base leading-relaxed">
            <li>✨ You listen — not just to reply, but to understand.</li>
            <li>✨ You bring calm even in chaotic moments.</li>
            <li>✨ You love deeply, honestly, and without conditions.</li>
            <li>✨ You show strength in ways that inspire others quietly.</li>
          </ul>
        </div>

        {/* Memory Lane */}
        <div className="mt-14">
          <h3 className="text-2xl font-semibold text-white mb-6">
            💭 Little Moments, Big Meaning
          </h3>

          <p className="text-white/80 text-base md:text-lg leading-relaxed">
            It’s not just the big memories that matter.
            It’s the small ones — random laughs, shared silence,
            silly jokes, deep talks, and moments that didn’t need
            to be photographed to be remembered.
          </p>

          <p className="mt-4 text-white/80 text-base md:text-lg leading-relaxed">
            Those moments live quietly in my heart,
            and I carry them with so much gratitude 🤍
          </p>
        </div>

        {/* Wishes */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            {
              icon: "🌱",
              title: "Growth",
              text: "May you keep becoming the person you’re proud of, one step at a time.",
            },
            {
              icon: "🕊️",
              title: "Peace",
              text: "May your mind feel lighter and your heart feel safe, always.",
            },
            {
              icon: "🌟",
              title: "Confidence",
              text: "May you always remember how powerful and worthy you truly are.",
            },
            {
              icon: "💖",
              title: "Love",
              text: "May love find you in gentle, unexpected, and beautiful ways.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white/10 hover:bg-white/15 hover:-translate-y-1 transition-all duration-300 rounded-xl p-6 text-left"
            >
              <div className="text-xl font-semibold text-white flex items-center gap-2">
                {item.icon} {item.title}
              </div>
              <p className="mt-3 text-white/80 text-sm leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Final Message */}
        <div className="mt-16 space-y-5">
          <p className="text-lg md:text-xl text-white leading-relaxed">
            No matter where life takes us,
            I hope you always remember this —
          </p>

          <p className="text-lg md:text-xl font-medium text-yellow-200">
            You are deeply loved. You matter more than you realize.
          </p>

          <p className="text-base md:text-lg text-white/80 leading-relaxed">
            Happy Birthday, Sathuuu.
            <br />
            Thank you for being you,
            and thank you for being in my life 🤍
          </p>
        </div>

        {/* Date Badge */}
        <div className="mt-10 inline-block px-7 py-2.5 rounded-full bg-yellow-400/90 text-black font-semibold shadow-lg">
          27th January 🎂
        </div>

      </div>
    </section>
  );
}
