"use client";
import React from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function Button({
  borderRadius = "1.75rem",
  children,
  as: Component = "button",
  containerClassName,
  borderClassName,
  duration,
  className,
  rx = "30%",
  ry = "30%",
  dotSize = 20,
  showDot = true,
  solid = false,
  segmentCount = 1,
  segmentLengthRatio = 0.33,
  thickness = 3,
  ...otherProps
}: {
  borderRadius?: string;
  children: React.ReactNode;
  as?: any;
  containerClassName?: string;
  borderClassName?: string;
  duration?: number;
  className?: string;
  rx?: string;
  ry?: string;
  dotSize?: number;
  showDot?: boolean;
  solid?: boolean;
  segmentCount?: number;
  segmentLengthRatio?: number; // fraction of height
  thickness?: number;
  [key: string]: any;
}) {
  return (
    <Component
      className={cn(
  "relative h-16 w-40 overflow-hidden bg-transparent p-px text-xl",
        containerClassName,
      )}
      style={{
        borderRadius: borderRadius,
      }}
      {...otherProps}
    >
      <div
        className="absolute inset-0 pointer-events-none z-20"
        style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}
      >
        <MovingBorder
          duration={duration}
          rx={rx}
          ry={ry}
          showDot={showDot}
          dotSize={dotSize}
          solid={solid}
          segmentCount={segmentCount}
          segmentLengthRatio={segmentLengthRatio}
          thickness={thickness}
        >
          <div
            className={cn("opacity-[0.85]", borderClassName)}
            style={{
              height: dotSize,
              width: dotSize,
              background: "radial-gradient(var(--editor-accent) 40%, transparent 60%)",
            }}
          />
        </MovingBorder>
      </div>

      <div
        className={cn(
          "relative z-10 flex h-full w-full items-center justify-center text-sm antialiased backdrop-blur-xl border-0",
          className,
        )}
        style={{
          borderRadius: `calc(${borderRadius} * 0.96)`,
        }}
      >
        {children}
      </div>
    </Component>
  );
}

export const MovingBorder = ({
  children,
  duration = 3000,
  rx,
  ry,
  showDot = true,
  dotSize = 20,
  solid = false,
  segmentCount = 1,
  segmentLengthRatio = 0.33,
  thickness = 3,
  direction = 'cw',
  ...otherProps
}: {
  children: React.ReactNode;
  duration?: number;
  rx?: string | number;
  ry?: string | number;
  showDot?: boolean;
  dotSize?: number;
  solid?: boolean;
  segmentCount?: number;
  segmentLengthRatio?: number;
  thickness?: number;
  direction?: 'cw' | 'ccw';
  [key: string]: any;
}) => {
  const pathRef = useRef<SVGRectElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const progressA = useMotionValue<number>(0);
  const progressB = useMotionValue<number>(0);
  const [pathLength, setPathLength] = React.useState(0);
  const [dashLen, setDashLen] = React.useState(0);

  useAnimationFrame((time) => {
    const length = pathRef.current?.getTotalLength() || 0;
    if (length > 0) {
      const pxPerMillisecond = length / duration;
      progressA.set((time * pxPerMillisecond) % length);
      progressB.set((time * pxPerMillisecond + length / 2) % length);
    }
  });

  // measure on mount and resize (layout effect ensures we have sizes before paint)
  React.useLayoutEffect(() => {
    const measure = () => {
      const len = pathRef.current?.getTotalLength() || 0;
      setPathLength(len);
      const h = svgRef.current?.getBoundingClientRect().height || 0;
      setDashLen(Math.max(1, h * segmentLengthRatio));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [segmentLengthRatio]);

  const x = useTransform(progressA, (val) => {
    const L = pathRef.current?.getTotalLength() ?? 0;
    const p = direction === 'cw' && L ? (L - (val % L)) : val;
    return pathRef.current?.getPointAtLength(p).x;
  });
  const y = useTransform(progressA, (val) => {
    const L = pathRef.current?.getTotalLength() ?? 0;
    const p = direction === 'cw' && L ? (L - (val % L)) : val;
    return pathRef.current?.getPointAtLength(p).y;
  });
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  // styles for solid segments
  const dashArray = React.useMemo(() => {
    if (!pathLength || dashLen <= 0) return undefined;
    const rest = Math.max(0.0001, pathLength - dashLen);
    return `${dashLen} ${rest}`;
  }, [dashLen, pathLength]);

  const dashOffsetA = direction === 'cw' ? useTransform(progressA, (v) => -v) : progressA;
  const dashOffsetB = direction === 'cw' ? useTransform(progressB, (v) => -v) : progressB;

  return (
    <>
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute h-full w-full"
        width="100%"
        height="100%"
        {...otherProps}
      >
        <rect
          fill="none"
          width="100%"
          height="100%"
          rx={rx}
          ry={ry}
          ref={pathRef}
          stroke="transparent"
        />
        {solid && dashArray && (
          <>
            <motion.rect
              fill="none"
              width="100%"
              height="100%"
              rx={rx}
              ry={ry}
              strokeWidth={thickness}
              strokeLinecap="round"
              style={{
                stroke: 'var(--editor-accent)',
                strokeDasharray: dashArray,
                strokeDashoffset: dashOffsetA,
              }}
            />
            {segmentCount > 1 && (
              <motion.rect
                fill="none"
                width="100%"
                height="100%"
                rx={rx}
                ry={ry}
                strokeWidth={thickness}
                strokeLinecap="round"
                style={{
                  stroke: 'var(--editor-accent)',
                  strokeDasharray: dashArray,
                  strokeDashoffset: dashOffsetB,
                }}
              />
            )}
          </>
        )}
      </svg>
      {showDot && !solid && (
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            display: "inline-block",
            transform,
            height: dotSize,
            width: dotSize,
            background: "radial-gradient(var(--editor-accent) 40%, transparent 60%)",
          }}
        >
          {children}
        </motion.div>
      )}
    </>
  );
};
