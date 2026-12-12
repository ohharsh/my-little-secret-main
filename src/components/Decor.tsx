import { useMemo, useState } from "react";

/* Small hand-drawn style ornaments used instead of emojis. */

export const Petal = ({ size = 18, tone = 0 }: { size?: number; tone?: number }) => {
  const fills = [
    ["hsl(350 55% 84%)", "hsl(350 42% 70%)"],
    ["hsl(22 65% 88%)", "hsl(18 45% 74%)"],
    ["hsl(38 70% 92%)", "hsl(30 45% 76%)"],
  ][tone % 3];
  const id = `petal-${tone % 3}`;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={fills[0]} />
          <stop offset="100%" stopColor={fills[1]} />
        </linearGradient>
      </defs>
      <path d="M12 2C17.5 6.5 19 13 12 22C5 13 6.5 6.5 12 2Z" fill={`url(#${id})`} opacity="0.85" />
      <path d="M12 5C12.6 10 12.4 15 12 19" stroke="white" strokeOpacity="0.45" strokeWidth="0.8" fill="none" />
    </svg>
  );
};

export const Sparkle = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z"
      fill="hsl(32 55% 64%)"
    />
  </svg>
);

export const Ornament = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <div className="gold-rule w-16 md:w-24" />
    <Sparkle size={12} />
    <div className="gold-rule w-16 md:w-24" />
  </div>
);

/* Photo with a soft fallback if the file is missing. */
export const Photo = ({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 bg-romantic-blush/60 text-romantic-deep/50 ${className}`}>
        <Sparkle size={20} />
        <span className="text-xs tracking-wide">{alt}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
};

/* A one-shot gentle confetti burst. Remount to replay. */
export const Confetti = ({ pieces = 70 }: { pieces?: number }) => {
  const items = useMemo(
    () =>
      Array.from({ length: pieces }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.9,
        duration: 2.8 + Math.random() * 2.2,
        width: 6 + Math.random() * 6,
        height: 10 + Math.random() * 8,
        round: Math.random() > 0.65,
        color: [
          "hsl(350 45% 72%)",
          "hsl(30 50% 66%)",
          "hsl(38 70% 86%)",
          "hsl(355 55% 84%)",
          "hsl(20 55% 80%)",
        ][i % 5],
        cx: (Math.random() - 0.5) * 260,
        cr: 360 + Math.random() * 540,
      })),
    [pieces]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {items.map((c) => (
        <span
          key={c.id}
          className="absolute top-0 animate-confetti"
          style={{
            left: `${c.left}%`,
            width: c.round ? c.width : c.width * 0.7,
            height: c.round ? c.width : c.height,
            borderRadius: c.round ? "9999px" : "2px",
            background: c.color,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
            ["--cx" as never]: `${c.cx}px`,
            ["--cr" as never]: `${c.cr}deg`,
          }}
        />
      ))}
    </div>
  );
};
