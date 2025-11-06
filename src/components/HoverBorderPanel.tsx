import React from "react";
import "./HoverBorderPanel.css";

interface HoverBorderPanelProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * Panel dengan efek border gradient animasi saat hover.
 * Tidak menimpa isi, bisa dipakai ulang.
 */
const HoverBorderPanel: React.FC<HoverBorderPanelProps> = ({ children, className }) => {
  return (
    <div className={`hover-border-wrapper ${className || ""}`}>
      <div className="hover-border-inner">
        {children}
      </div>
    </div>
  );
};

export default HoverBorderPanel;

