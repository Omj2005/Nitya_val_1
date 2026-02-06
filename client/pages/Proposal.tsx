import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Proposal = () => {
  const navigate = useNavigate();
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const dialogues = [
    "Arre NITYA ruk jao na 😭",
    "Itna bhi bhaav mat khao 👀",
    "Soch lo… main bura maan jaunga 🥲",
    "Ye option galti se diya tha 🙃",
    "Haan haan… mujhe pata hai tum YES bologe 😌",
    "Himmat rakhna 🥺❤️",
  ];

  const handleNoHover = () => {
    const randomX =
      Math.random() * (window.innerWidth - 150) - (window.innerWidth - 150) / 2;
    const randomY =
      Math.random() * (window.innerHeight - 100) -
      (window.innerHeight - 100) / 2;

    setNoButtonPos({ x: randomX, y: randomY });
    setDialogueIndex((prev) => (prev + 1) % dialogues.length);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-2xl animate-fade-in">
        {/* Main heading with animation */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-pink-600 animate-slide-up drop-shadow-lg font-heading">
          Suno NITYA… 🥺
        </h1>

        {/* Subtext */}
        <p className="text-xl md:text-2xl text-pink-500 mb-12 animate-slide-up font-light font-body">
          Dil se ek sawaal tha…
        </p>

        {/* Cute Bubu Dudu GIF */}
        <div
          className="mb-12 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          <img
            src="https://cdn.builder.io/o/assets%2Fffe0e28885be494dbcf25b1429231a39%2Fe9df9ef6c86b4ba5887d0b752d20009d?alt=media&token=39812913-fd1c-4b3e-8288-918da3bebd0f&apiKey=ffe0e28885be494dbcf25b1429231a39"
            alt="Bubu and Dudu"
            className="mx-auto w-48 md:w-64 drop-shadow-lg rounded-2xl"
          />
        </div>

        {/* Main question */}
        <div
          className="mb-16 animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          <p className="text-3xl md:text-4xl font-bold text-red-500 drop-shadow-xl font-heading">
            Will you be my Valentine? 💖
          </p>
        </div>

        {/* Floating dialogue */}
        {noButtonPos.x !== 0 && (
          <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg animate-bounce mb-8">
            <p className="text-sm md:text-base text-pink-600 font-playful">
              {dialogues[dialogueIndex]}
            </p>
          </div>
        )}

        {/* Buttons container */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center relative">
          {/* YES Button */}
          <button
            onClick={() => navigate("/acceptance")}
            className="romantic-button-glow text-lg md:text-xl w-full md:w-auto"
          >
            Yes ❤️
          </button>

          {/* NO Button - Evasive */}
          <button
            ref={noButtonRef}
            onMouseEnter={handleNoHover}
            onClick={(e) => {
              e.preventDefault();
              handleNoHover();
            }}
            onTouchStart={(e) => {
              e.preventDefault();
              handleNoHover();
            }}
            className="romantic-button relative overflow-hidden text-lg md:text-base"
            style={{
              transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
              transition: "transform 0.3s ease-out",
            }}
          >
            No 🙃
          </button>
        </div>

        {/* Decorative text */}
        <div className="mt-16 text-6xl animate-pulse opacity-50">🌹 🌹 🌹</div>
      </div>
    </div>
  );
};

export default Proposal;
