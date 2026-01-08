import Confetti from "react-confetti";
import { useEffect, useState } from "react";

export default function ConfettiEffect({ active = true }) {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const [burst, setBurst] = useState(true);

  useEffect(() => {
    const resize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    window.addEventListener("resize", resize);

    // Initial burst effect
    const burstTimer = setTimeout(() => setBurst(false), 1500);

    return () => {
      window.removeEventListener("resize", resize);
      clearTimeout(burstTimer);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9990,
        pointerEvents: "none",
      }}
    >
      {/* 🎊 BURST LAYER */}
      {burst && (
        <Confetti
          width={size.width}
          height={size.height}
          numberOfPieces={100}
          recycle={false}
          gravity={0.068}
          initialVelocityY={20}
           colors={[
          "#ec4899", // pink
          "#f472b6", // light pink
          "#a855f7", // purple
          "#6366f1", // indigo
          "#38bdf8", // sky blue
          "#22c55e", // green
          "#facc15", // yellow
          "#fb7185", // rose
        ]}
        />
      )}

      {/* 🌈 MAIN FLOW */}
      <Confetti
        width={size.width}
        height={size.height}
        numberOfPieces={100}
        gravity={0.068}
        wind={0.01}
        recycle={true}
         colors={[
          "#ec4899", // pink
          "#f472b6", // light pink
          "#a855f7", // purple
          "#6366f1", // indigo
          "#38bdf8", // sky blue
          "#22c55e", // green
          "#facc15", // yellow
          "#fb7185", // rose
        ]}
      />

      {/* ✨ BACK DEPTH LAYER */}
      <Confetti
        width={size.width}
        height={size.height}
        numberOfPieces={100}
        gravity={0.068}
        wind={-0.015}
        recycle={true}
        opacity={0.9}
        colors={[
          "#ec4899", // pink
          "#f472b6", // light pink
          "#a855f7", // purple
          "#6366f1", // indigo
          "#38bdf8", // sky blue
          "#22c55e", // green
          "#facc15", // yellow
          "#fb7185", // rose
        ]}
      />
    </div>
  );
}
