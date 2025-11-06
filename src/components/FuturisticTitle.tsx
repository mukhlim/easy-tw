import React from "react";
import clsx from "clsx";

interface FuturisticTitleProps {
  primary: string;
  secondary: string;
  className?: string;
}

/**
 * 💎 FuturisticTitle — outline emas gelap & biru navy
 * - Tanpa shadow
 * - Gradasi metalik elegan
 * - Outline solid dengan warna logam gelap
 */
export const FuturisticTitle: React.FC<FuturisticTitleProps> = ({
  primary,
  secondary,
  className,
}) => {
  return (
    <div
      className={clsx(
        "relative flex items-end gap-1 select-none leading-none",
        className,
      )}
    >
      {/* ✨ Foreground Layer */}
      <div className="relative flex items-end gap-1">
        {/* 🟡 Primary - Emas */}
        <span
          className="font-extrabold tracking-wide text-transparent bg-clip-text
                     bg-gradient-to-b from-[#fff9d1] via-[#ffe36b] to-[#ffb300]
                     text-[1.6rem] md:text-[1.8rem] lg:text-[2rem]"
          style={{
            WebkitTextStroke: "1px #8a6a00", // 🌕 emas gelap untuk outline
          }}
        >
          {primary}
        </span>

        {/* 🔵 Secondary - Dodger Blue */}
        <span
          className="font-bold text-transparent bg-clip-text
                     bg-gradient-to-b from-[#e8f5ff] via-[#7fc5ff] to-[#1e90ff]
                     text-[1.1rem] md:text-[1.2rem] lg:text-[1.3rem]
                     pb-[0.1em]"
          style={{
            WebkitTextStroke: "1px #002b5e", // 🔷 navy untuk outline biru
          }}
        >
          {secondary}
        </span>
      </div>
    </div>
  );
};
