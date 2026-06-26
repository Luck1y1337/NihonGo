import type { ReactNode } from "react";
import { useUserStore } from "../store/useUserStore";

type Props = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function Card({ children, className = "", onClick }: Props) {
  const isDark = useUserStore((s) => s.theme) === "dark";

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-5 transition-colors ${
        isDark
          ? "bg-bg-card hover:bg-bg-card-hover"
          : "bg-bg-card-light hover:bg-bg-card-hover-light shadow-sm"
      } ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
