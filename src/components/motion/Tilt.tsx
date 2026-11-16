import type { PointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { springSoft } from "../../lib/motion";
import { useFinePointer } from "../../lib/pointer";
import { useMotionPreferences } from "../../lib/MotionPreferences";

type TiltProps = {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
};

export function Tilt({ children, className = "", maxTilt = 3.5 }: TiltProps) {
  const reduceMotion = useReducedMotion();
  const { paused } = useMotionPreferences();
  const finePointer = useFinePointer();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, springSoft);
  const springRotateY = useSpring(rotateY, springSoft);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || paused || !finePointer) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(vertical * maxTilt * -2);
    rotateY.set(horizontal * maxTilt * 2);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      className={`tilt ${className}`.trim()}
      onPointerLeave={reset}
      onPointerMove={handlePointerMove}
      style={{
        rotateX: reduceMotion || paused ? 0 : springRotateX,
        rotateY: reduceMotion || paused ? 0 : springRotateY,
      }}
    >
      {children}
    </motion.div>
  );
}
