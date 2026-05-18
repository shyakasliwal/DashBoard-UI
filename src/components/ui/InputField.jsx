const inputBase =
  "w-full rounded-input border border-border bg-input px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-placeholder transition-colors focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-input-disabled disabled:text-ink-muted";

export default function InputField({
  label,
  id,
  name,
  type = "text",
  placeholder,
  disabled = false,
  defaultValue,
  inputMode,
  className = "",
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-muted">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        defaultValue={defaultValue}
        inputMode={inputMode}
        className={inputBase}
      />
    </div>
  );
}
