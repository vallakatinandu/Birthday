export default function ImageModal({ image, onClose }) {
  if (!image) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <img
        src={image}
        className="max-w-[90%] max-h-[90%] rounded-2xl shadow-2xl"
      />
    </div>
  );
}
