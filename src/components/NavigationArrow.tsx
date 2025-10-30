import React from "react";

interface NavigationArrowProps {
  direction: "prev" | "next";
}

export const NavigationArrow: React.FC<NavigationArrowProps> = ({
  direction,
}) => {
  const transform = direction === "prev" ? "rotate(180 35 35)" : "";

  return (
    <svg
      width="70"
      height="70"
      viewBox="0 0 70 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_60_2)">
        <circle cx="35" cy="35" r="20" transform={transform} fill="white" />
      </g>
      <path
        d={direction === "prev" ? "M37 40L32 35L37 30" : "M33 30L38 35L33 40"}
        stroke="#3877EE"
        strokeWidth="2"
      />
      <defs>
        <filter
          id="filter0_d_60_2"
          x="0"
          y="0"
          width="70"
          height="70"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="7.5" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.219608 0 0 0 0 0.466667 0 0 0 0 0.933333 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_60_2"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_60_2"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};
