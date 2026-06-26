import { motion } from "framer-motion";

type Props = {
  value: number;
  max: number;
  color?: string;
  className?: string;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
};

export function ProgressBar({ value, max, color, className = "", showLabel = false, size = "md" }: Props) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const heights = { sm: "h-1.5", md: "h-2.5", lg: "h-3.5" };

  return (
    <div className={`w-full ${className}`}>
      <div className={`w-full ${heights[size]} bg-white/5 rounded-full overflow-hidden`}>
        <motion.div
          className={`h-full rounded-full shimmer ${color ?? "bg-linear-to-r from-accent to-accent-light"}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-text-muted mt-1 block text-right">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}
