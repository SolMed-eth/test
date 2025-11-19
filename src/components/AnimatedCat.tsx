import { useState, useEffect } from "react";
import catImage from "@/assets/cat.png";

export const AnimatedCat = () => {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 4000);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div className="fixed bottom-8 left-8 z-10">
      <div className="relative">
        <img
          src={catImage}
          alt="Cute cat"
          className="w-24 h-24 object-contain drop-shadow-lg"
        />
        <div
          className="absolute bottom-2 right-2 origin-bottom-right"
          style={{
            animation: "tail-wag 3s ease-in-out infinite",
          }}
        >
          {/* Tail element */}
          <div className="w-2 h-8 bg-gradient-to-b from-romantic-rose to-transparent rounded-full opacity-60" />
        </div>
        {isBlinking && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1 h-8 bg-foreground opacity-80" />
          </div>
        )}
      </div>
    </div>
  );
};
