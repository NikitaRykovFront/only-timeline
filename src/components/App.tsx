import React from "react";
import { TimelineContainer } from "./TimelineContainer";

export const App: React.FC = () => {
  return (
    <div className="app">
      <div className="content">
        <TimelineContainer />
      </div>
    </div>
  );
};
