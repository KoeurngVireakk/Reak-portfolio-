import type { PointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { springMagnetic } from "../../lib/motion";
import { useFinePointer } from "../../lib/pointer";
import { useMotionPreferences } from "../../lib/MotionPreferences";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function Magnetic({
  children,
  className = "",
  strength = 4,
}: MagneticProps) {
  const reduceMotion = useReducedMotion();
  const { paused } = useMotionPreferences();
  const finePointer = useFinePointer();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, springMagnetic);
  const springY = useSpring(y, springMagnetic);

  function handlePointerMove(event: PointerEvent<HTMLSpanElement>) {
    if (reduceMotion || paused || !finePointer) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * strength * 2);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * strength * 2);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      className={`magnetic ${className}`.trim()}
      onPointerLeave={reset}
      onPointerMove={handlePointerMove}
      style={{
        x: reduceMotion || paused ? 0 : springX,
        y: reduceMotion || paused ? 0 : springY,
      }}
    >
      {children}
    </motion.span>
  );
}
