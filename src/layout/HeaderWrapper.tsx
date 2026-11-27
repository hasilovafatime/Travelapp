"use client";
import { useEffect, useLayoutEffect, useState } from "react";
import Header from "./Header";

type ThemeMode = "light" | "dark";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function HeaderWrapper({
  dict,
  lang,
}: {
  dict: any;
  lang: string;
}) {
  const [mode, setMode] = useState<ThemeMode>("light");

  const applyModeToBody = (currentMode: ThemeMode) => {
    if (typeof document === "undefined") return;
    document.body.classList.toggle("darkmode", currentMode === "dark");
    document.body.classList.toggle("lightmode", currentMode === "light");
  };

  useIsomorphicLayoutEffect(() => {
    try {
      const saved = localStorage.getItem("mode");
      const initialMode: ThemeMode = saved === "dark" ? "dark" : "light";
      setMode(initialMode);
      applyModeToBody(initialMode);
    } catch {
      applyModeToBody("light");
    }
  }, [lang]);

  const changeMode = () => {
    setMode((prev) => {
      const nextMode: ThemeMode = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("mode", nextMode);
      } catch {}
      applyModeToBody(nextMode);
      return nextMode;
    });
  };

  return <Header lang={lang} dict={dict} mode={mode} changeMode={changeMode} />;
}