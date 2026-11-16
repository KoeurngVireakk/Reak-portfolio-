import { useRef, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { celestialMotion, springSpatial } from "../../lib/motion";
import { useContinuousMotion } from "../../lib/motionLifecycle";
import { useFinePointer } from "../../lib/pointer";

/** Complete poster first frame; additive depth without a rendering loop. */
export function HeroSpatialScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const { active, reducedMotion } = useContinuousMotion(sceneRef, 0.05);
  const finePointer = useFinePointer();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, springSpatial);
  const y = useSpring(pointerY, springSpatial);
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 900], [0, 90]);
  const scale = useTransform(scrollY, [0, 900], [1, 1.06]);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (!active || !finePointer) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(
      ((event.clientX - rect.left) / rect.width - 0.5) *
        -2 *
        celestialMotion.pointer.maximumX,
    );
    pointerY.set(
      ((event.clientY - rect.top) / rect.height - 0.5) *
        -2 *
        celestialMotion.pointer.maximumY,
    );
  }
  return (
    <div
      className="celestial-scene"
      data-scene-active={active}
      ref={sceneRef}
      aria-hidden="true"
      onPointerMove={move}
      onPointerLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
    >
      <motion.div
        className="celestial-landscape"
        style={{
          y: reducedMotion ? 0 : drift,
          scale: reducedMotion ? 1 : scale,
        }}
      >
        <motion.picture
          style={{ x: reducedMotion ? 0 : x, y: reducedMotion ? 0 : y }}
        >
          <source
            media="(max-width: 700px)"
            srcSet="/images/celestial-gate-mobile.webp"
          />
          <img
            src="/images/celestial-gate.webp"
            alt=""
            width="1536"
            height="1024"
            fetchPriority="high"
            decoding="async"
          />
        </motion.picture>
      </motion.div>
      <div className="celestial-scene-shade" />
      <div className="celestial-orbit orbit-one" />
      <div className="celestial-orbit orbit-two" />
      <div className="celestial-mist" />
      <span className="celestial-coordinate coordinate-top">
        東方仙境 / CELESTIAL REALM
      </span>
      <span className="celestial-coordinate coordinate-bottom">
        13.10° N &nbsp; 103.20° E / CAMBODIA
      </span>
    </div>
  );
}
