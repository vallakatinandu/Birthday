import { useEffect, useRef } from "react";
import { Fireworks } from "fireworks-js";

export default function FireworksEffect() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const fireworks = new Fireworks(ref.current, {
      autoresize: true,
      intensity: 40,
      particles: 150,
      traceLength: 3,
      explosion: 6,
      hue: { min: 0, max: 360 },
    });

    fireworks.start();

    // return () => fireworks.stop();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  );
}
