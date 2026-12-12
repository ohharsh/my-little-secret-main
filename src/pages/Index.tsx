import { FloatingHearts } from "@/components/FloatingHearts";
import { GiftScene } from "@/components/GiftScene";

const Index = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-dreamy">
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-romantic-pink/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-romantic-gold/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-romantic-rose/20 blur-3xl" />
      <FloatingHearts count={24} />
      <div className="animate-fade-in">
        <GiftScene />
      </div>
    </main>
  );
};

export default Index;
