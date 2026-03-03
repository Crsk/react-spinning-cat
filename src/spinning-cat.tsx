import { useState, useEffect, useRef } from "react";
import { FRAMES, FPS } from "./frames";
import type { LoaderProps } from "./types";

const BASE_W = 110;
const BASE_H = 88;
const CANVAS_W = 220;
const CANVAS_H = 176;

export function Loader({
  text = "Loading",
  scale = 1,
  className,
  style,
}: LoaderProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [dots, setDots] = useState("");

  useEffect(() => {
    let count = 0;
    const imgs = FRAMES.map((src) => {
      const img = new Image();
      img.onload = () => {
        count++;
        if (count === FRAMES.length) setLoaded(true);
      };
      img.src = src;
      return img;
    });
    imagesRef.current = imgs;
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FRAMES.length);
    }, 1000 / FPS);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!loaded || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    const img = imagesRef.current[frameIndex];
    if (img) {
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      ctx.drawImage(img, 0, 0);
    }
  }, [frameIndex, loaded]);

  const displayW = BASE_W * scale;
  const displayH = BASE_H * scale;

  return (
    <div
      className={className}
      style={{
        display: "flex",
        minHeight: "100%",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        width={CANVAS_W}
        height={CANVAS_H}
        style={{ width: displayW, height: displayH }}
      />
      <p
        style={{
          margin: 0,
          width: displayW,
          textAlign: "center",
          fontSize: 14,
          fontWeight: 500,
          color: "#888",
        }}
      >
        {text}
        <span>{dots}</span>
        <span style={{ color: "transparent" }}>{"...".slice(dots.length)}</span>
      </p>
    </div>
  );
}
