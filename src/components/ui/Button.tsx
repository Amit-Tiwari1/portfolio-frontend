import type { MouseEvent } from "react";
import SpinnerIcon from "../../assets/icons/SpinnerIcon";
import type IButtonProps from "../../types/buttonTypes";

const buttonSize = {
  sm: "py-1 px-2 text-sm font-normal",
  md: "py-2 px-3 text-sm font-normal",
  lg: "py-3 px-5 text-base font-medium",
  xl: "py-3 px-12 text-lg font-semibold",
};

const buttonVariants = {
  primary: "bg-[#446cff] text-white",
  danger: "bg-[#fe6a56] text-white",
  success: "bg-[#5ac04b] text-white",
  secondary: "bg-[#f5b102] text-white",
  ghost: "bg-[#515151] text-white",
  submit: "bg-[#165dfc] text-white",
   warning: "bg-[#f7ba2b] text-black",
};

export default function Button({
  label = "Button",
  size = "sm",
  variant = "ghost",
  loading = false,
  disabled = false,
  icon,
  iconSide = "left",
  onClick,
}: IButtonProps) {
  const isDisabled = loading || disabled;

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    console.log(e);
    if (isDisabled) return; 
    onClick?.();
  };

  return (
    <button
      type={variant === "submit" ? "submit" : "button"}
      disabled={isDisabled}
      aria-busy={loading}
      onClick={handleClick}
      className={`
        border rounded
        inline-flex items-center justify-center gap-2
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${buttonSize[size]}
        ${buttonVariants[variant]}
      `}
    >
      {!loading && icon && iconSide === "left" && (
        <span className="flex items-center">{icon}</span>
      )}

      {loading && <SpinnerIcon />}

      <span>{loading ? "Loading..." : label}</span>

      {!loading && icon && iconSide === "right" && (
        <span className="flex items-center">{icon}</span>
      )}
    </button>
  );
}
