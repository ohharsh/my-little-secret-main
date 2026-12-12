import { FloatingPetals } from "@/components/FloatingPetals";
import { GiftScene } from "@/components/GiftScene";
import { LetterScene } from "@/components/LetterScene";
import { ThingsILike } from "@/components/ThingsILike";

const Index = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-dreamy">
      <div className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-romantic-rose/30 blur-3xl" />
      <div className="pointer-events-none absolute top-[40rem] -right-40 h-[28rem] w-[28rem] rounded-full bg-romantic-gold/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-romantic-blush/60 blur-3xl" />
      <FloatingPetals count={20} />
      <div className="animate-fade-in">
        <GiftScene />
        <ThingsILike />
        <LetterScene />
        <footer className="relative z-10 pb-12 text-center text-xs uppercase tracking-[0.4em] text-romantic-deep/40">
          made for nushi
        </footer>
      </div>
    </main>
  );
};

export default Index;
