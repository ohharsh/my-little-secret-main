import { useMemo } from "react";

const EMOJIS = ["💖", "💕", "🌸", "✨", "💗", "🌷", "💝"];

export const FloatingHearts = ({ count = 18 }: { count?: number }) => {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 8 + Math.random() * 10,
        size: 14 + Math.random() * 22,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        drift: (Math.random() - 0.5) * 120,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {items.map((it) => (
        <span
          key={it.id}
          className="absolute animate-float-up"
          style={{
            left: `${it.left}%`,
            bottom: 0,
            fontSize: `${it.size}px`,
            animationDelay: `${it.delay}s`,
            animationDuration: `${it.duration}s`,
            ["--drift" as never]: `${it.drift}px`,
          }}
        >
          {it.emoji}
        </span>
      ))}
    </div>
  );
};
