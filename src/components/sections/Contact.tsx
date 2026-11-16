import { useRef } from "react";
import { ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import { profile } from "../../data/portfolio";
import { useContinuousMotion } from "../../lib/motionLifecycle";
import { GitHubIcon } from "../GitHubIcon";
import { Container } from "../layout/Container";
import { CelestialButton } from "../ui/CelestialButton";
import { Reveal } from "../ui/Reveal";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const { active } = useContinuousMotion(sectionRef, 0.08);
  return (
    <section
      className="section section-anchor contact-section"
      data-motion-active={active}
      id="contact"
      ref={sectionRef}
      tabIndex={-1}
    >
      <Container>
        <Reveal className="contact-panel celestial-contact" variant="system">
          <div className="final-portal" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="contact-main">
            <span className="celestial-kicker">05 / THE NEXT CHAPTER</span>
            <h2>
              Good things begin
              <br />
              with a <em>conversation.</em>
            </h2>
            <p>
              Open to internships and junior engineering roles. Have a useful
              problem to solve? Let’s talk.
            </p>
          </div>
          <div className="contact-details">
            <a href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" size={18} />
              <span>
                <small>Email</small>
                {profile.email}
              </span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a href={profile.github} rel="noopener noreferrer" target="_blank">
              <GitHubIcon size={18} />
              <span>
                <small>GitHub</small>KoeurngVireakk
              </span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <div>
              <MapPin aria-hidden="true" size={18} />
              <span>
                <small>Based in</small>
                {profile.location}
              </span>
            </div>
          </div>
          <div className="contact-bottom">
            <CelestialButton href={`mailto:${profile.email}`}>
              Start a conversation
            </CelestialButton>
            {profile.resumeUrl ? (
              <a className="text-link" href={profile.resumeUrl} download>
                <FileText size={16} aria-hidden="true" /> Download résumé
              </a>
            ) : null}
            <span>Thoughtful work. Open possibilities.</span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
