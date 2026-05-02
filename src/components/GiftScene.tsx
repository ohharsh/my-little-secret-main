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
    tagline: "Because you bloom even in muddy days 💧🌸",
    sweet: [
      "A lotus rises through messy water and still looks divine… and I’m just the mud proudly supporting the masterpiece 🌸😌",
      "Some flowers are pretty. You? You’re the kind people write poems about and still feel they undersold it.",
      "If softness had a face, the universe would just point at you and whisper, ‘yeah, her.’",
      "Your existence is proof that grace can walk, talk, laugh and ruin my heart in one glance."
    ],
    funny: [],
  },
  {
    id: "cake",
    emoji: "🎂",
    name: "A Tin Cake",
    image: cakeImg,
    tagline: "Straight from your favourite spot in Vastrapur 🍰",
    sweet: [
      "I remember the little things you love — because the little things about you are my favourite things.",
      "You make ordinary days feel like someone’s birthday, and I’m just the lucky guest who never wants to leave.",
      "If happiness had a flavour, it would taste suspiciously like a tin cake shared with you.",
    ],
    funny: [
      "Cake has layers. You have layers. The difference is cake doesn’t make me forget my own name. 🎂🤡",
      "Calories don’t count when the cake is from your favourite place AND eaten while looking at you. Science. ✨"
    ],
  },
  {
    id: "ferrero",
    emoji: "🍫",
    name: "Ferrero Rocher",
    image: ferreroImg,
    tagline: "Golden, rare, slightly extra — basically you ✨",
    sweet: [
      "Wrapped in gold, hiding something even richer inside… are we still talking about the chocolate, or about you?",
      "You don’t just enter a room — you upgrade it. From ‘room’ to ‘moment’. From ‘moment’ to ‘memory’.",
    ],
    funny: [
      "You’re the human version of the gold foil — too shiny to ignore, too special to share. 🍫✨",
      "Eating one Ferrero is impossible. Looking at you once is also impossible. Coincidence? I think NOT. 🤔",
      "If smiles had a home, it would be your face. If chaos had a home, it would be my heart looking at that face. 💘",
    ],
  },
];

const FINALE = [
  "You are admired. You are adored. You are unreasonably special.",
  "And whoever made you clearly took their sweet time… and a few extra blessings. ✨",
];

export const GiftScene = () => {
  const [picked, setPicked] = useState<Gift | null>(null);

  if (picked) {
    const allQuotes = [...picked.sweet, ...picked.funny];

    return (
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12 text-center">
        
        {/* Image */}
        <div className="relative mb-6 animate-burst">
          <div className="absolute -inset-4 rounded-full bg-gradient-magic opacity-60 blur-2xl" />
          <img
            src={picked.image}
            alt={picked.name}
            className="relative h-56 w-56 md:h-72 md:w-72 rounded-full object-cover border-4 border-white shadow-romantic"
          />
        </div>

        {/* Title */}
        <h2 className="font-display text-5xl md:text-6xl text-romantic mb-2">
          {picked.name} for you {picked.emoji}
        </h2>

        {/* Tagline */}
        <p className="max-w-lg text-romantic-deep/80 italic text-lg mb-10">
          {picked.tagline}
        </p>

        {/* ✅ SINGLE COMBINED SECTION */}
        <div className="rounded-2xl bg-white/70 backdrop-blur border border-romantic-pink/30 p-6 text-left shadow-soft max-w-2xl w-full mb-8">
          <p className="font-display text-2xl text-romantic mb-4">
            Just for you 💖😜
          </p>

          <ul className="space-y-3">
            {allQuotes.map((l, i) => (
              <li key={i} className="text-romantic-deep/85 leading-relaxed">
                {l}
              </li>
            ))}
          </ul>
        </div>

        {/* Finale */}
        <div className="max-w-xl space-y-1 mb-8">
          {FINALE.map((l, i) => (
            <p
              key={i}
              className="font-display text-2xl md:text-3xl text-romantic-deep animate-shimmer"
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              {l}
            </p>
          ))}
        </div>

        {/* Back Button */}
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
        a tiny surprise space
      </p>

      <h2 className="font-display text-5xl md:text-6xl text-romantic mb-3">
        Pick a little gift 🎁
      </h2>

      <p className="text-romantic-deep/80 mb-12 max-w-md">
        Three tiny things, each carrying a piece of my affection 😌
      </p>

      {/* Gift Cards */}
      <div className="grid gap-6 md:grid-cols-3 max-w-5xl w-full">
        {GIFTS.map((g, i) => (
          <button
            key={g.id}
            onClick={() => setPicked(g)}
            style={{ animationDelay: `${i * 0.15}s` }}
            className="group relative overflow-hidden rounded-3xl bg-white/70 backdrop-blur border border-romantic-pink/30 shadow-soft hover:shadow-romantic transition-all duration-500 hover:-translate-y-2 animate-fade-in text-left"
          >
            <div className="relative h-52 overflow-hidden">
              <img
                src={g.image}
                alt={g.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-romantic-deep/40 to-transparent" />
              <div className="absolute top-3 right-3 text-3xl">
                {g.emoji}
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-display text-3xl text-romantic mb-1">
                {g.name}
              </h3>
              <p className="text-sm text-romantic-deep/70">
                {g.tagline}
              </p>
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