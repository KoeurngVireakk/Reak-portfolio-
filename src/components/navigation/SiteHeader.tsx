import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Download,
  Mail,
  Menu,
  Moon,
  Pause,
  Play,
  Sparkles,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMotionPreferences } from "../../lib/MotionPreferences";
import { usePWA } from "../../lib/PWA";
import { motionTokens } from "../../lib/motion";

const items = [
  { id: "projects", label: "Work", icon: BriefcaseBusiness },
  { id: "about", label: "About", icon: UserRound },
  { id: "capabilities", label: "Skills", icon: Sparkles },
  { id: "journey", label: "Journey", icon: ArrowUpRight },
  { id: "contact", label: "Contact", icon: Mail },
];
function navigate(id: string, history = true) {
  const target = document.getElementById(id);
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
  if (history) {
    const url = new URL(location.href);
    url.hash = id;
    window.history.pushState(null, "", url.pathname + url.search + url.hash);
  }
}
export function SiteHeader({
  theme,
  onToggleTheme,
  activeSection = "home",
}: {
  theme: "dark" | "light";
  onToggleTheme: (origin?: { x: number; y: number }) => void;
  activeSection?: string;
}) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null),
    menu = useRef<HTMLButtonElement>(null),
    lastHash = useRef(location.hash);
  const { paused, toggle } = useMotionPreferences();
  const {
    canInstall,
    install,
    installing,
    installed,
    iosInstall,
    offlineReady,
    offline,
    updateReady,
    updating,
    update,
  } = usePWA();
  const reduce = useReducedMotion();
  function go(id: string) {
    navigate(id);
    lastHash.current = "#" + id;
    setOpen(false);
  }
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menu.current?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (open && !header.current?.contains(event.target as Node))
        setOpen(false);
    }
    window.addEventListener("keydown", escape);
    window.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  useEffect(() => {
    if (open)
      header.current
        ?.querySelector<HTMLAnchorElement>(".nav-popover a")
        ?.focus();
  }, [open]);
  useEffect(() => {
    function restore() {
      if (location.hash === lastHash.current) return;
      lastHash.current = location.hash;
      navigate(location.hash.slice(1) || "home", false);
    }
    window.addEventListener("popstate", restore);
    const initial = location.hash.slice(1);
    if (initial) {
      requestAnimationFrame(() => {
        const el = document.getElementById(initial);
        el?.focus({ preventScroll: true });
        el?.scrollIntoView({ behavior: "instant", block: "start" });
      });
    }
    return () => window.removeEventListener("popstate", restore);
  }, []);
  return (
    <>
      <header className="site-header refined-header" ref={header}>
        <a
          className="brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            go("home");
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            KV
          </span>
          <span className="brand-copy">
            <strong>
              Vireak<span className="brand-period">.</span>
            </strong>
            <small>DEVELOPER / CAMBODIA</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {items.slice(0, 4).map((item) => (
            <a
              key={item.id}
              href={"#" + item.id}
              aria-current={activeSection === item.id ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                go(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="header-contact"
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              go("contact");
            }}
          >
            Let’s talk <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            className="icon-button"
            type="button"
            aria-label={
              theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            onClick={(event) => {
              const r = event.currentTarget.getBoundingClientRect();
              onToggleTheme({
                x: r.left + r.width / 2,
                y: r.top + r.height / 2,
              });
            }}
          >
            {theme === "dark" ? (
              <Sun size={17} aria-hidden="true" />
            ) : (
              <Moon size={17} aria-hidden="true" />
            )}
          </button>
          <button
            ref={menu}
            type="button"
            className="nav-menu-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="site-navigation-panel"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </div>
        <AnimatePresence>
          {open ? (
            <motion.div
              className="nav-popover"
              id="site-navigation-panel"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -5 }}
              transition={motionTokens.quick}
            >
              <nav aria-label="Mobile navigation">
                {items.map((item) => (
                  <a
                    key={item.id}
                    href={"#" + item.id}
                    aria-current={
                      activeSection === item.id ? "location" : undefined
                    }
                    onClick={(event) => {
                      event.preventDefault();
                      go(item.id);
                    }}
                  >
                    <item.icon size={16} aria-hidden="true" />
                    {item.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </nav>
              <div className="nav-preferences">
                <button
                  type="button"
                  onClick={toggle}
                  aria-pressed={paused}
                  aria-label={
                    paused ? "Resume ambient motion" : "Pause ambient motion"
                  }
                >
                  {paused ? (
                    <Play size={15} aria-hidden="true" />
                  ) : (
                    <Pause size={15} aria-hidden="true" />
                  )}
                  <span>{paused ? "Resume motion" : "Pause motion"}</span>
                  <span className="preference-state">
                    {paused ? "Off" : "On"}
                  </span>
                </button>
                {canInstall ? (
                  <button type="button" onClick={install} disabled={installing}>
                    <Download size={15} aria-hidden="true" />
                    <span>
                      {installing ? "Installing…" : "Install portfolio"}
                    </span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                ) : null}
                {updateReady && !offline ? (
                  <button type="button" onClick={update} disabled={updating}>
                    <Download size={15} aria-hidden="true" />
                    <span>{updating ? "Updating…" : "Update portfolio"}</span>
                  </button>
                ) : null}
              </div>
              {iosInstall ? (
                <details className="install-help">
                  <summary>Add to Home Screen</summary>
                  <p>
                    In Safari, tap Share, then Add to Home Screen. Turn on Open
                    as Web App if shown, then tap Add.
                  </p>
                </details>
              ) : null}
              <p>
                {offlineReady ? (
                  <>
                    <Check size={12} aria-hidden="true" />{" "}
                    {offline
                      ? "Offline · saved for reading"
                      : "Available offline"}
                  </>
                ) : installed ? (
                  "Opened as an app"
                ) : (
                  "Your work, a tap away."
                )}
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
      <nav className="mobile-bottom-nav" aria-label="Quick navigation">
        {items
          .filter((item) => item.id !== "journey")
          .map((item) => (
            <a
              key={item.id}
              href={"#" + item.id}
              aria-current={activeSection === item.id ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                go(item.id);
              }}
            >
              <item.icon size={18} aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          ))}
      </nav>
    </>
  );
}
