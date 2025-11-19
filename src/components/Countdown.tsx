import { useEffect, useState } from "react";

export const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      
      const difference = tomorrow.getTime() - now.getTime();
      
      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      
      setTimeLeft({ hours, minutes, seconds });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-center mb-8 animate-fade-in-up">
      <p className="text-sm text-muted-foreground mb-2">Time until midnight</p>
      <div className="flex gap-3 justify-center items-center">
        <div className="bg-card/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-primary/20">
          <div className="text-2xl font-bold text-foreground">{String(timeLeft.hours).padStart(2, '0')}</div>
          <div className="text-xs text-muted-foreground">hours</div>
        </div>
        <div className="text-2xl text-foreground">:</div>
        <div className="bg-card/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-primary/20">
          <div className="text-2xl font-bold text-foreground">{String(timeLeft.minutes).padStart(2, '0')}</div>
          <div className="text-xs text-muted-foreground">minutes</div>
        </div>
        <div className="text-2xl text-foreground">:</div>
        <div className="bg-card/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-primary/20">
          <div className="text-2xl font-bold text-foreground">{String(timeLeft.seconds).padStart(2, '0')}</div>
          <div className="text-xs text-muted-foreground">seconds</div>
        </div>
      </div>
    </div>
  );
};
