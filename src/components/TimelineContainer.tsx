import React from "react";
import { Timeline } from "./Timeline";
import { TimelineProvider } from "../context/TimelineContext";

export const TimelineContainer: React.FC = () => {
  return (
    <TimelineProvider>
      <Timeline />
    </TimelineProvider>
  );
};
