import type { SelectBoxProps } from "../../types/selectTypes";

export default function SelectBox({
  name,
  label,
  value,
  options,
  placeholder = "Select an option",
  onChange,
  onBlur,
  required,
  disabled,
  error,
  size = "sm",
  fullWidth = true,
  icon,
  isMulti = false,
}: SelectBoxProps) {
  console.log("value", size,icon);
  
  return (
    <div className={`flex flex-col gap-1 ${fullWidth ? "w-full" : "w-fit"}`}>
      {label && (
        <label className="text-sm font-semibold">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <select
        name={name}
        multiple={isMulti}
        value={isMulti ? (value as string[]) ?? [] : value ?? ""}
        disabled={disabled}
        onBlur={onBlur}
        onChange={(e) => {
          if (!onChange) return;

          if (isMulti) {
            onChange(
              Array.from(e.target.selectedOptions, (o) => o.value)
            );
          } else {
            onChange(e.target.value);
          }
        }}
        className="w-full rounded-lg border px-3 py-2"
      >
        {!isMulti && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
