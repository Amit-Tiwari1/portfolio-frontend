import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";

interface Option {
  label: string;
  value: string;
}

interface MultiSelectBoxProps {
  options: Option[];
  value: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  label?: string;
}

const MultiSelectBox: React.FC<MultiSelectBoxProps> = ({
  options,
  value,
  onChange,
  placeholder = "Select options",
  label,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggleValue = (val: string) => {
    if (value.includes(val)) {
      onChange(value.filter(v => v !== val));
    } else {
      onChange([...value, val]);
    }
  };

  const removeValue = (val: string) => {
    onChange(value.filter(v => v !== val));
  };

  return (
    <div className="w-full" ref={ref}>
      {label && (
        <label className="block text-sm font-medium mb-1">{label}</label>
      )}

      {/* Control */}
      <div
        onClick={() => setOpen(!open)}
        className={`
          min-h-[42px] border rounded-lg px-3 py-2
          flex items-center justify-between cursor-pointer
          bg-white hover:border-gray-400
          ${open ? "border-blue-500 ring-1 ring-blue-200" : ""}
        `}
      >
        <div className="flex flex-wrap gap-1">
          {value.length === 0 && (
            <span className="text-gray-400 text-sm">{placeholder}</span>
          )}

          {value.map(val => {
            const opt = options.find(o => o.value === val);
            return (
              <span
                key={val}
                className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs"
                onClick={e => e.stopPropagation()}
              >
                {opt?.label}
                <X
                  size={12}
                  className="cursor-pointer hover:text-red-500"
                  onClick={() => removeValue(val)}
                />
              </span>
            );
          })}
        </div>

        <ChevronDown
          size={18}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </div>

      {/* Dropdown */}
      {open && (
        <div className="mt-1 max-h-56 overflow-y-auto border rounded-lg shadow bg-white z-50">
          {options.length === 0 && (
            <p className="p-3 text-sm text-gray-400">No options</p>
          )}

          {options.map(opt => {
            const selected = value.includes(opt.value);
            return (
              <div
                key={opt.value}
                onClick={() => toggleValue(opt.value)}
                className={`
                  px-3 py-2 cursor-pointer flex items-center justify-between
                  hover:bg-gray-100
                  ${selected ? "bg-blue-50" : ""}
                `}
              >
                <span className="text-sm">{opt.label}</span>
                {selected && <Check size={16} className="text-blue-600" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MultiSelectBox;
