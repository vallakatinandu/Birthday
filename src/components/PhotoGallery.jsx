import { useState } from "react";
import ImageModal from "./ImageModal";

const photos = [
  {
    src: "/images/pic1.jpg",
    caption: "The beginning of countless memories 🤍",
  },
  {
    src: "/images/pic3.jpg",
    caption: "Smiles that didn’t need a reason ✨",
  },
  {
    src: "/images/pic4.jpg",
    caption: "Moments that still feel warm",
  },
  {
    src: "/images/pic5.jpg",
    caption: "Laughter we’ll never forget 😄",
  },
  {
    src: "/images/pic6.jpg",
    caption: "Captured happiness in its purest form",
  },
  {
    src: "/images/pic7.jpg",
    caption: "A memory worth a thousand words",
  },
  {
    src: "/images/pic8.jpg",
    caption: "Time paused for just a second ⏳",
  },
  {
    src: "/images/pic9.jpg",
    caption: "Forever grateful for this moment 💖",
  },
];

export default function PhotoGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <section className="mt-24 w-full max-w-6xl mx-auto px-4">
        {/* 🌟 Section Intro */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-wide">
            📸 Forever Memories
          </h3>

          <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed">
            Some moments pass quietly,  
            but they leave behind feelings that stay forever.
            These photos aren’t just pictures —
            they’re little pieces of our story, frozen in time.
          </p>
        </div>

        {/* 🖼️ Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {photos.map((photo, i) => (
            <div
              key={i}
              onClick={() => setSelected(photo)}
              className="
                group relative aspect-square cursor-pointer overflow-hidden 
                rounded-3xl 
                bg-white/10 backdrop-blur-md
                border border-white/10
                shadow-xl
                transition-all duration-500
                hover:scale-[1.03]
                hover:shadow-2xl
              "
            >
              {/* Image */}
              <img
                src={photo.src}
                alt={`Memory ${i + 1}`}
                loading="lazy"
                className="
                  w-full h-full object-cover 
                  transition-transform duration-700 ease-out
                  group-hover:scale-110
                "
              />

              {/* Gradient Overlay */}
              <div
                className="
                  absolute inset-0 
                  bg-gradient-to-t from-black/70 via-black/30 to-transparent
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-500
                "
              />

              {/* Caption */}
              <div
                className="
                  absolute inset-0 
                  flex flex-col items-center justify-end
                  px-3 pb-5 text-center
                  opacity-0 group-hover:opacity-100
                  transition duration-500
                "
              >
                <p className="text-white text-sm font-semibold leading-snug">
                  {photo.caption}
                </p>
                <span className="mt-1 text-xs text-white/80 tracking-wide">
                  Tap to relive ✨
                </span>
              </div>

              {/* Glow Border */}
              <div
                className="
                  absolute inset-0 rounded-3xl 
                  ring-0 group-hover:ring-2 ring-white/40
                  transition-all duration-500
                "
              />
            </div>
          ))}
        </div>

        {/* 💭 Reflection Text */}
        <div className="mt-16 max-w-3xl mx-auto text-center">
          <p className="text-base sm:text-lg text-white/80 leading-relaxed">
            Every photo here holds a feeling —
            laughter, comfort, chaos, peace.
            Even when time moves forward,
            these moments stay right here,
            exactly as they were 🤍
          </p>

          <p className="mt-4 text-white/90 font-medium">
            Thank you for giving me memories worth keeping forever.
          </p>
        </div>
      </section>

      {/* 🔍 Image Modal */}
      <ImageModal image={selected} onClose={() => setSelected(null)} />
    </>
  );
}
