import { useId, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useContinuousMotion } from "../../lib/motionLifecycle";
import { motionTokens } from "../../lib/motion";
import { Tilt } from "../motion/Tilt";
import { ArrowUpRight, Network, Sparkles } from "lucide-react";
import { skillConstellation, projects } from "../../data/portfolio";

const positions = [
  [15, 15],
  [43, 8],
  [75, 17],
  [94, 37],
  [72, 46],
  [88, 72],
  [65, 87],
  [40, 74],
  [13, 88],
  [6, 60],
  [24, 44],
  [39, 30],
  [59, 28],
  [58, 72],
  [26, 64],
];

export function SkillConstellation() {
  const [selected, setSelected] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { active, reducedMotion } = useContinuousMotion(ref, 0.08);
  const detailId = useId();
  const skill = skillConstellation[selected];
  const evidence = projects.filter((project) =>
    skill.projects.includes(project.slug),
  );
  return (
    <div className="skill-constellation" ref={ref} data-motion-active={active}>
      <Tilt className="constellation-depth" maxTilt={3}>
        <div
          className="constellation-map"
          role="group"
          aria-label="Select a technology to explore its project evidence"
        >
          <div className="constellation-map-label">
            <Sparkles size={14} aria-hidden="true" /> A CONNECTED PRACTICE{" "}
            <span>SELECT A STAR</span>
          </div>
          <svg
            className="constellation-lines"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <ellipse
              className="constellation-orbit-trace"
              cx="50"
              cy="50"
              rx="37"
              ry="38"
            />
            <ellipse cx="50" cy="50" rx="23" ry="24" />
            {positions.map(([x, y], index) => (
              <motion.line
                key={index}
                x1="50"
                y1="50"
                x2={x}
                y2={y}
                className={index === selected ? "is-selected" : ""}
                animate={{
                  pathLength: index === selected ? 1 : 0.75,
                  opacity: index === selected ? 0.85 : 0.15,
                }}
                transition={
                  reducedMotion ? { duration: 0 } : motionTokens.reveal
                }
              />
            ))}
          </svg>
          <div className="constellation-center" aria-hidden="true">
            <Network size={26} />
            <span>
              CONNECTED
              <br />
              SYSTEMS
            </span>
          </div>
          {skillConstellation.map((item, index) => (
            <button
              className={`constellation-star ${index === selected ? "is-selected" : ""}`}
              style={
                {
                  "--star-x": `${positions[index][0]}%`,
                  "--star-y": `${positions[index][1]}%`,
                  "--star-depth": `${(index % 3) * 12 + 12}px`,
                  "--star-delay": `${index * -0.7}s`,
                } as CSSProperties
              }
              key={item.name}
              type="button"
              aria-pressed={index === selected}
              aria-controls={detailId}
              onClick={() => setSelected(index)}
            >
              <i aria-hidden="true" />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </Tilt>
      <div
        className="constellation-detail"
        id={detailId}
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="celestial-kicker">
          TECHNOLOGY / {String(selected + 1).padStart(2, "0")}
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.h3
            key={skill.name}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={motionTokens.quick}
          >
            {skill.name}
          </motion.h3>
        </AnimatePresence>
        <p>{skill.detail}</p>
        <span className="constellation-evidence-label">
          {evidence.length
            ? "EXPLORE THE EVIDENCE"
            : "ACADEMIC & PRACTICAL FOUNDATIONS"}
        </span>
        {evidence.length ? (
          <ul>
            {evidence.map((project) => (
              <li key={project.slug}>
                <a href={`?project=${project.slug}#projects`}>
                  <span>
                    {project.name}
                    <small>
                      {project.repository
                        ? "Public source · case study"
                        : "Private source · case study"}
                    </small>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="constellation-foundation">
            LAN configuration, IP addressing, DNS/DHCP and connectivity
            diagnostics in university labs and practical environments.
          </p>
        )}
        <span className="constellation-note">
          Skills demonstrated through work. No invented proficiency scores.
        </span>
      </div>
    </div>
  );
}
