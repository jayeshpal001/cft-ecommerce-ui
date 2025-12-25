import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
}

const Button = ({
  children,
  variant = "primary",
  fullWidth = true,
  iconLeft,
  iconRight,
  className,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      {...props}
      className={clsx(
        "flex items-center justify-center gap-3 rounded-xl font-medium transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
        "py-4 text-base md:py-3 md:text-sm",
        fullWidth && "w-full",
        variant === "primary" &&
          "bg-black text-white hover:bg-black/90",
        variant === "secondary" &&
          "border border-gray-300 bg-white text-black hover:bg-gray-50",
        className
      )}
    >
      {iconLeft && <span className="flex items-center">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className="flex items-center">{iconRight}</span>}
    </button>
  );
};

export default Button;
