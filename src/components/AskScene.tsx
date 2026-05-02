import { useState } from "react";

const NO_MESSAGES = [
  "Are you sure? 🥺",
  "Since it’s your birthday… I’m taking a chance 🎂💔",
  "Don’t say no on your special day 😭",
  "Pretty please? 🌸",
  "Just one shake… whenever you're free 🥤",
  "Okay last chance 💖",
];

export const AskScene = ({ onYes }: { onYes: () => void }) => {
  const [yesScale, setYesScale] = useState(1);
  const [noIndex, setNoIndex] = useState(0);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);

  const handleNo = () => {
    setYesScale((s) => s * 1.45);
    setNoIndex((i) => Math.min(i + 1, NO_MESSAGES.length - 1));

    if (yesScale > 3) {
      setNoPos({
        x: (Math.random() - 0.5) * 300,
        y: (Math.random() - 0.5) * 200,
      });
    }
  };

  const yesHidden = yesScale > 8;

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12 text-center">
      
      {/* Top small text */}
      <p className="mb-3 text-sm uppercase tracking-[0.4em] text-romantic-deep/70 animate-shimmer">
        a little birthday surprise for you 🎂
      </p>

      {/* Main Heading */}
      <h1 className="font-display text-5xl md:text-7xl text-romantic mb-4 leading-tight">
        Happy Birthday, Zankhi 💖<br />
        Will you come with me<br />for a shake? 🥤✨
      </h1>

      {/* Subtext */}
      <p className="text-romantic-deep/80 mb-12 max-w-md text-lg">
        No pressure, no rush… just whenever you feel like it 💕<br />
        I just wanted to steal a little time with you 🌸
      </p>

      {/* Buttons */}
      <div className="flex items-center gap-6 flex-wrap justify-center min-h-[120px]">
        <button
          onClick={onYes}
          style={{ transform: `scale(${yesScale})` }}
          className="origin-center transition-transform duration-500 ease-out rounded-full bg-gradient-sunset px-10 py-4 text-xl font-bold text-white shadow-romantic hover:shadow-glow animate-heartbeat"
        >
          Yes 💕
        </button>

        {!yesHidden && (
          <button
            onClick={handleNo}
            style={
              noPos
                ? { transform: `translate(${noPos.x}px, ${noPos.y}px)` }
                : undefined
            }
            className="rounded-full border-2 border-romantic-pink/40 bg-white/60 backdrop-blur px-6 py-2 text-sm text-romantic-deep/70 transition-all duration-300 hover:bg-white"
          >
            {noIndex === 0 ? "No" : NO_MESSAGES[noIndex - 1]}
          </button>
        )}
      </div>

      {/* Final Message */}
      {yesHidden && (
        <p className="mt-10 font-display text-2xl text-romantic-deep animate-shimmer">
          Knew you'd say yes 😌💫<br />
          Now I owe you the best shake date ever 🥤💖
        </p>
      )}
    </div>
  );
};