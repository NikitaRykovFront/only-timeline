import React from "react";
import { EventSlideProps } from "../types/timeline.types";

export const EventSlide: React.FC<EventSlideProps> = ({
  year,
  description,
}) => {
  return (
    <>
      <div className="event-slide">
        <div className="event-slide__date">{year}</div>
        <div className="event-slide__desc">{description}</div>
      </div>
    </>
  );
};
