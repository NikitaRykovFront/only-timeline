import React from "react";
import { CircleNavigationProps } from "../types/timeline.types";

export const CircleNavigation: React.FC<CircleNavigationProps> = ({
  selectedIndex,
  onPeriodSelect,
  rotationDeg,
  circleRef,
}) => {
  return (
    <div className="timeline__circle" ref={circleRef}>
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className={`timeline-item ${selectedIndex === index ? "active" : ""}`}
          onClick={() => onPeriodSelect(index)}
        >
          <div
            className="dot-number"
            style={{ transform: `rotate(${-rotationDeg}deg)` }}
          >
            {index + 1}
          </div>
        </div>
      ))}
    </div>
  );
};
