import React, { createContext, useContext, useState } from "react";
import { SelectedPeriod, Period } from "../types/timeline.types";
import { data } from "../data/data";

interface TimelineContextValue {
  selectedPeriod: SelectedPeriod;
  setSelectedPeriod: React.Dispatch<React.SetStateAction<SelectedPeriod>>;
  onPeriodChange: (index: number) => void;
}

const TimelineContext = createContext<TimelineContextValue | undefined>(
  undefined
);

export const TimelineProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<SelectedPeriod>({
    period: data.periods[0],
    currentIndex: 0,
  });

  const onPeriodChange = (index: number) => {
    setSelectedPeriod({
      period: data.periods[index],
      currentIndex: index,
    });
  };

  return (
    <TimelineContext.Provider
      value={{
        selectedPeriod,
        setSelectedPeriod,
        onPeriodChange,
      }}
    >
      {children}
    </TimelineContext.Provider>
  );
};

export const useTimeline = () => {
  const context = useContext(TimelineContext);
  if (context === undefined) {
    throw new Error("useTimeline must be used within a TimelineProvider");
  }
  return context;
};
