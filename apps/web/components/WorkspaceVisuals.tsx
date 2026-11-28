"use client";

import { useEffect, useRef, useState } from "react";

export function ThemeSwitch() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  useEffect(() => {
    let next: "light" | "dark" = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    try {
      const stored = localStorage.getItem("solguard_theme");
      if (stored === "light" || stored === "dark") next = stored;
    } catch { /* Theme still works when storage is unavailable. */ }
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.themeTransition = "true";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem("solguard_theme", next); } catch { /* Optional preference. */ }
  }

  return (
    <button type="button" className="theme-switch" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} onClick={toggleTheme}>
      <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        {theme === "dark" ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" strokeLinecap="round" /></> : <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5Z" strokeLinejoin="round" />}
      </svg>
    </button>
  );
}

/** Canvas pixels animate without style attributes or dynamically injected CSS. */
export function CursorAtmosphere() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(pointer: fine)");
    let frame = 0;
    let width = innerWidth;
    let height = innerHeight;
    let x = width * .7;
    let y = height * .4;
    let targetX = x;
    let targetY = y;
    let visible = false;
    const clear = () => context.clearRect(0, 0, width, height);
    const draw = () => {
      frame = 0;
      clear();
      if (!visible || reduced.matches || !fine.matches) return;
      x += (targetX - x) * .12;
      y += (targetY - y) * .12;
      const glow = context.createRadialGradient(x, y, 0, x, y, 360);
      glow.addColorStop(0, "#9945ff29");
      glow.addColorStop(.45, "#14f19512");
      glow.addColorStop(1, "#9945ff00");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);
      if (Math.abs(x - targetX) + Math.abs(y - targetY) > .5) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      width = innerWidth;
      height = innerHeight;
      const scale = Math.min(devicePixelRatio || 1, 2);
      element.width = width * scale;
      element.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      visible = event.pointerType === "mouse";
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const leave = () => { visible = false; clear(); };
    const preference = () => { if (!frame) frame = requestAnimationFrame(draw); };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    reduced.addEventListener("change", preference);
    fine.addEventListener("change", preference);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      reduced.removeEventListener("change", preference);
      fine.removeEventListener("change", preference);
    };
  }, []);
  return <canvas ref={canvas} className="cursor-atmosphere" aria-hidden="true" />;
}
