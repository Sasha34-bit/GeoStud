import { ReactNode } from "react";

export const Table = ({ children }: { children: ReactNode }) => {
  return (
    <div className="overflow-hidden border border-[#414751] bg-[#252a31]">
      <table className="w-full table-fixed divide-y divide-[#3a3f46]">{children}</table>
    </div>
  );
};

export const THead = ({ children }: { children: ReactNode }) => (
  <thead className="bg-[#2b3037] text-left text-xs uppercase tracking-[0.2em] text-[#9ca3af]">
    {children}
  </thead>
);

export const TBody = ({ children }: { children: ReactNode }) => (
  <tbody className="divide-y divide-[#3a3f46] text-sm text-slate-100">{children}</tbody>
);

export const TR = ({ children }: { children: ReactNode }) => <tr className="hover:bg-[#2f353d]">{children}</tr>;

export const TH = ({ children }: { children: ReactNode }) => (
  <th className="px-3 py-3 font-semibold first:pl-4 last:pr-4">{children}</th>
);

export const TD = ({
  children,
  className,
  colSpan,
}: {
  children: ReactNode;
  className?: string;
  colSpan?: number;
}) => (
  <td className={`px-3 py-3 align-top first:pl-4 last:pr-4 ${className ?? ""}`} colSpan={colSpan}>
    {children}
  </td>
);
