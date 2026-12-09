// Shared theme state. The landing page swaps its hero artwork on the same flag the
// header's toggle button flips, so both read and write one source of truth in
// localStorage instead of each keeping their own copy.
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "theme";
const EVENT = "safeplus:theme-change";

function read() {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(STORAGE_KEY) === "dark";
}

export function useTheme() {
  const [isDark, setIsDark] = useState<boolean>(read);

  useEffect(() => {
    const sync = () => setIsDark(read());
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  const toggle = useCallback(() => {
    const next = window.localStorage.getItem(STORAGE_KEY) !== "dark";
    window.localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    window.dispatchEvent(new CustomEvent(EVENT));
  }, []);

  return { isDark, setIsDark, toggle };
}
