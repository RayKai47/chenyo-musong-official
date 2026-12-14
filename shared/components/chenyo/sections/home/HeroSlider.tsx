"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { HeroSlide } from "@/shared/lib/chenyo/types";
import { bgVars } from "@/shared/components/ui/bg";
import { ButtonLink, Buttons } from "@/shared/components/ui/ButtonLink";
import { Icon } from "@/shared/components/ui/Icon";

const INTERVAL = 6500; // 每張停留毫秒
const FADE = 380; // 文字淡出時間

/** 首頁輪播 banner。網址加 ?still=1 會停止自動播放（截圖用）；系統設定「減少動態效果」時也不自動播放 */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [cur, setCur] = useState(0); // 目前顯示的照片
  const [copy, setCopy] = useState(0); // 目前顯示的文字（比照片晚一點換）
  const [out, setOut] = useState(false);
  const [auto, setAuto] = useState(false);
  const [tick, setTick] = useState(0); // 重新開始進度條
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const still = new URLSearchParams(location.search).has("still");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAuto(!still && !reduce);
  }, []);

  const go = useCallback(
    (n: number) => {
      const next = (n + slides.length) % slides.length;
      setCur(next);
      setOut(true);
      setTick((t) => t + 1);
      setTimeout(() => {
        setCopy(next);
        setOut(false);
      }, FADE);
    },
    [slides.length],
  );

  useEffect(() => {
    if (!auto) return;
    timer.current = setTimeout(() => go(cur + 1), INTERVAL);
    return () => clearTimeout(timer.current);
  }, [auto, cur, tick, go]);

  const s = slides[copy];
  return (
    <div className="hero">
      <div className="hslides">
        {slides.map((sl, i) => (
          <div key={sl.image.src} className={i === cur ? "hs on" : "hs"} style={bgVars(sl.image)} role="img" aria-label={sl.image.alt} aria-hidden={i !== cur} />
        ))}
      </div>
      <div className="hbg" />
      <svg className="hhex" viewBox="0 0 400 900" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <polygon points="450.0,250.0 405.0,327.9 315.0,327.9 270.0,250.0 315.0,172.1 405.0,172.1" />
        <polygon points="315.0,328.0 270.0,405.9 180.0,405.9 135.0,328.0 180.0,250.1 270.0,250.1" />
        <polygon points="440.0,560.0 405.0,620.6 335.0,620.6 300.0,560.0 335.0,499.4 405.0,499.4" />
        <polygon points="344.0,760.0 322.0,798.1 278.0,798.1 256.0,760.0 278.0,721.9 322.0,721.9" />
      </svg>
      <div className="wrap">
        <div className={out ? "hcopy out" : "hcopy"} aria-live="polite">
          <span className="tag">{s.tag}</span>
          <h1>
            {s.title[0]}
            <br />
            {s.title[1]}
            <em>{s.highlight}</em>
          </h1>
          <p className="lead">{s.lead}</p>
          <Buttons>
            <ButtonLink href="/services">探索我們的服務 →</ButtonLink>
            <ButtonLink href="/contact" variant="g">
              聯絡我們
            </ButtonLink>
          </Buttons>
        </div>
      </div>
      <div className="hpager">
        <span>
          <b>{String(cur + 1).padStart(2, "0")}</b> / {String(slides.length).padStart(2, "0")}
        </span>
        <span className="bar">
          <i key={tick} className={auto ? "run" : undefined} style={{ "--dur": `${INTERVAL}ms` } as React.CSSProperties} />
        </span>
        <button type="button" onClick={() => go(cur - 1)} aria-label="上一張">
          <Icon name="prev" />
        </button>
        <button type="button" onClick={() => go(cur + 1)} aria-label="下一張">
          <Icon name="next" />
        </button>
      </div>
      <a className="scroll" href="#home-services">
        <i />
        SCROLL DOWN
      </a>
    </div>
  );
}
