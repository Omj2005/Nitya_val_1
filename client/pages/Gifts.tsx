import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";

const Gifts = () => {
  const navigate = useNavigate();
  const [openedGifts, setOpenedGifts] = useState<Record<number, boolean>>({});
  const voucherRef = useRef<HTMLDivElement>(null);

  const toggleGift = (index: number) => {
    setOpenedGifts((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const downloadVoucher = async () => {
    if (!voucherRef.current) return;

    try {
      const canvas = await html2canvas(voucherRef.current, {
        backgroundColor: "#ffffff",
        scale: 2,
      });
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = "love-voucher-nitya.png";
      link.click();
    } catch (error) {
      console.log("Download failed, copying link instead");
    }
  };

  const GiftCard = ({
    index,
    icon,
    title,
    children,
  }: {
    index: number;
    icon: string;
    title: string;
    children: React.ReactNode;
  }) => (
    <div
      className={`
        cursor-pointer transform transition-all duration-500
        ${
          openedGifts[index]
            ? "scale-100 rotate-0"
            : "hover:scale-105 hover:-rotate-2"
        }
      `}
      onClick={() => toggleGift(index)}
    >
      <div
        className={`
          rounded-2xl p-8 min-h-72 flex flex-col justify-center items-center
          transition-all duration-500 shadow-xl border-4 border-pink-200
          ${
            openedGifts[index]
              ? "bg-white/95 backdrop-blur-sm"
              : "bg-gradient-to-br from-rose-300 to-red-300 hover:shadow-2xl"
          }
        `}
      >
        {!openedGifts[index] ? (
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">{icon}</div>
            <p className="text-xl font-bold text-white drop-shadow-lg">
              {title}
            </p>
            <p className="text-sm text-white/80 mt-2">Click to open 💝</p>
          </div>
        ) : (
          <div className="w-full text-center">{children}</div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-red-500 mb-4 text-center drop-shadow-lg animate-fade-in font-heading">
        Tumhare Uphaar 🎁
      </h1>

      <p className="text-lg text-pink-600 mb-12 text-center animate-slide-up font-playful">
        Har gift par click karo aur apne surprise dekhna 💕
      </p>

      {/* Gift cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full mb-12">
        {/* Gift 1 - Love Voucher */}
        <GiftCard index={0} icon="🎫" title="Love Voucher">
          <div
            ref={voucherRef}
            className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-lg border-2 border-yellow-400 relative"
          >
            {/* Ribbon effect */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-8 h-16 bg-red-400 rounded-b-lg shadow-lg" />

            <div className="text-center space-y-4">
              <p className="text-xs text-gray-500 tracking-widest">
                ═══════════════════════
              </p>
              <h3 className="text-2xl font-bold text-red-600 font-script">
                LOVE VOUCHER 💌
              </h3>
              <p className="text-sm text-gray-600 font-body">
                Issued for:{" "}
                <span className="font-bold text-pink-600">NITYA</span>
              </p>

              <div className="bg-white/50 p-4 rounded my-4 border border-yellow-300">
                <p className="text-xs text-gray-700 leading-relaxed">
                  This voucher is redeemable for:
                </p>
                <p className="text-lg font-bold text-red-600 my-2">
                  Life Partner for Life ♾️❤️
                </p>
                <p className="text-xs text-gray-600">
                  Validity: Forever
                  <br />
                  Expiry Date: Never
                  <br />
                  Refunds: Not Allowed
                  <br />
                  Replacement: Impossible
                </p>
              </div>

              <p className="text-xs italic text-gray-600">
                Issued with pure intentions & unlimited love.
              </p>

              <p className="text-xs text-gray-500 tracking-widest">
                ═══════════════════════
              </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  downloadVoucher();
                }}
                className="romantic-button text-sm mt-4"
              >
                Download Voucher 💾
              </button>
            </div>
          </div>
        </GiftCard>

        {/* Gift 2 - Love Note */}
        <GiftCard index={1} icon="💌" title="Love Note">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold text-red-600 mb-6 font-script">
              Your OMI.
            </h3>
            <h4 className="text-xl font-semibold text-pink-600 mb-4 font-script">
              Your 505.
            </h4>

            <div className="text-sm md:text-base text-gray-700 space-y-4 leading-relaxed font-script">
              <p className="italic">Not just like any other boy…</p>

              <p className="text-xs md:text-sm">
                Ek jo NITYA ki har baat notice karta hai,
                <br />
                Jo uski ek silence se bhi sab samajh jaata hai,
                <br />
                Jo thoda zyada care karta hai,
                <br />
                Thoda zyada possessive hai,
                <br />
                Thoda dramatic bhi hai,
              </p>

              <p className="font-semibold text-red-600">
                Par dil se sirf NITYA ka hai.
              </p>

              <p className="text-xs md:text-sm">
                Perfect nahi hoon…
                <br />
                Par NITYA ke liye hamesha present hoon. 💗
              </p>
            </div>
          </div>
        </GiftCard>

        {/* Gift 3 - Emotional Dialogue */}
        <GiftCard index={2} icon="💞" title="A Message">
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-lg md:text-xl font-semibold text-red-600 mb-4">
                "Kuch milne ke liye bhi…"
              </p>
              <p className="text-lg md:text-xl font-semibold text-pink-600 mb-4">
                "kuch chhodna padta hai."
              </p>
            </div>

            <div className="bg-white/40 rounded-lg p-4 border border-pink-200">
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                Aur agar chhodna ho,
                <br />
                toh main sab chhod doon…
                <br />
                <br />
                <span className="text-lg font-bold text-red-600">
                  bas NITYA ko paane ke liye. 💞
                </span>
              </p>
            </div>
          </div>
        </GiftCard>
      </div>

      {/* Continue button */}
      <button
        onClick={() => navigate("/countdown")}
        className="romantic-button-glow text-lg animate-slide-up"
        style={{ animationDelay: "0.4s" }}
      >
        Aage bade 👉 ⏳
      </button>

      {/* Decorative element */}
      <div className="mt-12 text-4xl opacity-50 animate-bounce">🎁 🎀 🎁</div>
    </div>
  );
};

export default Gifts;
