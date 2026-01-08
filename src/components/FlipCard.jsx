import { useState } from "react";

export default function FlipCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="w-full flex justify-center px-4">
      <div
        className="w-[300px] sm:w-[320px] h-[440px] perspective cursor-pointer"
        onClick={() => setFlipped(!flipped)}
      >
        <div
          className={`relative w-full h-full duration-700 ease-in-out transform-style-preserve-3d ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* ================= FRONT ================= */}
          <div className="absolute w-full h-full backface-hidden rounded-3xl shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-fuchsia-500 to-indigo-600 animate-gradient" />
            <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" />

            <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-6">
              <h1 className="text-3xl font-extrabold drop-shadow-lg">
                🎂 Happy Birthday 🎉
              </h1>

              <p className="mt-4 text-lg font-medium opacity-90">
                Something special inside 💖
              </p>

              <span className="mt-8 text-sm animate-bounceSlow opacity-80">
                Tap to open ✨
              </span>
            </div>
          </div>

          {/* ================= BACK ================= */}
          <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-3xl shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-white/90 backdrop-blur-xl" />

            <div className="relative z-10 h-full flex flex-col justify-center px-6">
              <h2 className="text-xl font-extrabold text-center text-pink-600 mb-6">
                🌸 Our 5-Year Journey 🌸
              </h2>

              <ul className="space-y-3 text-sm text-gray-700">
                <li>🎓 <span className="font-semibold">College Beginnings</span> – strangers turned friends</li>
                <li>😤 <span className="font-semibold">Fights & Silence</span> – but never goodbye</li>
                <li>💬 <span className="font-semibold">Late Talks</span> – understanding over ego</li>
                <li>💪 <span className="font-semibold">Support Phase</span> – stood strong together</li>
                <li>🌱 <span className="font-semibold">Growth</span> – learning, changing, improving</li>
                <li>♾️ <span className="font-semibold">Today</span> – still here, still us</li>
              </ul>

              <p className="mt-6 text-center text-sm text-gray-600 italic">
                Some bonds don’t fade — they evolve 💖
              </p>

              <span className="mt-6 text-xs text-center text-gray-500 animate-bounceSlow">
                Tap to flip back
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
