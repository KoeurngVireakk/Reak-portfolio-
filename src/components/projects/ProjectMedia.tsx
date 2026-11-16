import { useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Layers3, RefreshCw } from "lucide-react";
import type { Project, ProjectMediaAsset } from "../../data/portfolio";
import { Tilt } from "../motion/Tilt";
import { DepthScene } from "../motion/DepthScene";

type ProjectMediaProps = { project: Project; index: number; compact?: boolean };

function ProjectCapture({
  asset,
  mobile,
}: {
  asset: ProjectMediaAsset;
  mobile: boolean;
}) {
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [attempt, setAttempt] = useState(0);
  return (
    <div
      className={`realm-capture ${mobile ? "is-mobile-capture" : ""}`}
      data-image-state={state}
    >
      {state === "loading" ? (
        <span className="capture-status" role="status">
          Loading project capture…
        </span>
      ) : null}
      {state === "failed" ? (
        <div className="capture-status" role="status">
          <p>Capture could not be loaded.</p>
          <button
            type="button"
            onClick={() => {
              setState("loading");
              setAttempt((value) => value + 1);
            }}
          >
            <RefreshCw size={14} aria-hidden="true" /> Try again
          </button>
        </div>
      ) : null}
      <a
        href={asset.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full capture: ${asset.alt}`}
      >
        <img
          key={attempt}
          src={asset.src}
          alt={asset.alt}
          loading="lazy"
          decoding="async"
          width={mobile ? 600 : 1200}
          height={mobile ? 1336 : 800}
          onLoad={() => setState("ready")}
          onError={() => setState("failed")}
        />
        <span className="capture-open">
          <ArrowUpRight size={14} aria-hidden="true" /> Full capture
        </span>
      </a>
    </div>
  );
}

/** Missing media is an explicitly labeled diagram, never a fabricated app UI. */
export function ProjectMedia({
  project,
  index,
  compact = false,
}: ProjectMediaProps) {
  const hasCapture = Boolean(project.media?.assets.length);
  return (
    <DepthScene className="project-realm-depth">
      <figure
        className={`project-media realm-media realm-${project.slug} ${hasCapture ? "has-media" : "is-placeholder"} ${compact ? "is-compact" : ""}`}
        style={{ "--project-accent": project.accent } as CSSProperties}
      >
        <div className="realm-metadata">
          <span>REALM / {String(index + 1).padStart(2, "0")}</span>
          <span>
            {hasCapture ? "ACTUAL APP CAPTURE" : "ARCHITECTURE STUDY"}
          </span>
        </div>
        <Tilt className="realm-stage" maxTilt={2}>
          <div className="realm-orbit" aria-hidden="true" />
          {hasCapture ? (
            <div className="realm-capture-layout">
              <ProjectCapture
                key={project.media!.assets[0].src}
                asset={project.media!.assets[0]}
                mobile={project.media!.kind === "mobile"}
              />
              <div className="realm-capture-notes">
                <span className="realm-seal" aria-hidden="true">
                  {project.shortName}
                </span>
                <strong>{project.name}</strong>
                <p>{project.stack.slice(0, 3).join(" / ")}</p>
                <span>
                  Designed around
                  <br />
                  real workflows.
                </span>
              </div>
            </div>
          ) : (
            <div className="realm-blueprint">
              <div className="realm-blueprint-title">
                <Layers3 size={20} aria-hidden="true" />
                <span>{project.shortName} / SYSTEM MAP</span>
              </div>
              {project.architectureTiers?.map((tier, i) => (
                <div className="realm-tier-wrap" key={tier.tier}>
                  {i > 0 ? (
                    <ArrowDown
                      className="realm-tier-arrow"
                      size={16}
                      aria-hidden="true"
                    />
                  ) : null}
                  <div className="realm-tier">
                    <span>{tier.tier}</span>
                    <strong>{tier.technology}</strong>
                  </div>
                </div>
              ))}
              <p className="realm-missing-note">
                Architecture visualization.
                <br />
                An authentic application screenshot is not available yet.
              </p>
            </div>
          )}
        </Tilt>
        <figcaption>
          <span>{project.name}</span>
          <span>
            {hasCapture
              ? "Actual development capture"
              : "Diagram · not an app screenshot"}
          </span>
        </figcaption>
      </figure>
    </DepthScene>
  );
}
