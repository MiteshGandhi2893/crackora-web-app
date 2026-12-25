
import { FiGift } from "react-icons/fi";
import { GiSparkles } from "react-icons/gi";

export function OfferRibbon() {
  return (
    <div className="w-full bg-green-800 text-white">
      <div className="mx-auto flex min-h-10 max-w-7xl items-center justify-center gap-2 px-3 py-2 text-center">

        <FiGift
          className="shrink-0 text-amber-300"
          size={16}
        />

        <p className="text-[11px] sm:text-[13px] font-medium leading-relaxed tracking-[0.01em]">
          <span className="font-extrabold tracking-[0.08em] text-amber-300">
            CHRISTMAS OFFER
          </span>

          <span className="mx-2 text-white/50">|</span>

          <span className="font-extrabold text-white">
            EXTRA 20% OFF
          </span>

          <span className="hidden sm:inline font-medium text-white/95">
            {" "}on all mock tests
          </span>

          <span className="mx-2 text-white/50">·</span>

          <span className="font-semibold text-amber-300">
            25 Dec – 1 Jan
          </span>
        </p>

        <GiSparkles
          className="hidden sm:block shrink-0 text-amber-300"
          size={15}
        />

      </div>
    </div>
  );
}
