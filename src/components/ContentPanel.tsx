import React, { useRef, useState } from "react";
import { Button as MovingBorderButton } from "@/components/ui/moving-border";
import "./ContentPanel.css";

interface ContentPanelProps {
  children?: React.ReactNode;
}

const ContentPanel: React.FC<ContentPanelProps> = ({ children }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!panelRef.current) return;
    setIsDown(true);
    setStartX(e.pageX - panelRef.current.offsetLeft);
    setStartY(e.pageY - panelRef.current.offsetTop);
    setScrollLeft(panelRef.current.scrollLeft);
    setScrollTop(panelRef.current.scrollTop);
  };

  const handleMouseLeave = () => {
    setIsDown(false);
  };

  const handleMouseUp = () => {
    setIsDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDown || !panelRef.current) return;
    e.preventDefault();
    const x = e.pageX - panelRef.current.offsetLeft;
    const y = e.pageY - panelRef.current.offsetTop;
    const walkX = (x - startX) * 1.5; // scroll speed multiplier
    const walkY = (y - startY) * 1.5;
    panelRef.current.scrollLeft = scrollLeft - walkX;
    panelRef.current.scrollTop = scrollTop - walkY;
  };

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!panelRef.current) return;
    const touch = e.touches[0];
    setIsDown(true);
    setStartX(touch.pageX - panelRef.current.offsetLeft);
    setStartY(touch.pageY - panelRef.current.offsetTop);
    setScrollLeft(panelRef.current.scrollLeft);
    setScrollTop(panelRef.current.scrollTop);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDown || !panelRef.current) return;
    const touch = e.touches[0];
    const x = touch.pageX - panelRef.current.offsetLeft;
    const y = touch.pageY - panelRef.current.offsetTop;
    const walkX = (x - startX) * 1.5;
    const walkY = (y - startY) * 1.5;
    panelRef.current.scrollLeft = scrollLeft - walkX;
    panelRef.current.scrollTop = scrollTop - walkY;
  };

  const handleTouchEnd = () => {
    setIsDown(false);
  };

  return (
    <div className="m-8 mt-0 mb-0 flex-1 h-full min-h-0">
      <MovingBorderButton
        as="div"
        borderRadius="1rem"
  duration={8000}
  direction="cw"
        rx="16"
        ry="16"
        showDot={false}
        solid={true}
        segmentCount={2}
        segmentLengthRatio={0.333}
        thickness={4}
        containerClassName="relative w-full h-full overflow-hidden p-px rounded-2xl"
        borderClassName="opacity-80"
        className="block w-full h-full rounded-2xl border border-(--editor-border)"
      >
        <div
          ref={panelRef}
          className={`panel-inner px-8 py-8 overflow-auto scrollbar-none rounded-2xl h-full max-h-full ${
            isDown ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
          style={{ background: 'var(--editor-bg)', color: 'var(--editor-fg)' }}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {children}
        </div>
      </MovingBorderButton>
    </div>
  );
};

export default ContentPanel;
