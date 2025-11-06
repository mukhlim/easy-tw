import React from "react";
import clsx from "clsx";

interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

/**
 * 💫 ScrollArea — Bisa scroll tanpa scrollbar
 */
const ScrollArea: React.FC<ScrollAreaProps> = ({ children, className, ...props }) => {
  return (
    <div
      {...props}
      className={clsx("scrollbar-none", className)}
      style={{
        width: "100%",
        height: "100%",
        overflow: "auto", // ✅ aktif scroll
      }}
    >
      {children}
    </div>
  );
};

export default ScrollArea;
