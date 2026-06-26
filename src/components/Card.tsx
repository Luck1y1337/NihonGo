import type { ReactNode } from "react";
import { useUserStore } from "../store/useUserStore";

type Props = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  glow?: boolean;
  gradient?: string;
};

export function Card({ children, className = "", onClick, glow, gradient }: Props) {
  const isDark = useUserStore((s) => s.theme) === "dark";

  return (
    <div
      onClick={onClick}
      className={`glass rounded-2xl p-5 transition-all duration-300 hover-lift ${
        glow ? (isDark ? "glow-accent-sm" : "shadow-md") : ""
      } ${onClick ? "cursor-pointer" : ""} ${gradient ?? ""} ${className}`}
    >
      {children}
    </div>
  );
}
