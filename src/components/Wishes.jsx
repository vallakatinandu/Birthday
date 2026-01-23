import { Typewriter } from "react-simple-typewriter";
import { useState } from "react";

export default function Wishes() {
  const [showExtra, setShowExtra] = useState(false);

  return (
    <section className=" flex justify-center px-4 w-full overflow-x-hidden">
      <div className="relative max-w-3xl w-full">
        {/* 🌌 Soft Night Glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-indigo-500/20 blur-3xl rounded-full" />

        {/* ✨ Floating Sparkles */}
        <span className="wish-sparkle left-4 top-6">✨</span>
        <span className="wish-sparkle right-6 top-12">💖</span>
        <span className="wish-sparkle left-10 bottom-10">🎂</span>

        {/* 💎 Glass Card */}
        <div className="relative bg-white/10 backdrop-blur-2xl rounded-[2.5rem] p-6 sm:p-10 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.6)] border border-white/20 text-center overflow-hidden text-white">

          {/* 💖 Heading */}
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-10 wish-heading">
            💖 From My Heart 💖
          </h3>

          {/* 📝 Typewriter */}
          <p className="text-lg sm:text-xl md:text-2xl leading-relaxed font-medium min-h-[150px]">
            <Typewriter
              words={[
                "You are not just my friend — you are my chosen family ❤️",
                "Thank you for every memory, every laugh, and every late-night talk 😊",
                "We fought, misunderstood each other, and still chose to stay 🌈",
                "Happy Birthday once again 🎂🎉 You truly mean more to me than words can say 💖",
              ]}
              loop={0}
              cursor
              cursorStyle="❘"
              typeSpeed={55}
              deleteSpeed={35}
              delaySpeed={2600}
              onLoopDone={() => setShowExtra(true)}
            />
          </p>

          {/* 🌙 Divider */}
          <div className="mt-8 flex justify-center text-white/40 text-xl">
            ✦ ✦ ✦
          </div>

          {/* 💌 EXTRA FEELINGS */}
          {showExtra && (
            <div className="mt-8 space-y-6 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed animate-fadeIn">
              <p>
                These years taught me something important —
                friendship isn’t about talking every single day.
                It’s about understanding even in silence,
                and feeling close even when life gets busy.
              </p>

              <p>
                I’ve seen you grow, struggle, fall, rise, smile,
                and become stronger in ways you don’t even realize.
                And honestly, I’m really proud of the person you are becoming 💫
              </p>

              <p>
                Not everyone says this out loud,
                but you deserve to hear it —
                you matter, your feelings matter,
                and your presence makes life better 🤍
              </p>

              <p className="font-semibold text-pink-300 text-lg">
                No matter where life takes us,
                this bond will always remain special 💖
              </p>
            </div>
          )}

          {/* 🌠 FINAL EMOTIONAL LAYER */}
          {showExtra && (
            <div className="mt-12 max-w-xl mx-auto text-white/80 text-sm sm:text-base leading-relaxed italic animate-fadeIn">
              <p>
                Some friendships come quietly,
                grow slowly,
                and stay forever.
              </p>
            </div>
          )}

          {/* 💌 Footer */}
          <p className="mt-10 text-sm sm:text-base text-white/70 italic">
            — Not just birthday wishes, but a lifetime of friendship 🌙
          </p>
        </div>
      </div>
    </section>
  );
}
