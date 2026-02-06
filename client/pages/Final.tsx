import { useNavigate } from "react-router-dom";

const Final = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-2xl animate-fade-in">
        {/* Main message */}
        <h1 className="text-3xl md:text-4xl font-bold text-red-500 mb-8 drop-shadow-lg animate-slide-up font-heading">
          Bas phir… kahani likhi jaa chuki hai.
        </h1>

        {/* Story line */}
        <div
          className="mb-12 space-y-4 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          <p className="text-2xl md:text-3xl font-bold text-pink-600 font-heading">
            NITYA aur main.
          </p>
          <p className="text-2xl md:text-3xl font-bold text-red-500 font-heading">
            Hamesha. ❤️
          </p>
        </div>

        {/* Decorative hearts - slow falling effect */}
        <div className="flex justify-center gap-8 text-4xl mb-16 opacity-70">
          <span className="animate-bounce" style={{ animationDelay: "0s" }}>
            💖
          </span>
          <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
            💕
          </span>
          <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>
            ❤️
          </span>
          <span className="animate-bounce" style={{ animationDelay: "0.6s" }}>
            💝
          </span>
        </div>

        {/* Emotional message */}
        <div
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-2 border-pink-200 mb-12 animate-slide-up font-script"
          style={{ animationDelay: "0.4s" }}
        >
          <p className="text-lg text-gray-700 leading-relaxed italic">
            "Life is not about waiting for the storm to pass,
            <br />
            it's about learning to dance in the rain."
            <br />
            <br />
            <span className="text-red-600 font-semibold">
              Aur teri saath dil khilkhilate hue rain dance karna chahta hoon.
              💃🕺
            </span>
          </p>
        </div>

        {/* Footer message */}
        <p
          className="text-sm md:text-base text-pink-600 mb-8 animate-slide-up font-script"
          style={{ animationDelay: "0.6s" }}
        >
          Made with dil, thoda drama, aur bohot saara pyaar ❤️
        </p>

        {/* Back to start button */}
        <button
          onClick={() => navigate("/")}
          className="romantic-button text-base animate-slide-up"
          style={{ animationDelay: "0.8s" }}
        >
          Dobara likha jaye? 🔄💕
        </button>

        {/* Final decoration */}
        <div className="mt-16 space-y-4">
          <div className="text-6xl opacity-40 animate-pulse">🌹 💐 🌷 🌹</div>
          <p className="text-xs text-gray-500">
            P.S. - I mean it, NITYA. Hamesha. ♾️❤️
          </p>
        </div>
      </div>
    </div>
  );
};

export default Final;
