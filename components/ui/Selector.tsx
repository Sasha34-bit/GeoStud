import { SelectHTMLAttributes } from "react";

const Selector = ({ children, className = "", ...props }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    className={`select-dark w-full border border-[#4b515a] bg-[#252a31] px-4 py-3 text-sm text-white outline-none transition focus:border-[#f0a84b] ${className}`}
    {...props}
  >
    {children}
  </select>
);

export default Selector;
