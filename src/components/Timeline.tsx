import React, { useEffect, useRef, useState } from "react";
import "./Timeline.scss";
import { Swiper as SwiperType } from "swiper/types";
import { useWindowSize } from "../hooks/useWindowSize";
import { data } from "../data/data";
import { useCircleRotation } from "../hooks/useCircleRotation";
import { useYearAnimation } from "../hooks/useYearAnimation";
import { useTimeline } from "../context/TimelineContext";
import { CircleNavigation } from "./CircleNavigation";
import { YearDisplay } from "./YearDisplay";
const EventSlider = React.lazy(() => import("./EventSlider"));
import { SlideControls } from "./SlideControls";
import { NavigationArrow } from "./NavigationArrow";
const gsapModuleRef = { current: null as any };

export const Timeline: React.FC = () => {
  const [width] = useWindowSize();
  const { selectedPeriod, onPeriodChange } = useTimeline();
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const mobileDataRef = useRef<HTMLDivElement>(null);

  const { circleRef, rotationRef, rotateToIndex, initRotation } =
    useCircleRotation() as {
      circleRef: React.RefObject<HTMLDivElement>;
      rotationRef: React.MutableRefObject<number>;
      rotateToIndex: (index: number, totalItems: number) => void;
      initRotation: (totalItems: number) => void;
    };

  const { startYearRef, endYearRef, animateYears, initYears } =
    useYearAnimation();

  useEffect(() => {
    initRotation(data.periods.length);
    initYears(selectedPeriod.period.start, selectedPeriod.period.end);
    rotateToIndex(selectedPeriod.currentIndex, data.periods.length);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const getGsap = async () => {
    if (gsapModuleRef.current) return gsapModuleRef.current;
    const mod = await import("gsap");
    gsapModuleRef.current = mod.default || mod;
    return gsapModuleRef.current;
  };

  const fadeAnimation = () => {
    if (!mobileDataRef.current) return;
    getGsap().then((gsap) => {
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
    });
  };

  const handlePeriodSelect = (index: number) => {
    rotateToIndex(index, data.periods.length);
    animateYears(data.periods[index].start, data.periods[index].end);
    onPeriodChange(index);
    if (width < 1440) {
      fadeAnimation();
    }
  };

  const handleSwiperInit = (swiper: SwiperType) => {
    setSwiper(swiper);
    setCanPrev(!swiper.isBeginning);
    setCanNext(!swiper.isEnd);
  };

  const handleSlideChange = (swiper: SwiperType) => {
    setCanPrev(!swiper.isBeginning);
    setCanNext(!swiper.isEnd);
  };

  const handlePrevClick = () => {
    const newIndex = Math.max(0, selectedPeriod.currentIndex - 1);
    handlePeriodSelect(newIndex);
  };

  const handleNextClick = () => {
    const newIndex = Math.min(
      data.periods.length - 1,
      selectedPeriod.currentIndex + 1
    );
    handlePeriodSelect(newIndex);
  };

  return (
    <div className="timeline">
      <div className="background-grid">
        <div className="grid__item" />
        <div className="grid__item" />
        <CircleNavigation
          selectedIndex={selectedPeriod.currentIndex}
          onPeriodSelect={handlePeriodSelect}
          rotationDeg={rotationRef.current}
          circleRef={circleRef}
        />
      </div>

      <div className="main-content">
        <div className="timeline__title-container">
          <div className="timeline__title">
            <h1>Исторические даты</h1>
          </div>
        </div>

        <YearDisplay
          startYear={selectedPeriod.period.start}
          endYear={selectedPeriod.period.end}
          startYearRef={startYearRef as React.RefObject<HTMLSpanElement>}
          endYearRef={endYearRef as React.RefObject<HTMLSpanElement>}
        />

        <div className="event-slider-container">
          <SlideControls
            currentIndex={selectedPeriod.currentIndex}
            totalPeriods={data.periods.length}
            onPrevClick={handlePrevClick}
            onNextClick={handleNextClick}
            onDotClick={handlePeriodSelect}
            canPrev={selectedPeriod.currentIndex > 0}
            canNext={selectedPeriod.currentIndex < data.periods.length - 1}
            width={width}
          />

          <div ref={mobileDataRef} className="event-slider">
            {
              <div
                onClick={() => swiper?.slidePrev()}
                className="event-slider__prev"
                style={{ opacity: canPrev ? "1" : "0" }}
              >
                <NavigationArrow direction="prev" />
              </div>
            }

            <React.Suspense
              fallback={
                <div className="event-slider__loading">Загрузка...</div>
              }
            >
              <EventSlider
                events={selectedPeriod.period.events}
                onSwiperInit={handleSwiperInit}
                onSlideChange={handleSlideChange}
              />
            </React.Suspense>

            {
              <div
                onClick={() => swiper?.slideNext()}
                className="event-slider__next"
                style={{ opacity: canNext ? "1" : "0" }}
              >
                <NavigationArrow direction="next" />
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  );
};
