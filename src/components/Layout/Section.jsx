export default function Section({ children, fullHeight = false }) {
  return (
    <section
      className={`
        w-full flex justify-center px-4
        ${fullHeight ? "min-h-screen items-center" : ""}
      `}
    >
      <div className="w-full max-w-6xl">
        {children}
      </div>
    </section>
  );
}
