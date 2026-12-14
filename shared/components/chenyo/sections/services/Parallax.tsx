"use client";

import { useEffect, useRef } from "react";

const STRENGTH = 0.12; // 視差幅度（照片高度的比例）

/** 讓子元素裡的 .fp .bg 照片隨捲動輕微位移。手機與「減少動態效果」時關閉 */
export function Parallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let queued = false;
    const update = () => {
      queued = false;
      const els = root.querySelectorAll<HTMLElement>(".fp .bg");
      if (innerWidth <= 760 || reduce.matches) {
        els.forEach((e) => e.style.removeProperty("--py"));
        return;
      }
      const vh = innerHeight;
      els.forEach((e) => {
        const r = e.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        e.style.setProperty("--py", `${(p * -STRENGTH * r.height).toFixed(1)}px`);
      });
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
