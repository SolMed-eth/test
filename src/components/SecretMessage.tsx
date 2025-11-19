import { useEffect, useState } from "react";

export const SecretMessage = () => {
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate sparkles around the message
    const newSparkles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="relative max-w-2xl mx-auto px-4 sm:px-6 animate-fade-in-up">
      {/* Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute text-warm-gold"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              animationDelay: `${sparkle.delay}s`,
            }}
          >
            <span className="animate-sparkle text-xl">✨</span>
          </div>
        ))}
      </div>

      {/* Message */}
      <div className="relative bg-card/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border-2 border-primary/30 hover:border-primary/50 transition-all duration-500">
        <div className="space-y-4 text-foreground font-serif leading-relaxed">
          <p className="text-lg">
            <strong>Hello Fatima.</strong><br />
            It's your birthday.<br />
            And while I don't really care about birthdays in general… when it comes to the very few people I actually love in this world, I see it as a chance to express it.<br />
            And today, it's your turn.
          </p>
          
          <p className="text-lg">
            I want you to know that I love you.<br />
            You're a special person to me.
          </p>
          
          <p className="text-lg">
            If we went back in time, I'd still choose you.<br />
            I've talked to many people, but nothing ever felt like you.<br />
            Only if you could see yourself the way I see you.
          </p>
          
          <p className="text-lg">
            Yeah… that was a quick message. Today was a bit busy.<br />
            But if you're reading this, it means I still managed to make this little surprise for you my love.<br />
            I hope you like it.
          </p>
        </div>
        
        {/* Signature at bottom right */}
        <div className="mt-12 pt-8 border-t border-primary/20 text-right">
          <p className="text-sm text-muted-foreground mb-3 font-medium tracking-wide">NOV. 19, 2025</p>
          <div className="space-y-1">
            <p className="text-2xl md:text-3xl font-bold text-foreground/80">
              Mohammed to
            </p>
            <p className="text-4xl md:text-5xl font-black bg-gradient-to-r from-romantic-rose via-romantic-pink to-warm-gold bg-clip-text text-transparent drop-shadow-2xl animate-glow tracking-wide">
              Fatima
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
