import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { motionTokens } from "../../lib/motion";
import { useMotionPreferences } from "../../lib/MotionPreferences";
import { Magnetic } from "../motion/Magnetic";

type Props = Omit<HTMLMotionProps<"a">, "children"> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
  direction?: "down" | "out";
};

export function CelestialButton({
  children,
  className = "",
  variant = "primary",
  direction = "out",
  ...props
}: Props) {
  const reduceMotion = useReducedMotion();
  const { paused } = useMotionPreferences();
  const link = useRef<HTMLAnchorElement>(null);
  const Icon = direction === "down" ? ArrowDown : ArrowUpRight;
  function follow(event: PointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || paused || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    link.current?.style.setProperty(
      "--cta-x",
      `${event.clientX - bounds.left}px`,
    );
    link.current?.style.setProperty(
      "--cta-y",
      `${event.clientY - bounds.top}px`,
    );
  }
  return (
    <Magnetic strength={5}>
      <motion.a
        {...props}
        ref={link}
        className={`button button-${variant} celestial-button ${className}`}
        onPointerMove={follow}
        whileTap={reduceMotion || paused ? undefined : { scale: 0.97 }}
        transition={motionTokens.springInteractive}
      >
        <span className="cta-sheen" aria-hidden="true" />
        <span className="cta-label">{children}</span>
        <span className="cta-icon" aria-hidden="true">
          <Icon size={16} />
          <Icon size={16} />
        </span>
      </motion.a>
    </Magnetic>
  );
}
