import { useEffect, useRef, useState } from "react";
import Confetti from "react-confetti";
import CakeImage from "../../public/images/cake.png";

export default function BlowCandle({ onBlow }) {
  const [blown, setBlown] = useState(false);
  const [listening, setListening] = useState(false);
  const [wind, setWind] = useState(false);

  const analyserRef = useRef(null);
  const audioContextRef = useRef(null);
  const rafRef = useRef(null);

  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      audioContextRef.current = new AudioContext();
      const source = audioContextRef.current.createMediaStreamSource(stream);

      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      source.connect(analyserRef.current);

      setListening(true);
      detectBlow();
    } catch {
      alert("🎤 Please allow microphone access to blow the candle");
    }
  };

  const detectBlow = () => {
    if (!analyserRef.current) return;

    const analyser = analyserRef.current;
    const data = new Uint8Array(analyser.frequencyBinCount);

    const check = () => {
      analyser.getByteFrequencyData(data);
      const volume = data.reduce((a, b) => a + b, 0) / data.length;

      if (volume > 35 && !blown) {
        setWind(true);

        setTimeout(() => {
          setBlown(true);
          onBlow?.();
        }, 600);

        stopMic();
        return;
      }

      rafRef.current = requestAnimationFrame(check);
    };

    check();
  };

  const stopMic = () => {
    cancelAnimationFrame(rafRef.current);
    setListening(false);
    audioContextRef.current?.close();
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  return (
    <section className=" flex flex-col items-center text-center px-4">
      {/* 🌟 Intro Text */}
      {!blown && (
        <div className="max-w-xl mb-18 text-white/90">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            🕯️ Make a Birthday Wish
          </h2>
          <p className="text-base sm:text-lg leading-relaxed">
            Close your eyes. Think of something your heart truly wants. When
            you’re ready, blow the candle and let the magic begin ✨
          </p>
        </div>
      )}

      {/* 🎂 Cake Container */}
      <div className="relative w-64">
        {!blown && (
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 candle-glow" />
        )}

        {/* Candle */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20">
          <div className="mx-auto w-3 h-20 bg-white rounded-full shadow" />

          {!blown && (
            <div
              className={`absolute -top-7 left-1/2 -translate-x-1/2 ms-2 flame ${
                wind ? "flame-out" : ""
              }`}
            />
          )}
        </div>

        {/* Cake */}
        <img
          src={CakeImage}
          alt="Birthday Cake"
          className="w-full h-auto rounded-xl mt-14 shadow-xl"
        />
      </div>

      {/* 📝 Instructions */}
      {!blown && (
        <p className="mt-8 text-xl font-semibold text-white transition-all">
          {listening
            ? "💨 Blow gently… your wish is listening"
            : "🎤 Enable mic & blow the candle"}
        </p>
      )}

      {/* 🎤 Button */}
      {!blown && !listening && (
        <button
          onClick={startMic}
          className="mt-6 px-8 py-3 bg-yellow-400 text-black font-bold rounded-full shadow-xl pulse-btn"
        >
          Enable Mic 🎤
        </button>
      )}

      {/* 🎉 AFTER BLOW EXPERIENCE */}
      {blown && (
        <>
          <Confetti numberOfPieces={450} recycle={false} />

          <p className="mt-10 text-3xl sm:text-4xl font-extrabold italic text-yellow-300 animate-fadeIn">
            Happy Birthday Sathuuu 💖
          </p>

          <p className="mt-4 text-lg sm:text-xl text-white/90 max-w-xl">
            Your wish has been sent into the universe 🕯️✨ And trust me — it’s
            already finding its way to you.
          </p>

          {/* 🌟 Message Box */}
          <div className="mt-10 max-w-lg bg-white/10 backdrop-blur rounded-2xl p-6 text-white">
            <p className="text-base sm:text-lg leading-relaxed text-white/90">
              Another year older, another year stronger, kinder, wiser. May this
              new chapter bring you peace, confidence, and moments that make you
              smile without trying 🤍
            </p>
          </div>

          {/* 🔮 Blessings Reveal */}
          <div className="mt-10 max-w-md bg-gradient-to-br from-pink-400/20 via-purple-400/20 to-blue-400/20 backdrop-blur rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-xl font-bold mb-4">
              ✨ Today’s Secret Blessings ✨
            </h3>
            <ul className="space-y-2 text-sm sm:text-base text-white/90">
              <li>🌟 Unexpected joy will find you soon</li>
              <li>💖 Someone truly appreciates you</li>
              <li>🚀 A new opportunity is on the way</li>
              <li>🍀 Luck is quietly working in your favor</li>
            </ul>
          </div>

          {/* 💌 Final Line */}
          <p className="mt-12 text-white/80 italic text-sm sm:text-base">
            Some wishes take time — but the best ones always come true 🌙
          </p>
        </>
      )}
    </section>
  );
}
