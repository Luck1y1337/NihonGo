import { motion } from "framer-motion";

type Props = {
  value: number;
  max: number;
  color?: string;
  className?: string;
  showLabel?: boolean;
};

export function ProgressBar({ value, max, color = "bg-accent", className = "", showLabel = false }: Props) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;

  return (
    <div className={`w-full ${className}`}>
      <div className="w-full h-2.5 bg-border rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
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
