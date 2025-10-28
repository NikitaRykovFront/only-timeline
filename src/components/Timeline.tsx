import React from "react";
import "swiper/css";
import "swiper/css/navigation";
import "./Timeline.scss";

export const Timeline: React.FC = () => {
  return (
    <div className="timeline">
      <div className="timeline__circle"></div>
      <div className="timeline__slider"></div>
    </div>
  );
};
