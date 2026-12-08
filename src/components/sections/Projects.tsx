import {
  Component,
  Suspense,
  ViewTransition,
  lazy,
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ErrorInfo,
  type ReactNode,
} from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LockKeyhole,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  projects,
  type Project,
  type ProjectCategory,
} from "../../data/portfolio";
import {
  motionTokens,
  projectDepth,
  projectTransition,
} from "../../lib/motion";
import { canObserveViewport } from "../../lib/motionLifecycle";
import SpotlightCard from "../react-bits/SpotlightCard";
import { useMotionPreferences } from "../../lib/MotionPreferences";
import { useDocumentVisible, useFinePointer } from "../../lib/pointer";
import { ProjectMedia } from "../projects/ProjectMedia";
import { type InspectorTab } from "../projects/EngineeringInspector";
import { SectionHeading } from "../SectionHeading";
import { Container } from "../layout/Container";
import { Reveal } from "../ui/Reveal";

const EngineeringInspector = lazy(() =>
  import("../projects/EngineeringInspector").then((mod) => ({
    default: mod.EngineeringInspector,
  })),
);

type InspectorLoadBoundaryProps = {
  children: ReactNode;
  onClose: () => void;
  resetKey: string;
};

function InspectorRecovery({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLButtonElement>("button")?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <div
      aria-labelledby="inspector-load-error-title"
      aria-modal="true"
      className="engineering-inspector-overlay"
      role="alertdialog"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
        if (event.key !== "Tab") return;
        const controls =
          panel.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}
    >
      <button
        aria-label="Close Engineering Inspector"
        className="engineering-inspector-backdrop"
        onClick={onClose}
        tabIndex={-1}
        type="button"
      />
      <div
        className="engineering-inspector-panel inspector-load-fallback"
        ref={panel}
        role="document"
      >
        <p className="pane-kicker">INSPECTOR UNAVAILABLE</p>
        <h2 id="inspector-load-error-title">
          The project details could not be loaded.
        </h2>
        <p>
          The site may have been updated while this page was open. Reload to
          request the latest files.
        </p>
        <div className="inspector-load-actions">
          <button
            className="button button-primary"
            onClick={() => window.location.reload()}
            type="button"
          >
            Reload Portfolio
          </button>
          <button
            className="button button-secondary"
            onClick={onClose}
            type="button"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
}

class InspectorLoadBoundary extends Component<
  InspectorLoadBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // The fallback below provides recovery without exposing implementation details.
  }

  componentDidUpdate(previousProps: InspectorLoadBoundaryProps) {
    if (previousProps.resetKey !== this.props.resetKey && this.state.failed) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <InspectorRecovery onClose={this.props.onClose} />;
  }
}

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "Web",
  "Backend",
  "Mobile",
  "AI/CV",
  "Security",
];

type ProjectFilter = (typeof categories)[number];

function getCategoryFromUrl(): { category: ProjectFilter; invalid: boolean } {
  if (typeof window === "undefined") return { category: "All", invalid: false };
  const requested = new URL(window.location.href).searchParams.get("work");
  if (!requested) return { category: "All", invalid: false };

  const category = categories.find(
    (item) => item.toLowerCase() === requested.toLowerCase(),
  );
  return category
    ? { category, invalid: false }
    : { category: "All", invalid: true };
}

function getInspectorFromUrl(): {
  projectSlug: string | null;
  view: InspectorTab | null;
} {
  if (typeof window === "undefined") return { projectSlug: null, view: null };
  const params = new URL(window.location.href).searchParams;
  const projectSlug = params.get("project");
  const viewParam = params.get("view") as InspectorTab | null;
  const validViews: InspectorTab[] = [
    "overview",
    "architecture",
    "security",
    "testing",
    "decisions",
  ];
  const view = viewParam && validViews.includes(viewParam) ? viewParam : null;
  return { projectSlug, view };
}

function projectSupportsInspectorTab(project: Project, tab: InspectorTab) {
  if (tab === "overview") return true;
  if (tab === "architecture") return Boolean(project.architectureTiers?.length);
  if (tab === "security")
    return Boolean(project.securityDetails?.length || project.security);
  if (tab === "testing")
    return Boolean(project.testingDetails?.length || project.testing);
  return Boolean(project.decisions?.length);
}

function sanitizeCurrentUrl() {
  if (typeof window === "undefined") return;

  const url = new URL(window.location.href);
  let changed = false;
  const { invalid: invalidCategory } = getCategoryFromUrl();
  if (invalidCategory) {
    url.searchParams.delete("work");
    changed = true;
  }

  const rawProject = url.searchParams.get("project");
  const rawView = url.searchParams.get("view");
  const validViews: InspectorTab[] = [
    "overview",
    "architecture",
    "security",
    "testing",
    "decisions",
  ];
  const project = rawProject
    ? projects.find((item) => item.slug === rawProject)
    : undefined;

  if (rawProject && !project) {
    url.searchParams.delete("project");
    url.searchParams.delete("view");
    changed = true;
  } else if (!rawProject && rawView) {
    url.searchParams.delete("view");
    changed = true;
  } else if (project && rawView) {
    const requestedView = validViews.includes(rawView as InspectorTab)
      ? (rawView as InspectorTab)
      : null;
    if (
      requestedView === null ||
      requestedView === "overview" ||
      !projectSupportsInspectorTab(project, requestedView)
    ) {
      url.searchParams.delete("view");
      changed = true;
    }
  }

  if (changed) {
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }
}

function updateInspectorUrl(
  project: Project | null,
  tab?: InspectorTab,
  replace = false,
) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (project) {
    url.searchParams.set("project", project.slug);
    if (tab && tab !== "overview") {
      url.searchParams.set("view", tab);
    } else {
      url.searchParams.delete("view");
    }
  } else {
    url.searchParams.delete("project");
    url.searchParams.delete("view");
  }

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  if (replace) {
    window.history.replaceState(null, "", nextUrl);
  } else {
    window.history.pushState(null, "", nextUrl);
  }
}

function projectId(project: Project) {
  return `project-${project.shortName.toLowerCase()}`;
}

function projectAccent(project: Project) {
  return { "--project-accent": project.accent } as CSSProperties;
}

type ProjectNarrativeProps = {
  project: Project;
  onInspect: (
    project: Project,
    tab?: InspectorTab,
    trigger?: HTMLElement,
  ) => void;
};

function ProjectNarrative({ project, onInspect }: ProjectNarrativeProps) {
  const reduced = useReducedMotion();
  const { paused } = useMotionPreferences();
  const visible = useDocumentVisible();
  const finePointer = useFinePointer();
  return (
    <SpotlightCard className="project-content compact-project-content v7-project-spotlight" disabled={!!reduced || paused || !visible || !finePointer} spotlightColor={project.accent} intensity={0.12} spotlightSize={260} borderGlow={0.30} proximity={0} flare={false}>
      <p className="project-tagline">{project.tagline}</p>
      <h3 className="project-title-heading">{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <ul className="tech-list" aria-label={`${project.name} technology stack`}>
        {project.stack.slice(0, 4).map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      <footer className="project-footer">
        <button
          type="button"
          className="inspect-system-btn"
          onClick={(event) =>
            onInspect(project, "overview", event.currentTarget)
          }
        >
          <span>Explore case study</span>
          <span className="sr-only"> for {project.name}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        {project.repository ? (
          <a
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="project-repo-link"
          >
            Source <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ) : (
          <span className="private-label">
            <LockKeyhole size={12} aria-hidden="true" /> Private source
          </span>
        )}
      </footer>
    </SpotlightCard>
  );
}

function ProjectHeader({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  return (
    <header className="project-case-header">
      <span>
        CASE {String(index + 1).padStart(2, "0")} /{" "}
        {String(total).padStart(2, "0")}
      </span>
      <span>{project.categories.slice(0, 2).join(" / ")}</span>
    </header>
  );
}

type FeaturedChapterProps = {
  project: Project;
  index: number;
  total: number;
  active: boolean;
  onEnter: (project: Project) => void;
  showMedia: boolean;
  onInspect: (
    project: Project,
    tab?: InspectorTab,
    trigger?: HTMLElement,
  ) => void;
};

function FeaturedChapter({
  project,
  index,
  total,
  active,
  onEnter,
  showMedia,
  onInspect,
}: FeaturedChapterProps) {
  const reduceMotion = useReducedMotion();
  const canObserve = canObserveViewport();

  return (
    <motion.article
      className={`featured-chapter ${active ? "is-active" : "is-inactive"}`}
      id={projectId(project)}
      tabIndex={-1}
      onViewportEnter={canObserve ? () => onEnter(project) : undefined}
      viewport={{ amount: 0.38, margin: "-18% 0px -24% 0px" }}
      initial={reduceMotion || !canObserve ? false : { y: 18 }}
      whileInView={canObserve ? { y: 0 } : undefined}
      transition={motionTokens.revealSoft}
      style={projectAccent(project)}
    >
      <span className="featured-chapter-index" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <ProjectHeader index={index} project={project} total={total} />
      {showMedia ? (
        <div className="featured-mobile-media">
          <ProjectMedia compact index={index} project={project} />
        </div>
      ) : null}
      <ProjectNarrative onInspect={onInspect} project={project} />
    </motion.article>
  );
}

function SecondaryProject({
  project,
  index,
  total,
  onInspect,
}: {
  project: Project;
  index: number;
  total: number;
  onInspect: (
    project: Project,
    tab?: InspectorTab,
    trigger?: HTMLElement,
  ) => void;
}) {
  return (
    <article
      className="secondary-project"
      id={projectId(project)}
      style={projectAccent(project)}
    >
      <ProjectHeader index={index} project={project} total={total} />
      <div className="secondary-project-layout">
        <ProjectNarrative onInspect={onInspect} project={project} />
      </div>
    </article>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectFilter>(
    () => getCategoryFromUrl().category,
  );
  const reduceMotion = useReducedMotion();
  const desktopStory = false;

  // Initial inspector state from URL
  const initialInspector = useMemo(() => {
    const { projectSlug, view } = getInspectorFromUrl();
    if (!projectSlug) return { project: null, tab: "overview" as InspectorTab };
    const found = projects.find((p) => p.slug === projectSlug);
    const requestedTab = view ?? "overview";
    return {
      project: found ?? null,
      tab:
        found && projectSupportsInspectorTab(found, requestedTab)
          ? requestedTab
          : ("overview" as InspectorTab),
    };
  }, []);

  const [inspectingProject, setInspectingProject] = useState<Project | null>(
    initialInspector.project,
  );
  const [activeInspectorTab, setActiveInspectorTab] = useState<InspectorTab>(
    initialInspector.tab,
  );
  const [triggerElement, setTriggerElement] = useState<HTMLElement | null>(
    null,
  );
  const isHistoryPushedRef = useRef(false);

  useEffect(() => {
    sanitizeCurrentUrl();
  }, []);

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? projects
        : projects.filter((project) =>
            project.categories.includes(activeCategory),
          ),
    [activeCategory],
  );
  const featuredProjects = useMemo(
    () => filteredProjects.filter((project) => project.featured),
    [filteredProjects],
  );
  const secondaryProjects = useMemo(
    () => filteredProjects.filter((project) => !project.featured),
    [filteredProjects],
  );
  const [activeFeaturedName, setActiveFeaturedName] = useState(
    featuredProjects[0]?.name ?? "",
  );
  const activeFeatured =
    featuredProjects.find((project) => project.name === activeFeaturedName) ??
    featuredProjects[0];
  const activeFeaturedIndex = activeFeatured
    ? featuredProjects.findIndex(
        (project) => project.slug === activeFeatured.slug,
      )
    : -1;
  const previousFeatured =
    activeFeaturedIndex >= 0
      ? featuredProjects[
          (activeFeaturedIndex - 1 + featuredProjects.length) %
            featuredProjects.length
        ]
      : undefined;
  const nextFeatured =
    activeFeaturedIndex >= 0
      ? featuredProjects[(activeFeaturedIndex + 1) % featuredProjects.length]
      : undefined;

  useEffect(() => {
    setActiveFeaturedName(featuredProjects[0]?.name ?? "");
  }, [activeCategory, featuredProjects]);

  // Handle URL restoration and popstate
  useEffect(() => {
    const handlePopState = () => {
      isHistoryPushedRef.current = false;

      // 1. Work category
      const { category, invalid } = getCategoryFromUrl();
      startTransition(() => setActiveCategory(category));

      // 2. Project inspector
      const { projectSlug, view } = getInspectorFromUrl();
      if (projectSlug) {
        const matched = projects.find((p) => p.slug === projectSlug);
        if (matched) {
          setInspectingProject(matched);
          const requestedTab = view ?? "overview";
          setActiveInspectorTab(
            projectSupportsInspectorTab(matched, requestedTab)
              ? requestedTab
              : "overview",
          );
        } else {
          setInspectingProject(null);
        }
      } else {
        setInspectingProject(null);
      }

      if (invalid || projectSlug || view) sanitizeCurrentUrl();
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function selectCategory(category: ProjectFilter) {
    if (category === activeCategory) return;

    const url = new URL(window.location.href);
    if (category === "All") url.searchParams.delete("work");
    else url.searchParams.set("work", category);
    window.history.pushState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );

    startTransition(() => setActiveCategory(category));
  }

  const openInspector = useCallback(
    (
      project: Project,
      tab: InspectorTab = "overview",
      trigger?: HTMLElement,
    ) => {
      setTriggerElement(trigger ?? null);
      setInspectingProject(project);
      setActiveInspectorTab(tab);
      isHistoryPushedRef.current = true;
      updateInspectorUrl(project, tab, false);
    },
    [],
  );

  const closeInspector = useCallback(() => {
    if (isHistoryPushedRef.current) {
      isHistoryPushedRef.current = false;
      window.history.back();
    } else {
      updateInspectorUrl(null, undefined, true);
      setInspectingProject(null);
    }
  }, []);

  const handleSelectTab = useCallback(
    (tab: InspectorTab) => {
      setActiveInspectorTab(tab);
      if (inspectingProject) {
        updateInspectorUrl(inspectingProject, tab, true);
      }
    },
    [inspectingProject],
  );

  const handleSelectProject = useCallback(
    (project: Project) => {
      const nextTab = projectSupportsInspectorTab(project, activeInspectorTab)
        ? activeInspectorTab
        : "overview";
      setInspectingProject(project);
      setActiveInspectorTab(nextTab);
      updateInspectorUrl(project, nextTab, true);
    },
    [activeInspectorTab],
  );

  function navigateToFeatured(project: Project) {
    setActiveFeaturedName(project.name);
    document.getElementById(projectId(project))?.focus({ preventScroll: true });
    document.getElementById(projectId(project))?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <section
      className="section section-anchor projects-section"
      id="projects"
      style={
        activeFeatured
          ? ({
              "--active-project-accent": activeFeatured.accent,
            } as CSSProperties)
          : undefined
      }
      tabIndex={-1}
    >
      <Container>
        <SectionHeading
          number="03"
          eyebrow="Celestial realms / Selected work"
          title="Selected systems."
          description="A concise introduction. The architecture, decisions and evidence are one click deeper."
        />

        <Reveal className="project-filter-wrap" variant="structural">
          <div
            className="project-filters"
            aria-label="Filter projects"
            role="group"
          >
            {categories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  type="button"
                  aria-pressed={active}
                  className={active ? "active" : ""}
                  key={category}
                  onClick={() => selectCategory(category)}
                >
                  {category}
                  {active ? (
                    <ViewTransition
                      default="none"
                      name="project-filter-indicator"
                      share={
                        reduceMotion ? "none" : "filter-indicator-transition"
                      }
                    >
                      <span className="filter-indicator" />
                    </ViewTransition>
                  ) : null}
                </button>
              );
            })}
          </div>
          <span aria-hidden="true">{filteredProjects.length} projects</span>
          <span className="sr-only" aria-atomic="true" aria-live="polite">
            {activeCategory === "All" ? "All categories" : activeCategory}:{" "}
            {filteredProjects.length} projects shown.
          </span>
        </Reveal>

        {filteredProjects.length === 0 ? (
          <div className="project-empty" role="status">
            <h3>No projects in this realm yet.</h3>
            <p>Explore another discipline to see the available case studies.</p>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => selectCategory("All")}
            >
              Show all projects
            </button>
          </div>
        ) : null}
        {featuredProjects.length > 1 ? (
          <nav
            className="realm-index"
            aria-label="Jump to a featured case study"
          >
            {featuredProjects.map((project, index) => (
              <a
                href={`#${projectId(project)}`}
                key={project.slug}
                aria-current={
                  activeFeatured?.slug === project.slug ? "location" : undefined
                }
                onClick={(event) => {
                  event.preventDefault();
                  navigateToFeatured(project);
                }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{project.name}</strong>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </nav>
        ) : null}
        {featuredProjects.length > 0 ? (
          <div
            className={`featured-story ${desktopStory ? "is-desktop-story" : "is-mobile-story"}`}
          >
            {desktopStory ? (
              <div className="featured-visual-column">
                <div className="featured-visual-sticky">
                  <AnimatePresence initial={false} mode="wait">
                    {activeFeatured ? (
                      <motion.div
                        key={activeFeatured.name}
                        initial={reduceMotion ? false : projectDepth.enter}
                        animate={projectDepth.center}
                        exit={reduceMotion ? undefined : projectDepth.exit}
                        transition={projectTransition}
                        style={projectAccent(activeFeatured)}
                      >
                        <ProjectMedia
                          index={projects.indexOf(activeFeatured)}
                          project={activeFeatured}
                        />
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  {activeFeatured && previousFeatured && nextFeatured ? (
                    <nav
                      className="project-sequence-nav"
                      aria-label="Featured project navigation"
                    >
                      <button
                        aria-label={`Previous project: ${previousFeatured.name}`}
                        onClick={() => navigateToFeatured(previousFeatured)}
                        type="button"
                      >
                        <ChevronLeft aria-hidden="true" size={16} />
                      </button>
                      <div
                        aria-live="polite"
                        className="project-sequence-current"
                      >
                        <span>
                          {String(activeFeaturedIndex + 1).padStart(2, "0")} /{" "}
                          {String(featuredProjects.length).padStart(2, "0")}
                        </span>
                        <AnimatePresence initial={false} mode="wait">
                          <motion.strong
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              reduceMotion ? undefined : { opacity: 0, y: -4 }
                            }
                            initial={
                              reduceMotion ? false : { opacity: 0, y: 4 }
                            }
                            key={activeFeatured.slug}
                            transition={{ duration: reduceMotion ? 0 : 0.24 }}
                          >
                            {activeFeatured.name}
                          </motion.strong>
                        </AnimatePresence>
                      </div>
                      <button
                        aria-label={`Next project: ${nextFeatured.name}`}
                        onClick={() => navigateToFeatured(nextFeatured)}
                        type="button"
                      >
                        <ChevronRight aria-hidden="true" size={16} />
                      </button>
                    </nav>
                  ) : null}
                </div>
              </div>
            ) : null}

            <div className="featured-chapters">
              {featuredProjects.map((project) => (
                <ViewTransition
                  enter={reduceMotion ? "none" : "project-filter-enter"}
                  exit={reduceMotion ? "none" : "project-filter-exit"}
                  key={project.name}
                  update={reduceMotion ? "none" : "project-filter-move"}
                >
                  <FeaturedChapter
                    active={activeFeatured?.slug === project.slug}
                    index={projects.indexOf(project)}
                    onEnter={(current) => {
                      if (desktopStory) setActiveFeaturedName(current.name);
                    }}
                    onInspect={openInspector}
                    project={project}
                    showMedia={!desktopStory}
                    total={projects.length}
                  />
                </ViewTransition>
              ))}
            </div>
          </div>
        ) : null}

        {secondaryProjects.length > 0 ? (
          <section
            className="additional-projects"
            aria-labelledby="additional-projects-title"
          >
            <div className="additional-projects-heading">
              <span>Additional systems</span>
              <h3 id="additional-projects-title">More engineering work</h3>
            </div>
            <div>
              {secondaryProjects.map((project) => (
                <ViewTransition
                  enter={reduceMotion ? "none" : "project-filter-enter"}
                  exit={reduceMotion ? "none" : "project-filter-exit"}
                  key={project.name}
                  update={reduceMotion ? "none" : "project-filter-move"}
                >
                  <SecondaryProject
                    index={projects.indexOf(project)}
                    onInspect={openInspector}
                    project={project}
                    total={projects.length}
                  />
                </ViewTransition>
              ))}
            </div>
          </section>
        ) : null}
      </Container>

      {/* Lazy / conditionally rendered Engineering Inspector */}
      <InspectorLoadBoundary
        onClose={closeInspector}
        resetKey={inspectingProject?.slug ?? "closed"}
      >
        <Suspense
          fallback={
            inspectingProject ? (
              <div className="inspector-loading" role="status">
                <span>Opening project evidence…</span>
                <button
                  className="button button-secondary"
                  type="button"
                  onClick={closeInspector}
                >
                  Cancel
                </button>
              </div>
            ) : null
          }
        >
          <AnimatePresence>
            {inspectingProject ? (
              <EngineeringInspector
                key="engineering-inspector"
                activeTab={activeInspectorTab}
                onClose={closeInspector}
                onSelectProject={handleSelectProject}
                onSelectTab={handleSelectTab}
                project={inspectingProject}
                triggerElement={triggerElement}
              />
            ) : null}
          </AnimatePresence>
        </Suspense>
      </InspectorLoadBoundary>
    </section>
  );
}
