import { useEffect, useState } from "react";

const messages = [
  {
    side: "left",
    text: "Do you remember how we first talked in college? 🎓",
  },
  {
    side: "right",
    text: "Yeah… it felt normal back then. Didn’t know it would become this important.",
  },
  {
    side: "left",
    text: "Five years later… still here. Through fights, silence, and everything else.",
  },
  {
    side: "right",
    text: "We fought a lot 😅 But we never really left.",
  },
  {
    side: "left",
    text: "That’s how I know it’s real.",
  },
  {
    side: "right",
    text: "You stayed even when it was uncomfortable. That matters.",
  },
  {
    side: "left",
    text: "You grew. You became stronger. I hope you see that too 🌱",
  },
  {
    side: "right",
    text: "I don’t say it often… but I’m proud of you.",
  },
  {
    side: "left",
    text: "So today isn’t just another day 🎂",
  },
  {
    side: "right",
    text: "It’s your birthday 💖",
    highlight: true,
  },
];

export default function MemoryChat() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount < messages.length) {
      const timer = setTimeout(() => {
        setVisibleCount((v) => v + 1);
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [visibleCount]);

  return (
    <section className=" flex justify-center px-4">
      <div className="relative w-full max-w-md">
        {/* 🌌 Background Glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/20 blur-3xl rounded-full" />

        {/* 📱 Chat Container */}
        <div className="
          bg-black/30 backdrop-blur-2xl
          border border-white/20
          rounded-[2.5rem]
          p-5
          shadow-[0_40px_100px_rgba(0,0,0,0.6)]
          space-y-4
          text-white
        ">
          {/* Header */}
          <div className="text-center text-sm text-white/70 mb-2">
            💬 Memories
          </div>

          {/* Messages */}
          {messages.slice(0, visibleCount).map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.side === "right" ? "justify-end" : "justify-start"
              } animate-fadeIn`}
            >
              <div
                className={`
                  max-w-[80%]
                  px-4 py-3
                  rounded-2xl
                  text-sm leading-relaxed
                  ${
                    msg.side === "right"
                      ? "bg-pink-500 text-white rounded-br-sm"
                      : "bg-white/15 text-white/90 rounded-bl-sm"
                  }
                  ${msg.highlight ? "ring-2 ring-pink-300" : ""}
                `}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {visibleCount < messages.length && (
            <div className="flex justify-start">
              <div className="bg-white/10 px-4 py-2 rounded-2xl text-xs text-white/60">
                typing…
              </div>
            </div>
          )}

          {/* Final Message */}
          {visibleCount === messages.length && (
            <div className="mt-6 text-center animate-fadeIn">
              <p className="text-lg font-extrabold text-pink-300">
                🎉 Happy Birthday Sathuuu 💖
              </p>
              <p className="mt-2 text-sm text-white/80">
                No matter where life takes us,  
                this friendship will always matter.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
