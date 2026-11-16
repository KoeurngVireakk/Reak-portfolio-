import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { education, focusAreas, profile } from "../../data/portfolio";
import { SectionHeading } from "../SectionHeading";
import { Container } from "../layout/Container";
import { Reveal } from "../ui/Reveal";
import { Tilt } from "../motion/Tilt";
import { SkillConstellation } from "../visual/SkillConstellation";
import { ArchitectureExplorer } from "../architecture/ArchitectureExplorer";

export function About() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  function keyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? focusAreas.length - 1
          : (index + (event.key === "ArrowDown" ? 1 : -1) + focusAreas.length) %
            focusAreas.length;
    setActive(next);
    tabs.current[next]?.focus();
  }
  return (
    <>
      <section
        className="section section-anchor about-section compact-about"
        id="about"
        tabIndex={-1}
      >
        <Container>
          <SectionHeading
            number="01"
            eyebrow="About"
            title="Curiosity, with a practical purpose."
          />
          <div className="about-layout compact-about-layout">
            <Reveal className="profile-portrait" variant="media">
              <Tilt className="portrait-depth-frame" maxTilt={3}>
                <picture>
                  <source srcSet={profile.avatarWebp} type="image/webp" />
                  <img
                    src={profile.avatar}
                    alt="Koeurng Vireak"
                    loading="lazy"
                    width="880"
                    height="1600"
                  />
                </picture>
                <span className="portrait-edge" aria-hidden="true" />
              </Tilt>
            </Reveal>
            <Reveal className="about-statement">
              <p className="statement-lead">
                I’m Vireak, a final-year IT student in Battambang. I build web,
                mobile, and backend systems with thoughtful interfaces and clear
                security boundaries.
              </p>
              <p>
                Seeking an internship or junior role where I can contribute
                useful software and keep learning.
              </p>
              <dl className="profile-summary">
                <div>
                  <dt>Education</dt>
                  <dd>
                    {education.degree}
                    <small>{education.institution}</small>
                  </dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>
                    Full-stack & backend
                    <small>Security-minded engineering</small>
                  </dd>
                </div>
              </dl>
              <div className="inline-links">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a href={`mailto:${profile.email}`}>
                  Email me <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <section
        className="section section-anchor capabilities-section"
        id="capabilities"
        tabIndex={-1}
      >
        <Container>
          <SectionHeading
            number="02"
            eyebrow="Skills"
            title="One connected practice."
            description="Select a technology to see the work behind it."
          />
          <SkillConstellation />
          <details className="skills-details">
            <summary>
              Explore engineering foundations{" "}
              <span>Architecture, security & practical IT</span>
            </summary>
            <div className="capabilities-layout">
              <div
                className="capability-list"
                role="tablist"
                aria-label="Engineering capabilities"
                aria-orientation="vertical"
              >
                {focusAreas.map((area, index) => (
                  <button
                    type="button"
                    className={`capability-row ${active === index ? "is-active" : ""}`}
                    id={`capability-tab-${index}`}
                    key={area.title}
                    role="tab"
                    aria-controls="capability-architecture-panel"
                    aria-selected={active === index}
                    tabIndex={active === index ? 0 : -1}
                    ref={(el) => {
                      tabs.current[index] = el;
                    }}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    onKeyDown={(e) => keyboard(e, index)}
                  >
                    <span className="capability-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="capability-copy">
                      <h3>{area.title}</h3>
                      <p>{area.technologies.join(" / ")}</p>
                    </div>
                  </button>
                ))}
              </div>
              <ArchitectureExplorer
                activeIndex={active}
                onSelectLayer={setActive}
              />
            </div>
            <p className="foundation-brief">
              IT foundations: LAN networking, IP addressing, Windows/Linux, and
              workstation troubleshooting through academic labs and practical
              training.
            </p>
          </details>
        </Container>
      </section>
    </>
  );
}
