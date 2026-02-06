import { useNavigate } from "react-router-dom";

const Acceptance = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-2xl animate-fade-in">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-red-500 animate-slide-up drop-shadow-lg font-heading">
          Accept karne ke liye dhanyawaad NITYA 🥹💖
        </h1>

        {/* Subtext */}
        <p className="text-lg md:text-xl text-pink-600 mb-6 animate-slide-up font-light font-body">
          Ab officially… meri Valentine ho tum 😌
        </p>

        <p className="text-base md:text-lg text-pink-500 mb-12 animate-slide-up font-light font-playful">
          Aur haan… surprise abhi baaki hai 👀✨
        </p>

        {/* Animated dancing teddy */}
        <div className="my-12 animate-bounce">
          <div
            className="text-9xl md:text-[150px] drop-shadow-xl"
            style={{
              animation: "bounce 1s infinite, rotate 2s infinite",
              "@keyframes rotate": {
                "0%": { transform: "rotate(-5deg)" },
                "50%": { transform: "rotate(5deg)" },
                "100%": { transform: "rotate(-5deg)" },
              },
            }}
          >
            🧸
          </div>
        </div>

        {/* Floating hearts around teddy */}
        <div className="flex justify-center gap-8 text-4xl mb-12 animate-pulse">
          <span>💖</span>
          <span>💕</span>
          <span>❤️</span>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => navigate("/gifts")}
          className="romantic-button-glow text-lg md:text-xl animate-slide-up font-body"
          style={{ animationDelay: "0.3s" }}
        >
          Apne uphaar dekhne ke liye yahan click kare 🎁
        </button>

        {/* Decorative emojis */}
        <div className="mt-16 text-5xl opacity-60 animate-pulse">🌹 💐 🌷</div>
      </div>
    </div>
  );
};

export default Acceptance;
