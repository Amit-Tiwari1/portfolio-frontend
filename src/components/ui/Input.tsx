import type { InputBoxProps } from "../../types/inputTypes";

export default function InputBox({
  type = "text",
  name,
  label,
  value,
  placeholder,
  onChange,
  onBlur,
  required,
  disabled,
  error,
}: InputBoxProps) {
  const inputValue: string | number | undefined =
    type === "file" ? undefined : (value as string | number | undefined);

  return (
    <div className="flex flex-col">
      {label && (
        <label className="text-sm font-semibold">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <input
        name={name}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        onBlur={onBlur}
        value={inputValue}
        onChange={(e) => {
          if (type === "file") {
            onChange(e.target.files?.[0] ?? null);
          } else {
            onChange(e.target.value);
          }
        }}
        className="w-full rounded-lg border px-3 py-2"
      />

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
