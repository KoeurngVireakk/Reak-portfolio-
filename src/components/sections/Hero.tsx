import { useRef } from "react";
import ShinyText from "../react-bits/ShinyText";
import { useContinuousMotion } from "../../lib/motionLifecycle";
import { ArrowDown, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "../layout/Container";
import { facts, profile } from "../../data/portfolio";
import { heroItemVariants, staggerSlow } from "../../lib/motion";
import { HeadlineReveal } from "../motion/HeadlineReveal";
import { CelestialButton } from "../ui/CelestialButton";
import { HeroSpatialScene } from "../visual/HeroSpatialScene";

export function Hero({ theme }: { theme: "dark" | "light" }) {
  const heroRef = useRef<HTMLElement>(null);
  const { active, reducedMotion } = useContinuousMotion(heroRef, 0.08);
  const reduceMotion = useReducedMotion() || reducedMotion;
  return (
    <section
      className="hero celestial-hero section-anchor"
      id="home"
      ref={heroRef}
      tabIndex={-1}
    >
      <HeroSpatialScene />
      <Container className="hero-layout celestial-hero-layout">
        <motion.div
          className="hero-copy"
          animate="visible"
          initial={reduceMotion ? false : "hidden"}
          variants={staggerSlow}
        >
          <motion.p className="celestial-edition" variants={heroItemVariants}>
            <span /> PORTFOLIO / VII <span className="edition-rule" /> THE
            INTERACTIVE EDITORIAL
          </motion.p>
          <motion.p className="hero-overline" variants={heroItemVariants}>
            <ShinyText text="An engineer’s mind. An explorer’s spirit." color={theme === "dark" ? "#f3eee0" : "#142b35"} shineColor={theme === "dark" ? "#ffffff" : "#795616"} speed={2.4} delay={12} disabled={!active} />
          </motion.p>
          <HeadlineReveal lines={["Koeurng", "Vireak."]} />
          <motion.p className="celestial-role" variants={heroItemVariants}>
            Full-stack developer <span>·</span> IT student
          </motion.p>
          <motion.p className="hero-intro" variants={heroItemVariants}>
            Thoughtful interfaces. Dependable systems.
            <br />
            Building from Battambang, Cambodia.
          </motion.p>
          <motion.div className="hero-actions" variants={heroItemVariants}>
            <CelestialButton href="#projects" direction="down">
              Explore my work
            </CelestialButton>
            <CelestialButton href="#contact" variant="secondary">
              Let’s connect
            </CelestialButton>
          </motion.div>
          <motion.div
            className="hero-location-line"
            variants={heroItemVariants}
          >
            <span className="availability-dot" /> Open to internship & junior
            opportunities
          </motion.div>
        </motion.div>
        <a className="hero-signature hero-human-signature" href="#about">
          <picture>
            <source srcSet={profile.avatarWebp} type="image/webp" />
            <img src={profile.avatar} alt="" width="880" height="1600" />
          </picture>
          <div>
            <span>Meet the developer</span>
            <strong>{profile.name}</strong>
            <span className="hero-profile-location">
              <MapPin size={11} aria-hidden="true" /> {profile.location}
            </span>
          </div>
        </a>
        <a className="hero-scroll-cue" href="#projects">
          <span>EXPLORE THE WORK</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </Container>
      <Container className="fact-rail" aria-label="Profile facts">
        {facts.slice(0, 3).map((fact) => (
          <div key={fact.label}>
            <span>{fact.label}</span>
            <strong>{fact.value}</strong>
          </div>
        ))}
        <a href="#about">
          Meet the developer <ArrowDown size={14} aria-hidden="true" />
        </a>
      </Container>
    </section>
  );
}
