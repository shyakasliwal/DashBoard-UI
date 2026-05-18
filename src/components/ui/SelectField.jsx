import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";

const selectBase =
  "w-full appearance-none rounded-input border border-border bg-input px-3.5 py-2.5 pr-10 text-sm text-ink focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20";

export default function SelectField({
  label,
  id,
  name,
  placeholder,
  options = [],
  className = "",
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-muted">
        {label}
      </label>
      <div className="relative">
        <select id={id} name={name} defaultValue="" className={selectBase}>
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value ?? opt} value={opt.value ?? opt}>
              {opt.label ?? opt}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-ink-muted">
          <ChevronDownIcon className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
