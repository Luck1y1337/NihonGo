import { useEffect, useState } from "react";

type Petal = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
};

export function SakuraPetal({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={`opacity-5 ${className}`}
      fill="currentColor"
    >
      <path d="M30 5 C35 15, 50 20, 55 30 C50 40, 35 45, 30 55 C25 45, 10 40, 5 30 C10 20, 25 15, 30 5Z" />
    </svg>
  );
}

export function FloatingSakura({ count = 6 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    setPetals(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 15,
        duration: 15 + Math.random() * 20,
        size: 8 + Math.random() * 16,
        opacity: 0.03 + Math.random() * 0.06,
      }))
    );
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute text-accent"
          style={{
            left: `${p.left}%`,
            top: "-20px",
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `sakura-fall ${p.duration}s linear ${p.delay}s infinite`,
          }}
        >
          <svg viewBox="0 0 60 60" fill="currentColor">
            <path d="M30 5 C35 15, 50 20, 55 30 C50 40, 35 45, 30 55 C25 45, 10 40, 5 30 C10 20, 25 15, 30 5Z" />
          </svg>
        </div>
      ))}
    </div>
  );
}
