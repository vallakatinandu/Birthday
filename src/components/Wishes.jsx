import { Typewriter } from "react-simple-typewriter";
import { useState } from "react";

export default function Wishes() {
  const [showExtra, setShowExtra] = useState(false);

  return (
    <section className="mt-24 flex justify-center px-4 w-full overflow-x-hidden">
      <div className="relative max-w-3xl w-full">
        {/* 🌌 Soft Night Glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-indigo-500/20 blur-3xl rounded-full" />

        {/* ✨ Floating Sparkles */}
        <span className="wish-sparkle left-4 top-6">✨</span>
        <span className="wish-sparkle right-6 top-12">💖</span>
        <span className="wish-sparkle left-10 bottom-10">🎂</span>

        {/* 💎 Glass Card */}
        <div className="relative bg-white/10 backdrop-blur-2xl rounded-[2.5rem] p-6 sm:p-10 shadow-[0_40px_100px_rgba(0,0,0,0.6)] border border-white/20 text-center overflow-hidden text-white">
          {/* 💖 Heading */}
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-8 wish-heading">
            💖 From My Heart 💖
          </h3>

          {/* 📝 Typewriter */}
          <p className="text-lg sm:text-xl md:text-2xl leading-relaxed font-medium min-h-[130px]">
            <Typewriter
              words={[
                "You are not just my friend, you are my family ❤️",
                "Thank you for every memory, every laugh, and every late talk 😊",
                "We fought, we misunderstood, but we never gave up on each other 🌈",
                "Happy Birthday once again 🎂🎉 You truly mean a lot to me 💖",
              ]}
              loop={0}
              cursor
              cursorStyle="❘"
              typeSpeed={55}
              deleteSpeed={35}
              delaySpeed={2400}
              onLoopDone={() => setShowExtra(true)}
            />
          </p>

          {/* ⏳ Emotion Dots */}
          {/* <div className="mt-8 flex justify-center gap-3">
            <span className="wish-dot" />
            <span className="wish-dot delay-200" />
            <span className="wish-dot delay-400" />
          </div> */}

          {/* 🌙 Divider */}
          <div className=" flex justify-center text-white/40 text-xl">
            ✦ ✦ ✦
          </div>

          {/* 💌 EXTRA FEELINGS (Appears After Typing) */}
          {showExtra && (
            <div className="space-y-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed animate-fadeIn">
              <p>
                These years taught me something important —
                friendship isn’t about talking every day,
                it’s about understanding even in silence.
              </p>

              <p>
                I’ve seen you grow, struggle, smile, and become stronger.
                And honestly, I’m proud of the person you are becoming.
                Not everyone says it, but you deserve to hear it 💫
              </p>

              <p className="font-semibold text-pink-300">
                No matter where life takes us,
                this bond will always remain special 💖
              </p>
            </div>
          )}

          {/* 💌 Footer */}
          <p className="mt-8 text-sm sm:text-base text-white/70 italic">
            — Not just birthday wishes, but a lifetime of friendship 🌙
          </p>
        </div>
      </div>
    </section>
  );
}
