import { useState } from "react";
import { LetterScene } from "./LetterScene";

type Gift = {
  id: string;
  emoji: string;
  name: string;
  tagline: string;
  sweet: string[];
  funny: string[];
  backdrop: string;
};

const GIFTS: Gift[] = [
  {
    id: "pani-puri",
    emoji: "🥣",
    name: "Pani Puri",
    tagline: "Because happiness is round, crispy, and full of spicy water.",
    backdrop: "from-amber-200/80 via-orange-100 to-yellow-50",
    sweet: [
      "A birthday without your favourite pani puri would be a pretty incomplete celebration.",
      "May life always serve you the perfect balance of sweet, spicy, and a little extra tangy.",
    ],
    funny: [
      "Important question: are you a one-by-one pani puri person or do you trust the vendor with the last one? Choose wisely. 😂",
      "Calories don't count on birthdays. Especially when the pani puri is this good.",
    ],
  },
  {
    id: "plushy",
    emoji: "🧸",
    name: "A Plushy",
    tagline: "A soft little hug for whenever you need one.",
    backdrop: "from-rose-200/80 via-pink-100 to-orange-50",
    sweet: [
      "For the days when you need a hug but I'm not around, here's a tiny, fluffy substitute.",
      "May you always feel cared for, appreciated, and surrounded by the softest things in life.",
    ],
    funny: [
      "It is officially your new cuddle buddy. I expect absolutely no jealousy from you. 😌",
      "Unlike people, this one will never argue about where to eat.",
    ],
  },
  {
    id: "flowers",
    emoji: "💐",
    name: "Flowers",
    tagline: "A little colour for someone who brightens things up.",
    backdrop: "from-fuchsia-200/70 via-pink-100 to-violet-50",
    sweet: [
      "Flowers don't need a reason to be lovely. Neither do you.",
      "I hope your year blooms with new adventures, happy surprises, and a hundred little reasons to smile.",
    ],
    funny: [
      "They'll look lovely, but let's be honest — they're still competing with you. 🌷",
      "No need to put them on your best behaviour. They're already trying to impress you.",
    ],
  },
];

export const GiftScene = () => {
  const [picked, setPicked] = useState<Gift | null>(null);

  if (picked) {
    const allQuotes = [...picked.sweet, ...picked.funny];

    return (
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12 text-center">
        <div className={`relative mb-6 flex h-56 w-56 md:h-72 md:w-72 items-center justify-center rounded-full bg-gradient-to-br ${picked.backdrop} shadow-romantic animate-burst`}>
          <div className="absolute -inset-4 rounded-full bg-gradient-magic opacity-50 blur-2xl" />
          <span className="relative select-none text-8xl md:text-9xl" role="img" aria-label={picked.name}>
            {picked.emoji}
          </span>
        </div>

        <h2 className="font-display text-5xl md:text-6xl text-romantic mb-2">
          {picked.name} for you {picked.emoji}
        </h2>
        <p className="max-w-lg text-romantic-deep/80 italic text-lg mb-10">
          {picked.tagline}
        </p>

        <div className="rounded-2xl bg-white/70 backdrop-blur border border-romantic-pink/30 p-6 text-left shadow-soft max-w-2xl w-full mb-8">
          <p className="font-display text-2xl text-romantic mb-4">
            A few words, just for you 💖
          </p>
          <ul className="space-y-3">
            {allQuotes.map((line, i) => (
              <li key={i} className="text-romantic-deep/85 leading-relaxed">
                {line}
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => setPicked(null)}
          className="rounded-full bg-white/70 backdrop-blur border-2 border-romantic-pink/40 px-6 py-2 text-romantic-deep hover:bg-white transition"
        >
          Pick another 💕
        </button>
      </div>
    );
  }

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12 text-center">
      <p className="mb-3 text-sm uppercase tracking-[0.4em] text-romantic-deep/70">
        made with a little extra thought
      </p>
      <h1 className="font-display text-5xl md:text-6xl text-romantic mb-3">
        Happy Birthday, Nushi! ❤️
      </h1>
      <h2 className="font-display text-3xl md:text-4xl text-romantic mb-4">
        Your little corner of the internet 🎀
      </h2>
      <p className="text-romantic-deep/80 mb-12 max-w-md">
        Three tiny gifts, a few silly lines, and a birthday note. Explore in any order — no instructions, no quizzes. Just enjoy. 😊
      </p>

      <div className="grid gap-6 md:grid-cols-3 max-w-5xl w-full">
        {GIFTS.map((gift, i) => (
          <button
            key={gift.id}
            onClick={() => setPicked(gift)}
            style={{ animationDelay: `${i * 0.15}s` }}
            className="group relative overflow-hidden rounded-3xl bg-white/70 backdrop-blur border border-romantic-pink/30 shadow-soft hover:shadow-romantic transition-all duration-500 hover:-translate-y-2 animate-fade-in text-left"
          >
            <div className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${gift.backdrop}`}>
              <span className="select-none text-8xl transition-transform duration-500 group-hover:scale-110" role="img" aria-label={gift.name}>
                {gift.emoji}
              </span>
              <span className="absolute right-3 top-3 text-2xl">✨</span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-3xl text-romantic mb-1">
                {gift.name}
              </h3>
              <p className="text-sm text-romantic-deep/70">{gift.tagline}</p>
              <p className="mt-4 text-sm text-romantic/80">Open your gift →</p>
            </div>
          </button>
        ))}
      </div>

      <div className="w-full mt-16">
        <LetterScene />
      </div>
    </div>
  );
};
