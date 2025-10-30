import React from "react";
import "swiper/css";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { EventSlide } from "./EventSlide";
import { EventSliderProps } from "../types/timeline.types";
import { BREAKPOINTS, SWIPER_CONFIG } from "../constants/timeline.constants";
import { useWindowSize } from "../hooks/useWindowSize";

const EventSlider: React.FC<EventSliderProps> = ({
  events,
  onSwiperInit,
  onSlideChange,
}) => {
  const [width] = useWindowSize();
  const isDesktop = width >= BREAKPOINTS.desktop;
  const config = isDesktop ? SWIPER_CONFIG.desktop : SWIPER_CONFIG.mobile;

  return (
    <Swiper
      className="event-slider__swiper"
      spaceBetween={config.spaceBetween}
      slidesPerView={config.slidesPerView}
      speed={SWIPER_CONFIG.speed}
      effect="slide"
      grabCursor={true}
      onSwiper={onSwiperInit}
      onSlideChange={onSlideChange}
    >
      {events.map((event, index) => (
        <SwiperSlide key={index + event.year.toString()}>
          <EventSlide year={event.year} description={event.description} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default EventSlider;
