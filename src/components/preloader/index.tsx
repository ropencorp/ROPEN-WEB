"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence } from "framer-motion";
import Loader from "./loader";
import { BOOT_KEY } from "./boot";

type PreloaderContextType = {
  isLoading: boolean;
  loadingPercent: number;
  bypassLoading: () => void;
};

const INITIAL: PreloaderContextType = {
  isLoading: true,
  loadingPercent: 0,
  bypassLoading: () => {},
};

export const preloaderContext = createContext<PreloaderContextType>(INITIAL);

export const usePreloader = () => useContext(preloaderContext);

const MIN_TIME = 1500;
const MAX_TIME = 2600;

type PreloaderProps = {
  children: ReactNode;
  disabled?: boolean;
};

function Preloader({ children, disabled = false }: PreloaderProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingPercent, setLoadingPercent] = useState(0);
  const cleanup = useRef<() => void>(() => {});

  const bypassLoading = useCallback(() => {
    cleanup.current();
    setLoadingPercent(100);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const skip = disabled || document.documentElement.dataset.boot === "skip";
    try {
      sessionStorage.setItem(BOOT_KEY, "1");
    } catch {}

    if (skip) {
      bypassLoading();
      return;
    }

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const tick = setInterval(() => {
      setLoadingPercent((p) => Math.min(92, p + 8 + Math.random() * 14));
    }, 140);

    cleanup.current = () => {
      cancelled = true;
      clearInterval(tick);
      timers.forEach(clearTimeout);
    };

    const wait = (ms: number) =>
      new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    const fontsReady = document.fonts ? document.fonts.ready.then(() => {}) : Promise.resolve();

    Promise.race([Promise.all([wait(MIN_TIME), fontsReady]), wait(MAX_TIME)]).then(() => {
      if (cancelled) return;
      clearInterval(tick);
      setLoadingPercent(100);
      timers.push(setTimeout(() => !cancelled && setIsLoading(false), 350));
    });

    return () => cleanup.current();
  }, [disabled, bypassLoading]);

  return (
    <preloaderContext.Provider value={{ isLoading, loadingPercent, bypassLoading }}>
      <AnimatePresence>{isLoading && <Loader />}</AnimatePresence>
      {children}
    </preloaderContext.Provider>
  );
}

export default Preloader;
