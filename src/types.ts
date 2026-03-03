import type { CSSProperties } from "react";

export interface LoaderProps {
  /** Loading text. Defaults to "Loading" */
  text?: string;
  /** Scale factor for the canvas. Defaults to 1 (110x88px) */
  scale?: number;
  /** Additional CSS class name for the container */
  className?: string;
  /** Additional inline styles for the container */
  style?: CSSProperties;
}

export interface SpinnerProps {
  /** Spinner size in pixels. Defaults to 16 */
  size?: number;
  /** Additional CSS class name for the img element */
  className?: string;
  /** Additional inline styles for the img element */
  style?: CSSProperties;
}
