import { useEffect } from "react";

export default function ImageModal({ image, onClose }) {
  if (!image) return null;

  // Allow ESC key to close
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      {/* Modal Content */}
      <div
        className="relative max-w-[92%] max-h-[92%]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-5 -right-5 w-10 h-10 rounded-full 
                     bg-white/90 text-black font-bold text-lg
                     flex items-center justify-center
                     shadow-lg hover:scale-105 transition"
          aria-label="Close image"
        >
          ✕
        </button>

        {/* Image */}
        <img
          src={typeof image === "string" ? image : image.src}
          alt="Memory"
          className="
            max-w-full max-h-[85vh] object-contain
            rounded-2xl shadow-2xl
            animate-[fadeIn_0.4s_ease-out]
          "
        />

        {/* Caption */}
        {typeof image === "object" && image.caption && (
          <div className="mt-4 text-center px-4">
            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              {image.caption}
            </p>
            <p className="mt-1 text-xs text-white/60 italic">
              — a moment worth remembering 🤍
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
