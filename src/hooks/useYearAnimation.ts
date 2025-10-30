import { useRef } from "react";
import gsap from "gsap";
import { ANIMATION_CONFIG } from "../constants/timeline.constants";

interface UseYearAnimationConfig {
  onComplete?: () => void;
}

export const useYearAnimation = (config?: UseYearAnimationConfig) => {
  const startYearRef = useRef<HTMLSpanElement>(null);
  const endYearRef = useRef<HTMLSpanElement>(null);
  const currentStartYear = useRef<number>(0);
  const currentEndYear = useRef<number>(0);

  const animateYears = (targetStart: number, targetEnd: number) => {
    if (!startYearRef.current || !endYearRef.current) return;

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
        duration: ANIMATION_CONFIG.duration,
        ease: ANIMATION_CONFIG.ease,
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
          if (startYearRef.current) {
            startYearRef.current.textContent = targetStart.toString();
          }
          if (endYearRef.current) {
            endYearRef.current.textContent = targetEnd.toString();
          }
          currentStartYear.current = targetStart;
          currentEndYear.current = targetEnd;
          config?.onComplete?.();
        },
      }
    );
  };

  const initYears = (start: number, end: number) => {
    currentStartYear.current = start;
    currentEndYear.current = end;
  };

  return {
    startYearRef,
    endYearRef,
    animateYears,
    initYears,
  };
};
