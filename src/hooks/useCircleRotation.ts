import { useRef } from "react";
import gsap from "gsap";
import { ANIMATION_CONFIG } from "../constants/timeline.constants";

export const useCircleRotation = () => {
  const circleRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef<number>(0);

  const rotateToIndex = (index: number, totalItems: number) => {
    const lastIndex = totalItems - 1;
    const anglePer = 360 / totalItems;
    const desired = (lastIndex - index) * anglePer;

    if (circleRef.current) {
      gsap.to(circleRef.current, {
        rotation: desired,
        duration: ANIMATION_CONFIG.duration,
        ease: ANIMATION_CONFIG.ease,
        transformOrigin: "50% 50%",
      });
      rotationRef.current = desired;
    }
  };

  const initRotation = (totalItems: number) => {
    rotationRef.current = 0;
    gsap.to(circleRef.current, {
      duration: 0,
      rotation: 0,
    });
  };

  return {
    circleRef,
    rotationRef,
    rotateToIndex,
    initRotation,
  };
};
