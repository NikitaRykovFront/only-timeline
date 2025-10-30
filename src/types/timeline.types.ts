import { Swiper as SwiperType } from "swiper/types";

export interface TimelineEvent {
  year: number;
  description: string;
}

export interface Period {
  start: number;
  end: number;
  events: TimelineEvent[];
}

export interface SelectedPeriod {
  period: Period;
  currentIndex: number;
}

export interface CircleRotationState {
  rotation: number;
  index: number;
}

export interface SwiperControls {
  swiper: SwiperType | null;
  canNext: boolean;
  canPrev: boolean;
}

export interface CircleNavigationProps {
  selectedIndex: number;
  onPeriodSelect: (index: number) => void;
  rotationDeg: number;
  circleRef: React.RefObject<HTMLDivElement>;
}

export interface YearDisplayProps {
  startYear: number;
  endYear: number;
  startYearRef: React.RefObject<HTMLSpanElement>;
  endYearRef: React.RefObject<HTMLSpanElement>;
}

export interface EventSliderProps {
  events: TimelineEvent[];
  onSwiperInit: (swiper: SwiperType) => void;
  onSlideChange: (swiper: SwiperType) => void;
}

export interface SlideControlsProps {
  currentIndex: number;
  totalPeriods: number;
  onPrevClick: () => void;
  onNextClick: () => void;
  onDotClick: (index: number) => void;
  canPrev: boolean;
  canNext: boolean;
  width: number;
}

export interface AnimationConfig {
  duration: number;
  ease: string;
}

export interface EventSlideProps {
  year: number;
  description: string;
}
