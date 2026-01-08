import { useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = () => {
    if (playing) audioRef.current.pause();
    else audioRef.current.play();
    setPlaying(!playing);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} src="/music.mp3" loop />
      <button
        onClick={toggleMusic}
        className="bg-pink-500 text-white px-4 py-2 rounded-full shadow-lg"
      >
        {playing ? "⏸ Pause Music" : "▶ Play Music"}
      </button>
    </div>
  );
}
