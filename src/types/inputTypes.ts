export interface InputBoxProps {
  name?: string;
  label?: string;
  type?: "text" | "number" | "file" | "password" | "email" | "date";
  value?: string | number | File | null;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  icon?: React.ReactNode;

  onChange: (value: string | number | File | null) => void;
  onBlur?: () => void;
}
