import type { ReactNode } from "react";

export type SelectOption = {
  label: string;
  value: string;
};

export type SelectBoxProps = {
  name?: string;
  value?: string | string[];
  onChange?: (value: string | string[]) => void;
  onBlur?: () => void;

  label?: string;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  helperText?: string;
  size?: "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
  icon?: ReactNode;

  isMulti?: boolean;
};
