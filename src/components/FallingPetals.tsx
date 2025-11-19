import { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: number;
  animationDuration: number;
  animationDelay: number;
  size: number;
}

export const FallingPetals = () => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDuration: 8 + Math.random() * 7,
      animationDelay: Math.random() * 5,
      size: 20 + Math.random() * 15,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute text-romantic-rose opacity-70"
          style={{
            left: `${petal.left}%`,
            top: "-10%",
            fontSize: `${petal.size}px`,
            animation: `fall ${petal.animationDuration}s linear infinite`,
            animationDelay: `${petal.animationDelay}s`,
          }}
        >
          🌸
        </div>
      ))}
    </div>
  );
};
