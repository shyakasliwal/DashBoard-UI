export default function BackLink({ href = "#" }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-1 text-sm font-medium text-ink-muted transition-colors hover:text-primary focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-primary/30"
    >
      <span aria-hidden className="text-base leading-none">
        ←
      </span>
      Back to plans
    </a>
  );
}
