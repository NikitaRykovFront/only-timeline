import { useRef } from "react";
import { ANIMATION_CONFIG } from "../constants/timeline.constants";

export const useCircleRotation = () => {
  const circleRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef<number>(0);
  const gsapRef = useRef<any>(null);

  const getGsap = async () => {
    if (gsapRef.current) return gsapRef.current;
    const mod = await import("gsap");
    gsapRef.current = mod.default || mod;
    return gsapRef.current;
  };

  const rotateToIndex = (index: number, totalItems: number) => {
    const lastIndex = totalItems - 1;
    const anglePer = 360 / totalItems;
    const desired = (lastIndex - index) * anglePer;

    if (circleRef.current) {
      getGsap().then((gsap) => {
        gsap.to(circleRef.current, {
          rotation: desired,
          duration: ANIMATION_CONFIG.duration,
          ease: ANIMATION_CONFIG.ease,
          transformOrigin: "50% 50%",
        });
      });
      rotationRef.current = desired;
    }
  };

  const initRotation = (totalItems: number) => {
    const lastIndex = totalItems - 1;
    const anglePer = 360 / totalItems;
    const initialRotation = lastIndex * anglePer;
    rotationRef.current = initialRotation;

    getGsap().then((gsap) => {
      gsap.to(circleRef.current, {
        duration: 0,
        rotation: initialRotation,
        transformOrigin: "50% 50%",
      });
    });
  };

  return {
    circleRef,
    rotationRef,
    rotateToIndex,
    initRotation,
  };
};
