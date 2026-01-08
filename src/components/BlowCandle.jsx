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
        }, 500);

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
    <section className="mt-24 flex flex-col items-center text-center px-4">
      {/* 🎂 Cake Container */}
      <div className="relative w-64">
        {!blown && (
          <div className="absolute -top-14 left-1/2 -translate-x-1/2 candle-glow" />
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

        {/* Cake Image */}
        <img
          src={CakeImage}
          alt="Birthday Cake"
          className="w-full h-auto rounded-xl mt-14"
        />
      </div>

      {/* 📝 Instructions */}
      {!blown && (
        <p className="mt-8 text-xl font-semibold text-white transition-all">
          {listening
            ? "💨 Blow gently to make a wish"
            : "🎤 Make a wish & blow the candle"}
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

      {/* 🎉 AFTER BLOW CONTENT (UNIQUE) */}
      {blown && (
        <>
          <p className="mt-8 text-3xl font-extrabold italic text-yellow-300 animate-fadeIn">
            Wish you many more happy returns of the day sathuuu 💖 
          </p>

          <Confetti numberOfPieces={400} recycle={false} />

          {/* 🌟 Exclusive Message */}
          <div className="mt-10 max-w-lg text-white">
            <p className="text-lg leading-relaxed text-white/90">
              The candle has heard your wish… 🕯️✨  
              May the universe conspire to make it come true in the most
              beautiful way.
            </p>

            {/* 🔮 Fun Reveal Box */}
            <div className="mt-8 bg-white/10 backdrop-blur rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-3">✨ Today’s Blessings ✨</h3>
              <ul className="space-y-2 text-sm">
                <li>🌟 Unexpected joy is coming</li>
                <li>💖 Someone is thinking of you</li>
                <li>🚀 A new opportunity will appear soon</li>
                <li>🍀 Luck is on your side today</li>
              </ul>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
