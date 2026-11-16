import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { journey } from "../../data/portfolio";
import { revealSoftTransition, springSoft } from "../../lib/motion";
import { canObserveViewport } from "../../lib/motionLifecycle";
import { SectionHeading } from "../SectionHeading";
import { Container } from "../layout/Container";
const visibleJourney = [journey[0], journey[1], journey[3]];

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeMilestoneRef = useRef(0);
  const reduceMotion = useReducedMotion();
  const canObserve = canObserveViewport();
  const [activeMilestone, setActiveMilestone] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 72%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, springSoft);

  useMotionValueEvent(progress, "change", (latest) => {
    if (reduceMotion || visibleJourney.length === 0) return;
    const index = Math.min(
      visibleJourney.length - 1,
      Math.floor(latest * visibleJourney.length),
    );
    if (index !== activeMilestoneRef.current) {
      activeMilestoneRef.current = index;
      setActiveMilestone(index);
    }
  });

  return (
    <section
      className="section section-anchor journey-section"
      id="journey"
      ref={sectionRef}
      tabIndex={-1}
    >
      <Container>
        <SectionHeading
          number="04"
          eyebrow="The ink scroll"
          title="A path shaped by building."
          description="Education, hands-on projects, and the next chapter. A learning journey still unfolding."
        />

        <div className="journey-track">
          <span className="journey-line" aria-hidden="true">
            <motion.i style={{ scaleY: reduceMotion ? 1 : progress }} />
          </span>
          <ol className="journey-list">
            {visibleJourney.map((item, index) => {
              const isCurrent = reduceMotion || activeMilestone === index;
              const isPassed = !reduceMotion && activeMilestone > index;
              const statusClass = isCurrent
                ? "is-current"
                : isPassed
                  ? "is-passed"
                  : "is-upcoming";

              return (
                <motion.li
                  className={statusClass}
                  data-milestone={index}
                  initial={reduceMotion || !canObserve ? false : { x: -10 }}
                  key={item.title}
                  transition={{
                    ...revealSoftTransition,
                    delay: reduceMotion ? 0 : index * 0.05,
                  }}
                  viewport={{ once: true, amount: 0.55 }}
                  whileInView={canObserve ? { x: 0 } : undefined}
                >
                  <span className="journey-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <time>{item.date}</time>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="journey-org">{item.organization}</p>
                    <p>{item.description}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
