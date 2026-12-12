import { useMemo } from "react";
import { Petal, Sparkle } from "./Decor";

export const FloatingPetals = ({ count = 18 }: { count?: number }) => {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 14 + Math.random() * 12,
        size: 12 + Math.random() * 14,
        sparkle: i % 4 === 0,
        drift: (Math.random() - 0.5) * 140,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {items.map((it) => (
        <span
          key={it.id}
          className="absolute animate-float-up opacity-70"
          style={{
            left: `${it.left}%`,
            bottom: 0,
            animationDelay: `${it.delay}s`,
            animationDuration: `${it.duration}s`,
            ["--drift" as never]: `${it.drift}px`,
          }}
        >
          {it.sparkle ? <Sparkle size={it.size * 0.6} /> : <Petal size={it.size} tone={it.id} />}
        </span>
      ))}
    </div>
  );
};
