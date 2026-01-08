import { useState } from "react";
import ImageModal from "./ImageModal";

const photos = [
  "/images/pic1.jpg",
  "/images/pic3.jpg",
  "/images/pic4.jpg",
  "/images/pic5.jpg",
  "/images/pic6.jpg",
  "/images/pic7.jpg",
  "/images/pic8.jpg",
  "/images/pic9.jpg",
];

export default function PhotoGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="mt-20 w-full max-w-6xl mx-auto px-4">
        {/* 🌟 Title */}
        <h3 className="text-3xl sm:text-4xl font-extrabold text-center mb-12 text-white tracking-wide">
          📸 Forever Memories
        </h3>

        {/* 🖼️ Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {photos.map((img, i) => (
            <div
              key={i}
              onClick={() => setSelected(img)}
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
                src={img}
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
                  bg-gradient-to-t from-black/60 via-black/20 to-transparent
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-500
                "
              />

              {/* Hover Text */}
              <div
                className="
                  absolute inset-0 
                  flex items-end justify-center pb-4
                  opacity-0 group-hover:opacity-100
                  transition duration-500
                "
              >
                <span className="text-white text-sm font-semibold tracking-wider">
                  View Memory ✨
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
      </div>

      {/* 🔍 Modal */}
      <ImageModal image={selected} onClose={() => setSelected(null)} />
    </>
  );
}
