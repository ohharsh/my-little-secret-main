import { useMemo, useState } from "react";
import { Confetti, Petal, Sparkle } from "./Decor";

const LETTER_LINES = [
  { text: "Dear Nushi,", display: true },
  { text: "" },
  { text: "Happy Birthday!", display: true },
  { text: "" },
  { text: "Another year older, and somehow still the person who makes every plan more fun." },
  { text: "" },
  { text: "I hope this year brings you new places to explore, great food at every stop," },
  { text: "and the kind of laughing that makes your stomach hurt." },
  { text: "" },
  { text: "Keep being curious, a little unpredictable," },
  { text: "and completely, unapologetically yourself." },
  { text: "" },
  { text: "Also, thank you. For everything, and for every little effort you put in," },
  { text: "even the ones you think nobody notices. I notice." },
  { text: "I know I don't always do the same for you, and I'm not great at saying this out loud," },
  { text: "so I'm writing it down instead: it means a lot more than I show." },
  { text: "" },
  { text: "Thank you for being you. Everything is a lot more fun with you around." },
  { text: "" },
  { text: "Have the best birthday, Nushi.", display: true },
  { text: "" },
  { text: "Someone who's really glad you were born", signature: true },
];

export const LetterScene = () => {
  const [opened, setOpened] = useState(false);

  const petals = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 12 + Math.random() * 10,
        size: 14 + Math.random() * 16,
        drift: (Math.random() - 0.5) * 200,
      })),
    []
  );

  return (
    <section className="relative w-full flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      {/* Drifting petals (only when open) */}
      {opened && <Confetti />}
      {opened && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
          {petals.map((p) => (
            <span
              key={p.id}
              className="absolute z-50 animate-petal"
              style={{
                left: `${p.left}%`,
                top: 0,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
                ["--petal-x" as never]: `${p.drift}px`,
              }}
            >
              <Petal size={p.size} tone={p.id} />
            </span>
          ))}
        </div>
      )}

      {!opened ? (
        <ClosedEnvelope onOpen={() => setOpened(true)} />
      ) : (
        <OpenLetter onClose={() => setOpened(false)} />
      )}
    </section>
  );
};

/* ---------------- Closed envelope ---------------- */

const ClosedEnvelope = ({ onOpen }: { onOpen: () => void }) => (
  <div className="relative z-10 flex flex-col items-center text-center">
    <p className="mb-2 text-xs uppercase tracking-[0.45em] text-romantic-deep/60">
      a little birthday note
    </p>
    <h2 className="font-display text-5xl md:text-6xl text-romantic mb-4">
      A letter for <span className="font-script text-rose-gold">Nushi</span>
    </h2>
    <p className="text-romantic-deep/75 max-w-md mb-12 italic">
      A few birthday wishes, written down just for you.
    </p>

    <button
      onClick={onOpen}
      aria-label="Open the letter"
      className="group relative animate-envelope-arrive focus:outline-none"
    >
      {/* Soft ambient glow behind the envelope */}
      <div className="absolute -inset-10 rounded-full bg-gradient-magic opacity-50 blur-3xl animate-twinkle" />

      <div className="relative animate-envelope-float">
        <div className="rounded-2xl animate-glow-pulse">
          <EnvelopeArt />
        </div>
      </div>

      {/* Sparkles around envelope */}
      <span className="absolute -top-3 -left-5 animate-twinkle"><Sparkle size={22} /></span>
      <span className="absolute -top-5 right-3 animate-twinkle" style={{ animationDelay: "0.6s" }}><Sparkle size={14} /></span>
      <span className="absolute bottom-10 -right-7 animate-twinkle" style={{ animationDelay: "1.2s" }}><Sparkle size={20} /></span>
      <span className="absolute bottom-6 -left-3 animate-twinkle" style={{ animationDelay: "1.8s" }}><Petal size={18} /></span>

      <p className="mt-8 text-xs uppercase tracking-[0.4em] text-romantic-deep/60 group-hover:text-romantic-deep transition">
        tap to open
      </p>
    </button>
  </div>
);

const EnvelopeArt = () => (
  <div
    className="relative w-72 h-48 md:w-96 md:h-64 rounded-2xl overflow-hidden"
    style={{
      background:
        "linear-gradient(135deg, hsl(var(--romantic-blush)) 0%, white 50%, hsl(var(--romantic-cream)) 100%)",
      border: "1px solid hsl(var(--romantic-pink) / 0.4)",
    }}
  >
    {/* Paper texture envelope body shading */}
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(180deg, transparent 50%, hsl(var(--romantic-blush) / 0.6) 100%)",
      }}
    />

    {/* Bottom-left to center diagonal (envelope fold) */}
    <div
      className="absolute inset-x-0 bottom-0 h-1/2"
      style={{
        background:
          "linear-gradient(45deg, transparent 49%, hsl(var(--romantic-pink) / 0.15) 50%, transparent 51%), linear-gradient(-45deg, transparent 49%, hsl(var(--romantic-pink) / 0.15) 50%, transparent 51%)",
      }}
    />

    {/* Top flap */}
    <div
      className="absolute inset-x-0 top-0"
      style={{
        height: "62%",
        background:
          "linear-gradient(135deg, hsl(var(--romantic-rose)) 0%, hsl(var(--romantic-pink)) 100%)",
        clipPath: "polygon(0 0, 100% 0, 50% 100%)",
        boxShadow: "inset 0 -20px 30px hsl(350 70% 40% / 0.2)",
      }}
    />

    {/* Wax seal */}
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-white text-2xl md:text-3xl font-display"
      style={{
        background:
          "radial-gradient(circle at 30% 30%, hsl(350 45% 72%), hsl(350 38% 45%) 70%, hsl(350 35% 30%) 100%)",
        boxShadow:
          "0 4px 12px hsl(350 70% 30% / 0.5), inset 0 -3px 6px hsl(350 70% 25% / 0.6), inset 0 3px 6px hsl(350 90% 80% / 0.6)",
      }}
    >
      ♥
    </div>
  </div>
);

/* ---------------- Open letter overlay ---------------- */

const OpenLetter = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-4 py-8 bg-romantic-deep/40 backdrop-blur-md animate-fade-in">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-romantic-pink/30 blur-3xl animate-twinkle" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-romantic-gold/20 blur-3xl animate-twinkle" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative w-full max-w-2xl perspective-letter">
        {/* Envelope back panel */}
        <div className="relative mx-auto w-full h-[32rem] md:h-[36rem]">
          {/* Envelope body */}
          <div
            className="absolute inset-x-0 bottom-0 h-[55%] rounded-b-2xl"
            style={{
              background:
                "linear-gradient(180deg, hsl(var(--romantic-blush)) 0%, white 100%)",
              boxShadow:
                "0 30px 80px -20px hsl(350 70% 30% / 0.5), inset 0 -2px 0 hsl(var(--romantic-pink) / 0.3)",
            }}
          />

          {/* Broken seal halves flying apart */}
          <div
            className="absolute left-1/2 top-[44%] -translate-x-1/2 w-8 h-14 origin-right animate-seal-left"
            style={{
              background: "linear-gradient(135deg, hsl(350 45% 70%), hsl(350 38% 40%))",
              clipPath: "polygon(100% 0, 100% 100%, 0 50%)",
              borderRadius: "0 4px 4px 0",
            }}
          />
          <div
            className="absolute left-1/2 top-[44%] w-8 h-14 origin-left animate-seal-right"
            style={{
              background: "linear-gradient(135deg, hsl(350 45% 70%), hsl(350 38% 40%))",
              clipPath: "polygon(0 0, 100% 50%, 0 100%)",
              borderRadius: "4px 0 0 4px",
            }}
          />

          {/* Open flap (folded back) */}
          <div
            className="absolute inset-x-0 top-0 animate-flap-open"
            style={{
              height: "55%",
              background:
                "linear-gradient(135deg, hsl(var(--romantic-rose)) 0%, hsl(var(--romantic-pink)) 100%)",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              boxShadow: "inset 0 -20px 40px hsl(350 70% 35% / 0.3)",
              backfaceVisibility: "visible",
            }}
          />

          {/* Letter paper rising out */}
          <div className="absolute inset-x-3 top-2 bottom-3 animate-letter-rise">
            <div
              className="relative h-full overflow-y-auto rounded-xl px-6 py-8 md:px-12 md:py-10 text-left"
              style={{
                background:
                  "linear-gradient(180deg, hsl(var(--romantic-cream)) 0%, hsl(40 70% 92%) 100%)",
                border: "1px solid hsl(var(--romantic-gold) / 0.4)",
                boxShadow:
                  "0 25px 50px -10px hsl(350 60% 30% / 0.4), inset 0 0 60px hsl(40 70% 80% / 0.3)",
              }}
            >
              {/* Subtle ruled lines */}
              <div
                className="absolute inset-0 opacity-[0.08] pointer-events-none rounded-xl"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent 0, transparent 31px, hsl(var(--romantic-deep)) 32px)",
                }}
              />
              {/* Side margin line */}
              <div className="absolute left-8 md:left-14 top-4 bottom-4 w-px bg-romantic-pink/30 pointer-events-none" />

              <div className="relative">
                {LETTER_LINES.map((line, i) => {
                  const className = line.signature
                    ? "font-script text-3xl md:text-4xl text-rose-gold text-right mb-2 animate-line-reveal"
                    : line.display
                      ? "font-display text-3xl md:text-4xl text-romantic mb-2 animate-line-reveal"
                      : "text-romantic-deep/85 leading-relaxed mb-2 md:text-[17px] animate-line-reveal";
                  return (
                    <p
                      key={i}
                      className={className}
                      style={{ animationDelay: `${1.7 + i * 0.22}s` }}
                    >
                      {line.text || "\u00A0"}
                    </p>
                  );
                })}

                {/* Final heart flourish */}
                <div className="flex justify-end mt-6">
                  <div
                    className="animate-heart-pop w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, hsl(350 45% 75%), hsl(350 38% 48%))",
                      boxShadow: "0 8px 20px hsl(350 70% 35% / 0.5)",
                      animationDelay: `${1.7 + LETTER_LINES.length * 0.22 + 0.3}s`,
                    }}
                  >
                    ♥
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <button
            onClick={onClose}
            className="rounded-full bg-white/80 backdrop-blur border-2 border-romantic-pink/40 px-6 py-2 text-romantic-deep hover:bg-white hover:scale-105 transition-all duration-300"
          >
            Close letter
          </button>
        </div>
      </div>
    </div>
  );
};
