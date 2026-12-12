import { useState } from "react";
import { Ornament, Photo, Sparkle } from "./Decor";

type Gift = {
  id: string;
  photo: string;
  name: string;
  tagline: string;
  lines: string[];
  tilt: string;
  focus?: string;
};

const GIFTS: Gift[] = [
  {
    id: "pani-puri",
    photo: "/photos/pani-puri.jpg",
    name: "Pani Puri",
    tagline: "Round, crunchy, a little chaotic. Basically you, in snack form.",
    tilt: "-rotate-2",
    lines: [
      "Spicy enough to make your eyes water, and you still can't resist going back for more.",
      "Tears in your eyes, nose running, still saying \"bhaiya, ek aur.\" Honestly, respect.",
      "A little spicy, a little sweet, and impossible to resist. Sounds like someone I know.",
    ],
  },
  {
    id: "plushy",
    photo: "/photos/plushy.jpg",
    focus: "object-[50%_85%]",
    name: "A Plushy",
    tagline: "A very soft, very patient listener. Available all day, every day.",
    tilt: "rotate-1",
    lines: [
      "It will listen to every single rant and never once reply with \"Thik hai, chalo...\"",
      "Hug it when you're happy, squeeze it when you're annoyed. It knew what it signed up for.",
      "It comes with sunglasses, so it's already cooler than most people you know.",
      "For the days you need a hug and nobody's around, here's a fluffy backup.",
    ],
  },
  {
    id: "flowers",
    photo: "/photos/flowers.jpg",
    name: "Flowers",
    tagline: "Some colour for someone who already brings plenty of her own.",
    tilt: "-rotate-1",
    lines: [
      "Confession: flowers were never really my thing. But you love them, so here they are.",
      "And honestly, now I get it. Bright, colourful, and they make everything around them feel a little happier. Remind you of anyone?",
      "Fair warning: they will try to look better than you in photos. They will lose.",
    ],
  },
];

const GiftDetail = ({ gift, onBack }: { gift: Gift; onBack: () => void }) => (
  <div
    role="dialog"
    aria-modal="true"
    aria-label={gift.name}
    className="bg-gradient-dreamy fixed inset-0 z-40 flex flex-col items-center overflow-y-auto px-6 py-16 text-center animate-fade-in md:justify-center"
  >
    <p className="mb-6 text-xs uppercase tracking-[0.45em] text-romantic-deep/60">your gift</p>

    <div className="grid w-full max-w-5xl items-center gap-10 md:grid-cols-2">
      <div className={`polaroid mx-auto w-64 md:w-80 ${gift.tilt}`}>
        <Photo src={gift.photo} alt={gift.name} className={`aspect-[4/5] w-full ${gift.focus ?? ""}`} />
        <p className="font-script pt-3 text-2xl text-romantic-deep/80">{gift.name}</p>
      </div>

      <div className="paper rounded-2xl border border-romantic-gold/30 p-8 text-left shadow-soft md:p-10">
        <h2 className="font-display text-5xl text-romantic md:text-6xl">{gift.name}</h2>
        <p className="font-display mt-2 text-xl italic text-romantic-deep/70">{gift.tagline}</p>
        <div className="gold-rule my-6" />
        <ul className="space-y-4">
          {gift.lines.map((line, i) => (
            <li
              key={i}
              className="flex gap-3 leading-relaxed text-romantic-deep/85 animate-line-reveal"
              style={{ animationDelay: `${0.2 + i * 0.15}s` }}
            >
              <Sparkle size={12} className="mt-1.5 shrink-0" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <button
      onClick={onBack}
      className="mt-12 rounded-full border border-romantic-gold/50 bg-white/70 px-8 py-2.5 text-sm tracking-wide text-romantic-deep backdrop-blur transition hover:bg-white hover:shadow-soft"
    >
      Back to all gifts
    </button>
  </div>
);

export const GiftScene = () => {
  const [picked, setPicked] = useState<Gift | null>(null);

  return (
    <>
    {picked && <GiftDetail gift={picked} onBack={() => setPicked(null)} />}
    <section className="relative z-10 flex flex-col items-center px-6 pt-20 pb-12 text-center">
      <h1 className="font-display text-5xl leading-tight text-romantic md:text-7xl">
        Happy Birthday,
      </h1>
      <p className="font-script text-rose-gold mt-2 px-6 pb-4 text-7xl leading-normal md:text-9xl">Nushi</p>
      <Ornament className="my-8" />
      <p className="max-w-lg text-lg leading-relaxed text-romantic-deep/75">
        Three small gifts, a few things worth saying, and one letter at the end.
        Open them in any order. There's no wrong way to do this.
      </p>

      <div className="mt-16 grid w-full max-w-5xl gap-12 md:grid-cols-3 md:gap-8">
        {GIFTS.map((gift, i) => (
          <button
            key={gift.id}
            onClick={() => setPicked(gift)}
            style={{ animationDelay: `${i * 0.15}s` }}
            className={`polaroid group mx-auto w-64 animate-fade-in text-center transition-all duration-500 hover:-translate-y-2 hover:rotate-0 hover:shadow-romantic md:w-full ${gift.tilt}`}
          >
            <div className="overflow-hidden">
              <Photo
                src={gift.photo}
                alt={gift.name}
                className={`aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-105 ${gift.focus ?? ""}`}
              />
            </div>
            <p className="font-script pt-3 text-3xl text-romantic-deep">{gift.name}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-romantic-deep/50 transition group-hover:text-romantic-deep/80">
              open
            </p>
          </button>
        ))}
      </div>
    </section>
    </>
  );
};
