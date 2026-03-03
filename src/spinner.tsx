import { useState, useEffect } from "react";
import { FRAMES, FPS } from "./frames";
import type { SpinnerProps } from "./types";

export function Spinner({ size = 16, className, style }: SpinnerProps) {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FRAMES.length);
    }, 1000 / FPS);
    return () => clearInterval(interval);
  }, []);

  return (
    <img
      src={FRAMES[frameIndex]}
      alt=""
      className={className}
      style={{ width: size, height: size, ...style }}
    />
  );
}
