import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const Countdown = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Valentine's Day 2026 (next or current)
    const valentinesDay = new Date("2026-02-14T00:00:00").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = valentinesDay - now;

      if (distance < 0) {
        // If Valentine's Day has passed, set next year
        const nextValentines = new Date("2027-02-14T00:00:00").getTime();
        const nextDistance = nextValentines - now;

        const days = Math.floor(nextDistance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (nextDistance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor(
          (nextDistance % (1000 * 60 * 60)) / (1000 * 60),
        );
        const seconds = Math.floor((nextDistance % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimerBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-gradient-to-br from-rose-300 to-red-400 rounded-xl px-6 py-4 md:px-8 md:py-6 shadow-lg border-2 border-pink-200 min-w-24 md:min-w-32">
        <p className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
          {String(value).padStart(2, "0")}
        </p>
      </div>
      <p className="text-pink-600 font-semibold mt-2 text-sm md:text-base font-body">
        {label}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center max-w-2xl animate-fade-in">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-red-500 mb-12 drop-shadow-lg animate-slide-up font-heading">
          Valentine's Day aane mein bas…
        </h1>

        {/* Timer */}
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-pink-200 mb-12 animate-slide-up">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 justify-items-center">
            <TimerBox value={timeLeft.days} label="Days" />
            <TimerBox value={timeLeft.hours} label="Hours" />
            <TimerBox value={timeLeft.minutes} label="Minutes" />
            <TimerBox value={timeLeft.seconds} label="Seconds" />
          </div>
        </div>

        {/* Floating hearts */}
        <div className="flex justify-center gap-6 text-3xl mb-12 animate-pulse">
          <span>💕</span>
          <span>❤️</span>
          <span>💖</span>
          <span>💝</span>
        </div>

        {/* Message */}
        <p className="text-lg md:text-xl text-pink-600 mb-12 font-light animate-slide-up font-playful">
          Har pal NITYA ke saath count down kar raha hoon 💫
        </p>

        {/* Next button */}
        <button
          onClick={() => navigate("/forever")}
          className="romantic-button-glow text-lg animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          Continue ➜ 💍
        </button>

        {/* Decorative */}
        <div className="mt-16 text-5xl opacity-50 animate-bounce">🌹 💐 🌹</div>
      </div>
    </div>
  );
};

export default Countdown;
