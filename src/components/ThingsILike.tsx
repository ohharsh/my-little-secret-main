import { Ornament, Petal, Sparkle } from "./Decor";

const THINGS = ["Your sass", "Your humour", "The eye roll", "Your comebacks", "Chaotic & dramatic"];

const NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export const ThingsILike = () => (
  <section className="relative z-10 flex flex-col items-center px-6 py-20 text-center">
    <p className="mb-3 text-xs uppercase tracking-[0.45em] text-romantic-deep/60">in no particular order</p>
    <h2 className="font-display text-5xl text-romantic md:text-6xl">Things I like about you</h2>
    <Ornament className="my-8" />

    <div className="flex w-full max-w-5xl flex-wrap justify-center gap-6">
      {THINGS.map((title, i) => (
        <div
          key={title}
          style={{ animationDelay: `${i * 0.12}s` }}
          className="group paper relative h-52 w-full animate-fade-in rounded-[1.75rem] p-2 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-romantic sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
        >
          {/* Double gold frame */}
          <div className="absolute inset-2 rounded-[1.35rem] border border-romantic-gold/45" />
          <div className="absolute inset-[0.9rem] rounded-[1.05rem] border border-romantic-gold/20" />

          {/* Corner sparkles */}
          <Sparkle size={10} className="absolute left-5 top-5 opacity-70" />
          <Sparkle size={10} className="absolute right-5 bottom-5 opacity-70" />

          {/* Petal accent */}
          <span className="absolute right-6 top-5 rotate-12 opacity-80 transition-transform duration-700 group-hover:rotate-[40deg]">
            <Petal size={20} tone={i} />
          </span>

          <div className="relative flex h-full flex-col items-center justify-center px-6">
            <span className="font-display text-sm italic tracking-[0.3em] text-romantic-gold">
              No. {NUMERALS[i]}
            </span>
            <h3 className="font-script text-rose-gold mt-1 text-4xl leading-tight md:text-[2.6rem]">{title}</h3>
            <div className="mt-3 flex items-center gap-2" aria-hidden="true">
              <div className="h-px w-8 bg-romantic-gold/50 transition-all duration-500 group-hover:w-14" />
              <Sparkle size={9} className="transition-transform duration-700 group-hover:rotate-180" />
              <div className="h-px w-8 bg-romantic-gold/50 transition-all duration-500 group-hover:w-14" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);
