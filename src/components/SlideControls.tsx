import React from "react";
import { SlideControlsProps } from "../types/timeline.types";
import { BREAKPOINTS } from "../constants/timeline.constants";

export const SlideControls: React.FC<SlideControlsProps> = ({
  currentIndex,
  totalPeriods,
  onPrevClick,
  onNextClick,
  onDotClick,
  canPrev,
  canNext,
  width,
}) => {
  const isDesktop = width >= BREAKPOINTS.desktop;
  const buttonSize = isDesktop ? "50px" : "25px";

  return (
    <div className="slide-controls">
      <div>
        <div className="slide-controls__page">
          {`0${currentIndex + 1}/0${totalPeriods}`}
        </div>
        <div className="slide-controls__buttons">
          <svg
            className={!canPrev ? "disabled" : ""}
            width={buttonSize}
            height={buttonSize}
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            onClick={onPrevClick}
          >
            <circle
              cx="25"
              cy="25"
              r="24.5"
              transform="matrix(-1 0 0 1 50 2.18557e-06)"
              stroke="#42567A"
              strokeOpacity="0.5"
            />
            <path
              d="M27.4999 18.75L21.2499 25L27.4999 31.25"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>
          <svg
            className={!canNext ? "disabled" : ""}
            onClick={onNextClick}
            width={buttonSize}
            height={buttonSize}
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="25"
              cy="25"
              r="24.5"
              stroke="#42567A"
              strokeOpacity="0.5"
            />
            <path
              d="M22.5001 18.75L28.7501 25L22.5001 31.25"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
      <div className="slide-controls__dots">
        {Array.from({ length: totalPeriods }).map((_, i) => (
          <div
            key={i}
            className={`dot ${currentIndex === i ? "active" : ""}`}
            onClick={() => onDotClick(i)}
            style={{ cursor: "pointer" }}
          />
        ))}
      </div>
    </div>
  );
};
