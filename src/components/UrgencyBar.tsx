import React, { useState, useEffect } from 'react';
import { Flame, Clock } from 'lucide-react';

interface UrgencyBarProps {
  enabled?: boolean;
  text?: string;
  countdownHours?: number;
}

export const UrgencyBar: React.FC<UrgencyBarProps> = ({
  enabled = true,
  text = '🔥 আজকের বিশেষ অফারে সারা বাংলাদেশে ডেলিভারি সম্পূর্ণ ফ্রি! অফার শেষ হতে বাকি:',
  countdownHours = 3,
}) => {
  if (!enabled) return null;

  const [timeLeft, setTimeLeft] = useState({
    hours: countdownHours,
    minutes: 45,
    seconds: 20,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = countdownHours;
            }
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [countdownHours]);

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white text-xs sm:text-sm font-medium py-2 px-3 shadow-md sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 text-center">
        <span className="flex items-center gap-1 font-semibold">
          <Flame className="w-4 h-4 animate-bounce text-yellow-300" />
          {text}
        </span>
        <div className="inline-flex items-center gap-1 bg-black/30 px-2.5 py-0.5 rounded-full font-mono text-yellow-300 font-bold tracking-wider">
          <Clock className="w-3.5 h-3.5 mr-0.5 text-white" />
          <span>{pad(timeLeft.hours)}</span>:<span>{pad(timeLeft.minutes)}</span>:<span>{pad(timeLeft.seconds)}</span>
        </div>
      </div>
    </div>
  );
};
