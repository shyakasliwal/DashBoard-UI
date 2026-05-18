export default function Card({ children, className = "" }) {
  return (
    <section
      className={`rounded-card border border-border bg-surface p-6 shadow-card sm:p-8 ${className}`}
    >
      {children}
    </section>
  );
}
