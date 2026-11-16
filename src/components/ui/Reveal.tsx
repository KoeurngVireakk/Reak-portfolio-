import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { motionTokens, revealVariants } from "../../lib/motion";
import { canObserveViewport } from "../../lib/motionLifecycle";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  variant?: "editorial" | "structural" | "system" | "media";
};

const revealArchetypes = {
  editorial: {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  },
  structural: {
    hidden: { opacity: 0, x: -20, clipPath: "inset(0% 12% 0% 0%)" },
    visible: { opacity: 1, x: 0, clipPath: "inset(0% 0% 0% 0%)" },
  },
  system: {
    hidden: { opacity: 0, scale: 0.97, y: 24, rotateX: 5 },
    visible: { opacity: 1, scale: 1, y: 0, rotateX: 0 },
  },
  media: {
    hidden: { opacity: 0, y: 32, scale: 0.97, rotateX: 6 },
    visible: { opacity: 1, y: 0, scale: 1, rotateX: 0 },
  },
} as const;

export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "editorial",
  ...props
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const canObserve = canObserveViewport();

  return (
    <motion.div
      className={className}
      initial={reduceMotion || !canObserve ? false : "hidden"}
      transition={{ ...motionTokens.silk, delay: reduceMotion ? 0 : delay }}
      variants={
        variant === "editorial" ? revealVariants : revealArchetypes[variant]
      }
      viewport={{ once: true, amount: 0.16 }}
      whileInView={canObserve ? "visible" : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
}
