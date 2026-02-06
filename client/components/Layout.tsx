import { ReactNode, useEffect, useRef } from "react";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.15;
      audio.play().catch(() => {
        console.log("Audio autoplay prevented by browser");
      });
    }
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = !audio.muted;
    }
  };

  // Generate falling hearts
  const hearts = Array.from({ length: 15 }).map((_, i) => (
    <div
      key={`heart-${i}`}
      className="fixed text-2xl pointer-events-none animate-falling-heart"
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 6}s`,
        fontSize: `${Math.random() * 15 + 15}px`,
      }}
    >
      ❤️
    </div>
  ));

  // Generate falling leaves
  const leaves = Array.from({ length: 10 }).map((_, i) => (
    <div
      key={`leaf-${i}`}
      className="fixed text-xl pointer-events-none animate-falling-leaf"
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 8}s`,
      }}
    >
      🍂
    </div>
  ));

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {hearts}
        {leaves}
      </div>

      {/* Mute button */}
      <button
        onClick={toggleMute}
        className="fixed top-6 right-6 z-50 bg-white/80 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center hover:bg-white transition-all shadow-lg hover:shadow-xl"
        title="Mute/Unmute music"
      >
        <span className="text-xl" id="mute-icon">
          🔊
        </span>
      </button>

      {/* Audio element */}
      <audio
        ref={audioRef}
        loop
        onPlay={() => {
          const icon = document.getElementById("mute-icon");
          if (icon) icon.textContent = "🔊";
        }}
        onPause={() => {
          const icon = document.getElementById("mute-icon");
          if (icon) icon.textContent = "🔇";
        }}
      >
        <source
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* Page content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
