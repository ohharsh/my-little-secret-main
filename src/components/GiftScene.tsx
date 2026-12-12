import { useState } from "react";
import lotusImg from "@/assets/gifts/lotus.jpg";
import cakeImg from "@/assets/gifts/cake.jpg";
import ferreroImg from "@/assets/gifts/ferrero.jpg";
import { LetterScene } from "./LetterScene";

type Gift = {
  id: string;
  emoji: string;
  name: string;
  image: string;
  tagline: string;
  sweet: string[];
  funny: string[];
};

const GIFTS: Gift[] = [
  {
    id: "lotus",
    emoji: "🌸",
    name: "A Lotus",
    image: lotusImg,
    tagline: "A little flower for someone who makes things brighter.",
    sweet: [
      "A lotus manages to bloom through all kinds of mess. A pretty good reminder that lovely things can grow anywhere. 🌸",
      "You have a way of making the people around you feel a little lighter. I hope you never forget that.",
      "A small flower for a person who is genuinely one of a kind.",
    ],
    funny: [
      "Please accept this flower. It requires less watering than a real one, and I require less gardening knowledge. 😌",
    ],
  },
  {
    id: "cake",
    emoji: "🎂",
    name: "A Tin Cake",
    image: cakeImg,
    tagline: "A little birthday happiness from your favourite spot in Vastrapur 🍰",
    sweet: [
      "I remembered this one because I remember the little things you like. And those little things matter.",
      "I hope your day has good cake, great company, and plenty of reasons to smile.",
    ],
    funny: [
      "Cake has layers. You have layers. At least the cake comes with clear instructions. 🎂",
      "Birthday calories are on vacation. Please don't question the science.",
    ],
  },
  {
    id: "ferrero",
    emoji: "🍫",
    name: "Ferrero Rocher",
    image: ferreroImg,
    tagline: "A little golden something for a pretty special person ✨",
    sweet: [
      "A little golden treat for someone who brings her own sparkle.",
      "You make ordinary moments feel memorable. That's a pretty lovely thing to be able to do.",
    ],
    funny: [
      "I considered getting you something less fancy, but then I remembered who we're talking about. 😌",
      "Sharing is caring. But I'm not judging if you keep every single one.",
    ],
  },
];

export const GiftScene = () => {
  const [picked, setPicked] = useState<Gift | null>(null);

  if (picked) {
    const allQuotes = [...picked.sweet, ...picked.funny];

    return (
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12 text-center">
        <div className="relative mb-6 animate-burst">
          <div className="absolute -inset-4 rounded-full bg-gradient-magic opacity-60 blur-2xl" />
          <img
            src={picked.image}
            alt={picked.name}
            className="relative h-56 w-56 md:h-72 md:w-72 rounded-full object-cover border-4 border-white shadow-romantic"
          />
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
            <div className="relative h-52 overflow-hidden">
              <img
                src={gift.image}
                alt={gift.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-romantic-deep/40 to-transparent" />
              <div className="absolute top-3 right-3 text-3xl">{gift.emoji}</div>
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
