const variants = {
  primary:
    "bg-primary text-white hover:bg-primary-hover focus-visible:ring-primary/40",
  ghost:
    "border border-border bg-surface text-ink hover:bg-page focus-visible:ring-ink/20",
  outline:
    "border-2 border-primary bg-primary-light/30 text-primary hover:bg-primary-light focus-visible:ring-primary/30",
  link: "text-primary hover:text-primary-hover focus-visible:ring-primary/30 p-0",
  upgrade:
    "bg-accent-upgrade text-white hover:bg-accent-upgrade-hover focus-visible:ring-accent-upgrade/40",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs font-semibold",
  md: "px-4 py-2 text-sm font-semibold",
  lg: "px-5 py-2.5 text-sm font-semibold",
  full: "w-full px-4 py-3.5 text-base font-semibold",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  const sizeClass = size === "full" ? sizes.full : sizes[size] ?? sizes.md;

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-input font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
