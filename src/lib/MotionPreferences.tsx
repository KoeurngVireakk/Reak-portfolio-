import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const MotionPreferences = createContext({ paused: false, toggle: () => {} });

export function MotionPreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [paused, setPaused] = useState(() => {
    try {
      return localStorage.getItem("portfolio-motion-paused") === "true";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.dataset.motionPaused = String(paused);
    try {
      localStorage.setItem("portfolio-motion-paused", String(paused));
    } catch {
      /* Storage is optional. */
    }
  }, [paused]);
  return (
    <MotionPreferences.Provider
      value={{ paused, toggle: () => setPaused((value) => !value) }}
    >
      {children}
    </MotionPreferences.Provider>
  );
}

export function useMotionPreferences() {
  return useContext(MotionPreferences);
}
