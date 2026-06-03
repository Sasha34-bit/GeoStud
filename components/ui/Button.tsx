import clsx from "classnames";
import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "secondary";
  icon?: ReactNode;
};

const Button = ({ variant = "primary", icon, className, children, ...props }: ButtonProps) => (
  <button
    className={clsx(
      "inline-flex items-center gap-2 border px-4 py-2 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60",
      variant === "primary" &&
        "border-[#f0a84b] bg-[#f0a84b] text-black hover:bg-[#f4b463]",
      variant === "secondary" &&
        "border-[#4b515a] bg-[#252a31] text-white hover:bg-[#2f353d]",
      variant === "ghost" && "border-[#4b515a] bg-transparent text-[#d1d5db] hover:bg-[#2f353d] hover:text-white",
      className
    )}
    {...props}
  >
    {icon && <span className="text-base">{icon}</span>}
    {children}
  </button>
);

export default Button;
