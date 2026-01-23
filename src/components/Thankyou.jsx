import { useEffect, useState } from "react";

export default function ThankYou() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className={`
        min-h-screen flex items-center justify-center px-4
        transition-all duration-1000
        ${show ? "opacity-100" : "opacity-0"}
      `}
    >
      <div className="relative max-w-2xl w-full text-center">
        {/* 🌌 Soft Ending Glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/20 blur-3xl rounded-full" />

        {/* 💎 Final Glass Card */}
        <div
          className="
          bg-black/30 backdrop-blur-2xl
          border border-white/20
          rounded-[3rem]
          p-8 sm:p-12
          shadow-[0_40px_100px_rgba(0,0,0,0.7)]
          text-white
          animate-slideUp
        "
        >
          {/* 🌸 Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold wish-heading">
            Thank You 💖
          </h1>

          {/* 🌿 Message */}
          <div className="mt-8 space-y-5 text-sm sm:text-base md:text-lg leading-relaxed text-white/90">
            <p>
              Thank you for being part of this journey. Not just today — but
              through moments that mattered.
            </p>

            <p>
              Some people enter our lives quietly and end up changing us in ways
              we never expected.
            </p>

            <p>
              This was never about a birthday page, but about reminding you —
              <span className="font-semibold text-pink-300">
                {" "}
                you are valued.
              </span>
            </p>
          </div>

          {/* 🌙 Divider */}
          <div className="mt-8 flex justify-center text-white/40 text-xl">
            ✦ ✦ ✦
          </div>

          {/* 🤍 Final Line */}
          <p className="mt-8 text-base sm:text-lg font-medium text-white">
            No matter where life takes us, I’m grateful for you 🤍
          </p>

          {/* 🌠 Signature */}
          <p className="mt-6 text-sm text-white/60 italic">
            — Always, with warmth
          </p>
        </div>

        {/* 🌟 Subtle Footer */}
        <p className="mt-8 text-xs text-white/40">Made with care ✨</p>
      </div>
    </section>
  );
}
