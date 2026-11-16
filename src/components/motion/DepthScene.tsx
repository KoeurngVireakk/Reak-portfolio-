import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useContinuousMotion } from "../../lib/motionLifecycle";
import { useFinePointer } from "../../lib/pointer";

/** Native-scroll choreography; pointer tilt belongs to a separate child plane. */
export function DepthScene({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useContinuousMotion(ref);
  const spatial = useFinePointer();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [28, 0, -24]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -3]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.97, 1, 0.98]);
  return (
    <div ref={ref} className={`depth-scene ${className}`}>
      <motion.div
        style={{
          y: reducedMotion ? 0 : y,
          rotateX: reducedMotion || !spatial ? 0 : rotateX,
          scale: reducedMotion ? 1 : scale,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
