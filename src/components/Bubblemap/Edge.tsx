import { memo } from "react";

export const Edge = memo(
  ({
    direction,
    otherX,
    otherY,
    centerX,
    centerY,
  }: {
    direction: "in" | "out";
    value: number;
    centerX: number;
    centerY: number;
    otherX: number;
    otherY: number;
  }) => {
    const [x1, y1] = direction === "in" ? [otherX, otherY] : [centerX, centerY];
    const [x2, y2] = direction === "in" ? [centerX, centerY] : [otherX, otherY];

    return (
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={direction === "in" ? "#15803d" : "#991b1b"}
        strokeWidth={2}
        opacity={0.4}
      />
    );
  },
);

Edge.displayName = "Edge";