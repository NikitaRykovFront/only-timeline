import React, { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "./Timeline.scss";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { EventSlide } from "./EventSlide";
import { useWindowSize } from "../hooks/useWindowSize";
import { data } from "../data/data";

export const Timeline: React.FC = () => {
  const [width] = useWindowSize();
  const [selectedPeriod, setSelectedPeriod] = useState(data.periods[0]);
  const [swiper, setSwiper] = useState<any>();

  return (
    <div className="timeline">
      <div className="background-grid">
        <div className="grid__item"></div>
        <div className="grid__item"></div>
        <div className="timeline__circle">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
      <div className="main-content">
        <div className="timeline__title-container">
          <div className="timeline__title">
            <h1>Исторические даты</h1>
          </div>
        </div>
        <div className="selected-period">
          <span>{selectedPeriod.start}</span>
          <span>&nbsp;&nbsp;</span>
          <span>{selectedPeriod.end}</span>
        </div>
        <div className="event-slider-container">
          <div className="slide-controls">
            <div>
              <div className="slide-controls__page">01/06</div>
              <div className="slide-controls__buttons">
                <svg
                  width={`${width > 1439 ? "50px" : "25px"}`}
                  height={`${width > 1439 ? "50px" : "25px"}`}
                  viewBox="0 0 50 50"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="25"
                    cy="25"
                    r="24.5"
                    transform="matrix(-1 0 0 1 50 2.18557e-06)"
                    stroke="#42567A"
                    stroke-opacity="0.5"
                  />
                  <path
                    d="M27.4999 18.75L21.2499 25L27.4999 31.25"
                    stroke="#42567A"
                    stroke-width="2"
                  />
                </svg>
                <svg
                  width={`${width > 1439 ? "50px" : "25px"}`}
                  height={`${width > 1439 ? "50px" : "25px"}`}
                  viewBox="0 0 50 50"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g opacity="0.5">
                    <circle
                      cx="25"
                      cy="25"
                      r="24.5"
                      stroke="#42567A"
                      stroke-opacity="0.5"
                    />
                    <path
                      d="M22.5001 18.75L28.7501 25L22.5001 31.25"
                      stroke="#42567A"
                      stroke-width="2"
                    />
                  </g>
                </svg>
              </div>
            </div>
            <div className="slide-controls__dots">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot active"></div>
            </div>
          </div>
          <div className="event-slider">
            <Swiper
              className="event-slider__swiper"
              spaceBetween={width > 1439 ? 50 : 25}
              slidesPerView={width > 1439 ? 3 : 1.7}
              onSwiper={(swiper) => setSwiper(swiper)}
            >
              {selectedPeriod.events.map((item) => (
                <SwiperSlide key={item.year}>
                  <EventSlide year={item.year} description={item.description} />
                </SwiperSlide>
              ))}
            </Swiper>
            <div
              onClick={() => swiper.slideNext()}
              className="event-slider__next"
            >
              <svg
                width="70"
                height="70"
                viewBox="0 0 70 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g filter="url(#filter0_d_60_2)">
                  <circle cx="35" cy="35" r="20" fill="white" />
                </g>
                <path
                  d="M33 30L38 35L33 40"
                  stroke="#3877EE"
                  stroke-width="2"
                />
                <defs>
                  <filter
                    id="filter0_d_60_2"
                    x="0"
                    y="0"
                    width="70"
                    height="70"
                    filterUnits="userSpaceOnUse"
                    color-interpolation-filters="sRGB"
                  >
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
