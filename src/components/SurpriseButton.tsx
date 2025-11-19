import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Gift } from "lucide-react";

interface SurpriseButtonProps {
  onReveal: () => void;
}

export const SurpriseButton = ({ onReveal }: SurpriseButtonProps) => {
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [clicked, setClicked] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleClick = (e: React.MouseEvent) => {
    if (clicked) return;
    
    setClicked(true);
    
    // Play background music
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log('Audio play failed:', err));
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Create heart burst
    const newHearts = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: centerX + (Math.random() - 0.5) * 200,
      y: centerY + (Math.random() - 0.5) * 200,
    }));

    setHearts(newHearts);

    setTimeout(() => {
      onReveal();
    }, 500);

    setTimeout(() => {
      setHearts([]);
    }, 1000);
  };

  return (
    <>
      <audio 
        ref={audioRef} 
        loop 
        src="https://assets.mixkit.co/music/preview/mixkit-dreaming-big-31.mp3"
      />
      
      <Button
        onClick={handleClick}
        disabled={clicked}
        className="relative px-12 py-6 text-lg font-semibold bg-gradient-to-r from-romantic-rose to-romantic-pink text-primary-foreground hover:from-romantic-pink hover:to-romantic-rose transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 animate-glow"
      >
        <Gift className="mr-2 h-6 w-6" />
        Click here abb
      </Button>

      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="fixed text-4xl text-primary pointer-events-none z-50 animate-heart-burst"
          style={{
            left: `${heart.x}px`,
            top: `${heart.y}px`,
          }}
        >
          ❤
        </div>
      ))}
    </>
  );
};
