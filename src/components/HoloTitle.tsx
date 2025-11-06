import React from "react";
import "./HoloTitle.css";

export const HoloTitle: React.FC = () => {
  return (
    <div className="holo-wrapper">
      <span className="holo-text">
        <span className="holo-gold">EasyGL</span>{" "}
        <span className="holo-blue">2025</span>
      </span>
    </div>
  );
};
