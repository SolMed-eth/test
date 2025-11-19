import { useState, useEffect } from "react";

export const AnimatedCat = () => {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 3500);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div className="fixed bottom-8 left-8 z-10">
      <div className="relative text-6xl animate-tail-wag">
        {isBlinking ? "😑" : "🐱"}
      </div>
    </div>
  );
};
