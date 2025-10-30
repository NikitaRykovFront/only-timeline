import React, { useState, useEffect } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "./Timeline.scss";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { EventSlide } from "./EventSlide";
import { useWindowSize } from "../hooks/useWindowSize";
import { data } from "../data/data";
import { useRef } from "react";
import gsap from "gsap";

export const Timeline: React.FC = () => {
  const [width] = useWindowSize();
  const [selectedPeriod, setSelectedPeriod] = useState({
    period: data.periods[0],
    currentIndex: 0,
  });
  const [swiper, setSwiper] = useState<any>();
  const [canPrev, setCanPrev] = useState<boolean>(false);
  const [canNext, setCanNext] = useState<boolean>(true);
  const circleRef = useRef<HTMLDivElement | null>(null);
  const startYearRef = useRef<HTMLSpanElement>(null);
  const endYearRef = useRef<HTMLSpanElement>(null);
  const currentStartYear = useRef(data.periods[0].start);
  const currentEndYear = useRef(data.periods[0].end);
  const rotationRef = useRef<number>(0);
  const mobileDataRef = useRef(null);

  useEffect(() => {
    const n = data.periods.length;
    const lastIndex = n - 1;
    const anglePer = 360 / n;
    const initialRotation = lastIndex * anglePer;

    if (circleRef.current) {
      gsap.set(circleRef.current, {
        rotation: initialRotation,
        transformOrigin: "50% 50%",
      });
      rotationRef.current = initialRotation;
    }
  }, []);

  const animateToIndex = (index: number) => {
    setSelectedPeriod(() => ({
      period: data.periods[index],
      currentIndex: index,
    }));

    const n = data.periods.length;
    const lastIndex = n - 1;
    const anglePer = 360 / n;
    const desired = (lastIndex - index) * anglePer;

    if (circleRef.current) {
      gsap.to(circleRef.current, {
        rotation: desired,
        duration: 0.5,
        ease: "power2.out",
        transformOrigin: "50% 50%",
      });
      rotationRef.current = desired;
    }

    const targetStart = data.periods[index].start;
    const targetEnd = data.periods[index].end;

    if (startYearRef.current && endYearRef.current) {
      gsap.killTweensOf([startYearRef.current, endYearRef.current]);

      const startValue = currentStartYear.current;
      const endValue = currentEndYear.current;
      const startDiff = targetStart - startValue;
      const endDiff = targetEnd - endValue;

      let startLastValue = startValue;
      let endLastValue = endValue;

      gsap.to(
        {},
        {
          duration: 0.5,
          ease: "power2.out",
          onUpdate: function () {
            const progress = this.progress();
            const currentStart = Math.round(startValue + startDiff * progress);
            const currentEnd = Math.round(endValue + endDiff * progress);

            if (currentStart !== startLastValue && startYearRef.current) {
              startYearRef.current.textContent = currentStart.toString();
              startLastValue = currentStart;
            }
            if (currentEnd !== endLastValue && endYearRef.current) {
              endYearRef.current.textContent = currentEnd.toString();
              endLastValue = currentEnd;
            }
          },
          onComplete: () => {
            if (startYearRef.current)
              startYearRef.current.textContent = targetStart.toString();
            if (endYearRef.current)
              endYearRef.current.textContent = targetEnd.toString();
            currentStartYear.current = targetStart;
            currentEndYear.current = targetEnd;
          },
        }
      );
    }
  };

  const fadeAnimation = () => {
    gsap.to(mobileDataRef.current, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        gsap.to(mobileDataRef.current, {
          opacity: 1,
          duration: 0.5,
        });
      },
    });
  };

  return (
    <div className="timeline">
      <div className="background-grid">
        <div className="grid__item"></div>
        <div className="grid__item"></div>
        <div className="timeline__circle" ref={circleRef}>
          {data.periods.map((_, index) => (
            <div
              key={index}
              className={`timeline-item ${
                selectedPeriod.currentIndex === index ? "active" : ""
              }`}
              onClick={() => {
                animateToIndex(index);
              }}
            >
              <div
                className="dot-number"
                style={{ transform: `rotate(${-rotationRef.current}deg)` }}
              >
                {index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="timeline__title-container">
          <div className="timeline__title">
            <h1>Исторические даты</h1>
          </div>
        </div>

        <div className="selected-period">
          <span ref={startYearRef}>{selectedPeriod.period.start}</span>
          <span>&nbsp;&nbsp;</span>
          <span ref={endYearRef}>{selectedPeriod.period.end}</span>
        </div>

        <div className="event-slider-container">
          <div className="slide-controls">
            <div>
              <div className="slide-controls__page">{`0${
                selectedPeriod.currentIndex + 1
              }/0${data.periods.length}`}</div>
              <div className="slide-controls__buttons">
                <svg
                  className={selectedPeriod.currentIndex < 1 ? "disabled" : ""}
                  width={`${width > 1439 ? "50px" : "25px"}`}
                  height={`${width > 1439 ? "50px" : "25px"}`}
                  viewBox="0 0 50 50"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  onClick={() => {
                    const newIndex = Math.max(
                      0,
                      selectedPeriod.currentIndex - 1
                    );
                    animateToIndex(newIndex);
                    if (width < 1440) {
                      fadeAnimation();
                    }
                  }}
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
                  className={selectedPeriod.currentIndex > 4 ? "disabled" : ""}
                  onClick={() => {
                    const newIndex = Math.min(
                      data.periods.length - 1,
                      selectedPeriod.currentIndex + 1
                    );
                    animateToIndex(newIndex);
                    if (width < 1440) {
                      fadeAnimation();
                    }
                  }}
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
                    stroke="#42567A"
                    stroke-opacity="0.5"
                  />
                  <path
                    d="M22.5001 18.75L28.7501 25L22.5001 31.25"
                    stroke="#42567A"
                    stroke-width="2"
                  />
                </svg>
              </div>
            </div>
            <div className="slide-controls__dots">
              {data.periods.map((_, i) => (
                <div
                  key={i}
                  className={`dot ${
                    selectedPeriod.currentIndex === i ? "active" : ""
                  }`}
                  onClick={() => {
                    animateToIndex(i);
                    fadeAnimation();
                  }}
                  style={{ cursor: "pointer" }}
                ></div>
              ))}
            </div>
          </div>

          <div ref={mobileDataRef} className="event-slider">
            {
              <div
                onClick={() => {
                  swiper.slidePrev();
                }}
                className="event-slider__prev"
                style={{ opacity: canPrev ? "1" : "0" }}
              >
                <svg
                  width="70"
                  height="70"
                  viewBox="0 0 70 70"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g filter="url(#filter0_d_60_2)">
                    <circle
                      cx="35"
                      cy="35"
                      r="20"
                      transform="rotate(180 35 35)"
                      fill="white"
                    />
                  </g>
                  <path
                    d="M37 40L32 35L37 30"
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
            }
            <Swiper
              className="event-slider__swiper"
              spaceBetween={width > 1439 ? 50 : 25}
              slidesPerView={width > 1439 ? 3 : 1.7}
              grabCursor={true}
              onSwiper={(s) => {
                setSwiper(s);
                setCanPrev(!s.isBeginning);
                setCanNext(!s.isEnd);
              }}
              onSlideChange={(s) => {
                setCanPrev(!s.isBeginning);
                setCanNext(!s.isEnd);
              }}
            >
              {selectedPeriod.period.events.map((item, index) => (
                <SwiperSlide key={index + item.year.toString()}>
                  <EventSlide year={item.year} description={item.description} />
                </SwiperSlide>
              ))}
            </Swiper>
            {
              <div
                onClick={() => {
                  swiper.slideNext();
                }}
                className="event-slider__next"
                style={{ opacity: canNext ? "1" : "0" }}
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
            }
          </div>
        </div>
      </div>
    </div>
  );
};
