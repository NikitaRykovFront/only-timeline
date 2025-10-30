import React from "react";
import { YearDisplayProps } from "../types/timeline.types";

export const YearDisplay: React.FC<YearDisplayProps> = ({
  startYear,
  endYear,
  startYearRef,
  endYearRef,
}) => {
  return (
    <div className="selected-period">
      <span ref={startYearRef}>{startYear}</span>
      <span>&nbsp;&nbsp;</span>
      <span ref={endYearRef}>{endYear}</span>
    </div>
  );
};
