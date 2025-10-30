export const ANIMATION_CONFIG = {
  duration: 0.5,
  ease: "power2.out",
} as const;

export const CIRCLE_CONFIG = {
  size: 530,
  dotSize: 6,
  activeDotSize: 56,
  radius: 265,
} as const;

export const BREAKPOINTS = {
  desktop: 1440,
} as const;

export const SWIPER_CONFIG = {
  desktop: {
    spaceBetween: 50,
    slidesPerView: 3,
  },
  mobile: {
    spaceBetween: 25,
    slidesPerView: 1.7,
  },
  speed: 500,
} as const;
