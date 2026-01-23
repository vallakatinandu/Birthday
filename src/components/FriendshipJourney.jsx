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
        {/* Background Glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-pink-400/20 via-purple-400/20 to-blue-400/20 blur-3xl rounded-full" />

        {/* Glass Card */}
        <div className="bg-white/20 backdrop-blur-xl rounded-[2.5rem] p-6 sm:p-10 md:p-14 border border-white/30 shadow-[0_30px_80px_rgba(0,0,0,0.35)] text-white">
          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-10">
            🌸 Our Friendship Journey 🌸
          </h1>

          {/* INTRO */}
          <div className="space-y-6 text-base sm:text-lg leading-relaxed text-white/90">
            <p>
              Every meaningful friendship has a beginning, and ours began in the
              most ordinary place — college 🎓. Two strangers, different
              personalities, different worlds, unknowingly stepping into each
              other’s lives.
            </p>

            <p>
              What started as casual conversations slowly turned into comfort.
              From sharing notes to sharing thoughts, from classmates to
              something much deeper — a friendship that time only strengthened.
            </p>
          </div>

          {/* Divider */}
          <div className="my-10 h-px w-28 mx-auto bg-white/30 rounded-full" />

          {/* COLLEGE YEARS */}
          <div className="space-y-6 text-base sm:text-lg leading-relaxed text-white/90">
            <p>
              Over these{" "}
              <span className="font-semibold text-yellow-300">
                5 unforgettable years
              </span>
              , college became more than lectures and exams. It became laughter
              between classes, last-bench conversations, canteen debates, shared
              stress, shared dreams, and shared silence.
            </p>

            <p>
              We didn’t just grow academically — we grew emotionally, mentally,
              and personally. Watching each other change, improve, struggle, and
              still stay — that’s something truly rare.
            </p>
          </div>

          {/* Divider */}
          <div className="my-10 h-px w-28 mx-auto bg-white/30 rounded-full" />

          {/* FIGHTS & REALITY */}
          <div className="space-y-6 text-base sm:text-lg leading-relaxed text-white/90">
            <p>
              And yes — we fought 😅 Over silly things. Over misunderstandings.
              Over words said in anger and silence that lasted too long.
            </p>

            <p>
              There were moments we stopped talking, moments when distance felt
              heavier than usual, moments when it seemed easier to walk away.
              But somehow, we never did.
            </p>

            <p>
              Every fight taught us something — patience, understanding,
              forgiveness, and the value of choosing each other again.
            </p>
          </div>

          {/* Divider */}
          <div className="my-10 h-px w-28 mx-auto bg-white/30 rounded-full" />

          {/* TOUGH TIMES */}
          <div className="space-y-6 text-base sm:text-lg leading-relaxed text-white/90">
            <p>
              During the toughest times — exams, pressure, personal struggles,
              life uncertainty — we stood by each other in our own imperfect
              ways.
            </p>

            <p>
              Sometimes with advice. Sometimes with silence. Sometimes just by
              being there.
            </p>

            <p>
              That’s when I understood something important — real friendship
              isn’t about always saying the right thing. It’s about staying,
              even when things aren’t easy 💪.
            </p>
          </div>

          {/* Divider */}
          <div className="my-10 h-px w-28 mx-auto bg-white/30 rounded-full" />

          {/* PRESENT & MEANING */}
          <div className="space-y-6 text-base sm:text-lg leading-relaxed text-white/90">
            <p>
              Today, when I look back at everything, I don’t just see a best
              friend. I see growth, maturity, shared history, and a bond that
              survived time, ego, distance, and fights.
            </p>

            <p>A friendship that didn’t fade — it evolved.</p>

            <p className="font-semibold text-pink-300 text-center text-lg sm:text-xl">
              You are not just my best friend — you are a part of my life story
              💖
            </p>
          </div>

          {/* CLOSING */}
          <div className="mt-14 text-center space-y-4">
            <p className="text-base sm:text-lg text-white/85">
              No matter where life takes us next, this journey will always
              remain close to my heart.
            </p>

            <p className="italic text-white/80 text-sm sm:text-base">
              — From a best friend who’s grateful for every moment 🌼
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
