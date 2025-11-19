import { useState } from "react";
import { FloatingHearts } from "@/components/FloatingHearts";
import { AnimatedCat } from "@/components/AnimatedCat";
import { SurpriseButton } from "@/components/SurpriseButton";
import { SecretMessage } from "@/components/SecretMessage";
import { Countdown } from "@/components/Countdown";

const Index = () => {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated gradient background */}
      <div
        className="fixed inset-0 -z-10 animate-gradient-shift"
        style={{
          background: "linear-gradient(-45deg, hsl(var(--romantic-pink)), hsl(var(--cream)), hsl(var(--soft-purple)), hsl(var(--romantic-rose)))",
          backgroundSize: "400% 400%",
        }}
      />

      {/* Floating hearts */}
      <FloatingHearts />

      {/* Animated cat */}
      <AnimatedCat />

      {/* Guitar emoji */}
      <div className="fixed top-8 right-8 z-10 text-4xl opacity-70 drop-shadow-lg">
        🎸
      </div>

      {/* Main content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {/* My Love at top */}
        <div className="text-2xl md:text-3xl font-serif text-foreground mb-4 animate-fade-in-up opacity-80">
          My Love
        </div>
        
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-8 text-foreground animate-fade-in-up drop-shadow-lg">
          It's your birthday
        </h1>

        {/* Countdown */}
        <Countdown />

        {/* Surprise button or message */}
        <div className="flex flex-col items-center gap-8 w-full mt-8">
          {!revealed ? (
            <SurpriseButton onReveal={() => setRevealed(true)} />
          ) : (
            <SecretMessage />
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
