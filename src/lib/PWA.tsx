import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { RefreshCw, WifiOff, X } from "lucide-react";

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};
const PWAContext = createContext({
  canInstall: false,
  installing: false,
  installed: false,
  iosInstall: false,
  offline: false,
  offlineReady: false,
  updateReady: false,
  updating: false,
  install: () => {},
  update: () => {},
});

export function PWAProvider({ children }: { children: ReactNode }) {
  const [canInstall, setCanInstall] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [iosInstall, setIosInstall] = useState(false);
  const [offline, setOffline] = useState(!navigator.onLine);
  const [offlineReady, setOfflineReady] = useState(false);
  const [updateReady, setUpdateReady] = useState(false);
  const [updating, setUpdating] = useState(false);
  const prompt = useRef<InstallPrompt | null>(null);
  const waiting = useRef<ServiceWorker | null>(null);
  useEffect(() => {
    const standalone = matchMedia("(display-mode: standalone)");
    const syncInstalled = () =>
      setInstalled(
        standalone.matches ||
          Boolean(
            (navigator as Navigator & { standalone?: boolean }).standalone,
          ),
      );
    syncInstalled();
    setIosInstall(
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    );
    const beforeInstall = (event: Event) => {
      event.preventDefault();
      prompt.current = event as InstallPrompt;
      setCanInstall(true);
    };
    const online = () => setOffline(!navigator.onLine);
    const appInstalled = () => {
      prompt.current = null;
      setCanInstall(false);
      setInstalled(true);
    };
    standalone.addEventListener("change", syncInstalled);
    window.addEventListener("beforeinstallprompt", beforeInstall);
    window.addEventListener("appinstalled", appInstalled);
    window.addEventListener("online", online);
    window.addEventListener("offline", online);
    let disposed = false;
    let registration: ServiceWorkerRegistration | undefined;
    const message = (event: MessageEvent) => {
      if (
        event.source === navigator.serviceWorker.controller &&
        event.data?.type === "CACHE_READY"
      )
        setOfflineReady(event.data.ready === true);
    };
    const checkCache = () =>
      navigator.serviceWorker.controller?.postMessage({ type: "CACHE_STATUS" });
    const reportUpdate = () => {
      if (registration?.waiting && navigator.serviceWorker.controller) {
        waiting.current = registration.waiting;
        setUpdateReady(true);
      }
    };
    const updateFound = () =>
      registration?.installing?.addEventListener("statechange", reportUpdate);
    async function register() {
      if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
      try {
        navigator.serviceWorker.addEventListener("message", message);
        navigator.serviceWorker.addEventListener(
          "controllerchange",
          checkCache,
        );
        registration = await navigator.serviceWorker.register("/sw.js", {
          updateViaCache: "none",
        });
        if (disposed) return;
        reportUpdate();
        registration.addEventListener("updatefound", updateFound);
        await navigator.serviceWorker.ready;
        if (!disposed) checkCache();
      } catch {
        // The full online experience remains available without an offline cache.
      }
    }
    if (document.readyState === "complete") void register();
    else window.addEventListener("load", register, { once: true });
    return () => {
      disposed = true;
      standalone.removeEventListener("change", syncInstalled);
      window.removeEventListener("load", register);
      window.removeEventListener("beforeinstallprompt", beforeInstall);
      window.removeEventListener("appinstalled", appInstalled);
      window.removeEventListener("online", online);
      window.removeEventListener("offline", online);
      registration?.removeEventListener("updatefound", updateFound);
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.removeEventListener("message", message);
        navigator.serviceWorker.removeEventListener(
          "controllerchange",
          checkCache,
        );
      }
    };
  }, []);
  async function install() {
    const event = prompt.current;
    if (!event || installing) return;
    setInstalling(true);
    try {
      await event.prompt();
      await event.userChoice;
    } catch {
      // Browsers can withdraw an install prompt; keep normal browsing available.
    } finally {
      prompt.current = null;
      setCanInstall(false);
      setInstalling(false);
    }
  }
  function update() {
    if (!waiting.current || updating) return;
    setUpdating(true);
    navigator.serviceWorker.addEventListener(
      "controllerchange",
      () => location.reload(),
      { once: true },
    );
    waiting.current.postMessage({ type: "SKIP_WAITING" });
  }
  return (
    <PWAContext.Provider
      value={{
        canInstall: canInstall && !installed,
        installing,
        installed,
        iosInstall: iosInstall && !installed,
        offline,
        offlineReady,
        updateReady,
        updating,
        install,
        update,
      }}
    >
      {children}
    </PWAContext.Provider>
  );
}
export function usePWA() {
  return useContext(PWAContext);
}

export function PWAStatus() {
  const { offline, offlineReady, updateReady, updating, update } = usePWA();
  const [dismissed, setDismissed] = useState("");
  const notice = offline ? "offline" : updateReady ? "update" : "";
  // A new connection state brings back only the relevant notice.
  useEffect(() => {
    setDismissed("");
  }, [notice]);
  if (!notice || dismissed === notice) return null;
  return (
    <aside className="pwa-status" aria-label="Portfolio status">
      {offline ? (
        <WifiOff size={18} aria-hidden="true" />
      ) : (
        <RefreshCw size={18} aria-hidden="true" />
      )}
      <span role="status">
        {offline
          ? offlineReady
            ? "Offline. Portfolio saved for reading."
            : "You\u2019re offline."
          : "An update is ready."}
      </span>
      {!offline && (
        <button type="button" onClick={update} disabled={updating}>
          {updating ? "Updating\u2026" : "Refresh"}
        </button>
      )}
      <button
        className="pwa-dismiss"
        type="button"
        aria-label="Dismiss portfolio status"
        onClick={() => setDismissed(notice)}
      >
        <X size={17} aria-hidden="true" />
      </button>
    </aside>
  );
}
