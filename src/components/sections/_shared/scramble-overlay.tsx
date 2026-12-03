"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01АБВЖЗЛЯҚӘ§░▒▓";
const KEEP = new Set([" ", "·", ".", ",", "-", "-"]);

/**
 * Glyph "decode" that runs each time `play` changes (e.g. a hover counter).
 * The real text keeps the layout box; the scrambled copy is painted on top, so nothing reflows.
 */
export function ScrambleOverlay({
  text,
  play,
  duration = 650,
  className,
}: {
  text: string;
  play: number;
  duration?: number;
  className?: string;
}) {
  const base = useRef<HTMLSpanElement>(null);
  const over = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!play || document.dir === "rtl" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = Array.from(text);
    const start = performance.now();
    let raf = 0;
    const rest = () => {
      if (base.current) base.current.style.visibility = "";
      if (over.current) {
        over.current.style.display = "none";
        over.current.textContent = "";
      }
    };
    if (base.current) base.current.style.visibility = "hidden";
    if (over.current) over.current.style.display = "";
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      if (t >= 1) {
        rest();
        return;
      }
      const revealed = Math.floor(t * chars.length);
      if (over.current)
        over.current.textContent = chars
          .map((ch, i) => (i < revealed || KEEP.has(ch) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join("");
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      rest();
    };
  }, [play, text, duration]);

  return (
    <span className={cn("relative inline-block", className)}>
      <span ref={base}>{text}</span>
      <span ref={over} aria-hidden className="absolute inset-0" style={{ display: "none" }} />
    </span>
  );
}
