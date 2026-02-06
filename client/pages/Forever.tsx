import { useNavigate } from "react-router-dom";

const Forever = () => {
  const navigate = useNavigate();

  const handleAnswer = () => {
    navigate("/final");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-2xl animate-fade-in">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-red-500 mb-8 drop-shadow-lg animate-slide-up font-heading">
          Ek last sawaal, NITYA… 🥺
        </h1>

        {/* Main question */}
        <div
          className="mb-16 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          <p className="text-3xl md:text-4xl font-bold text-pink-600 drop-shadow-xl font-heading">
            Will you be my forever? ♾️❤️
          </p>
        </div>

        {/* Decorative hearts */}
        <div className="flex justify-center gap-8 text-5xl mb-16 animate-pulse">
          <span>💖</span>
          <span>💕</span>
          <span>❤️</span>
        </div>

        {/* Buttons - both lead to same page */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button
            onClick={handleAnswer}
            className="romantic-button-glow text-lg md:text-xl w-full md:w-auto"
          >
            Yes, always 💍
          </button>

          <button
            onClick={handleAnswer}
            className="romantic-button-glow text-lg md:text-xl w-full md:w-auto"
          >
            Obviously 🙄❤️
          </button>
        </div>

        {/* Romantic message */}
        <p
          className="text-pink-600 mt-16 text-lg animate-slide-up font-playful"
          style={{ animationDelay: "0.4s" }}
        >
          Both are right answers btw 😌💕
        </p>

        {/* Decorative element */}
        <div className="mt-16 text-6xl opacity-50 animate-bounce">💎 💍 💎</div>
      </div>
    </div>
  );
};

export default Forever;
