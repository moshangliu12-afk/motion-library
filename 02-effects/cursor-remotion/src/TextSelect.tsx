/**
 * 选中文字：箭头变 I 形光标，逐字拖选一段话，弹出格式工具条，点「B」加粗，光标移开。
 * 移植自 HyperFrames registry/components/cursor-text-select（commit a8332860，Copyright 2026 HeyGen, Inc.，Apache-2.0）。
 * 改动：改成 Remotion 组件；字符位置挂载时量一次（delayRender），之后按帧计算；默认中文字体。
 */
import React, { useLayoutEffect, useRef, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from 'remotion';
import { Arrow, P, clamp01, lerpP, power2InOut, power3Out } from './ease';

export type TextSelectProps = {
  title?: string;
  text: string;
  phrase: string;          // 要选中的那段，必须在 text 里
  accent?: string;
  background?: string;
  fontFamily?: string;
};
type Box = { l: number; r: number; t: number; h: number };
type Layout = { chars: Box[]; para: Box; card: Box; bar: { w: number; h: number; btnX: number; btnY: number; btnW: number; btnH: number } };

// 按 offsetParent 链取布局坐标（不受渲染时外层缩放影响），和原版 offsetIn 一致
const rel = (el: HTMLElement, root: HTMLElement): Box => {
  let x = 0, y = 0, e: HTMLElement | null = el;
  while (e && e !== root) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent as HTMLElement | null; }
  return { l: x, r: x + el.offsetWidth, t: y, h: el.offsetHeight };
};

export const TextSelect: React.FC<TextSelectProps> = ({
  title = '', text, phrase, accent = '#0a84ff', background = '#eef0f5',
  fontFamily = '"PingFang SC","Noto Sans CJK SC",Inter,system-ui,sans-serif',
}) => {
  const frame = useCurrentFrame();
  const { width: W, height: H, fps, durationInFrames } = useVideoConfig();
  const duration = durationInFrames / fps;
  const t = frame / fps;
  const u = W / 1920;
  const at = Math.max(0, text.indexOf(phrase));
  const ph = text.indexOf(phrase) >= 0 ? phrase : text.slice(0, Math.min(6, text.length));
  const n = ph.length;

  const rootRef = useRef<HTMLDivElement>(null), paraRef = useRef<HTMLDivElement>(null), cardRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null), btnRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [handle] = useState(() => delayRender('measure text'));
  const [L, setL] = useState<Layout | null>(null);
  useLayoutEffect(() => {
    const go = () => {
      const root = rootRef.current!;
      const bar = rel(barRef.current!, root), btn = rel(btnRef.current!, root);
      setL({
        chars: charRefs.current.slice(0, n).map((c) => rel(c!, root)),
        para: rel(paraRef.current!, root), card: rel(cardRef.current!, root),
        bar: { w: bar.r - bar.l, h: bar.h, btnX: btn.l - bar.l, btnY: btn.t - bar.t, btnW: btn.r - btn.l, btnH: btn.h },
      });
      continueRender(handle);
    };
    // 等容器真正铺满画面再量（刚挂载时容器宽度可能是 0，文字会一字一行）
    const wait = () => (rootRef.current && rootRef.current.offsetWidth >= W * 0.99 ? go() : requestAnimationFrame(wait));
    (document as any).fonts?.ready ? (document as any).fonts.ready.then(wait) : wait();
  }, [handle, n, W]);

  const sq = Math.min(1, duration / 4.2);
  const T = { inEnd: 0.5, press: 0.6, drag0: 0.65, drag1: 1.6, release: 1.65, bar: 1.75, move0: 2.0, move1: 2.5, click: 2.7, bold: 2.77, away0: 2.95, away1: 3.4 };
  (Object.keys(T) as (keyof typeof T)[]).forEach((key) => (T[key] *= sq));
  const seg = (a: number, b: number) => clamp01((t - a) / (b - a));
  const dip = (a: number) => {
    const d = 0.07 * sq;
    if (t < a || t > a + d * 3.3) return 1;
    return t < a + d ? 1 - 0.12 * seg(a, a + d) : 0.88 + 0.12 * power3Out(seg(a + d, a + d * 3.3));
  };
  const REACH = 0.9;
  const f = t < T.drag0 ? 0 : n * REACH * power2InOut(seg(T.drag0, T.drag1));
  const selected = t >= T.release ? n : Math.round(f);
  const bold = t >= T.bold;

  let barX = 0, barY = 0, p: P = { x: W * 1.08, y: H * 0.34 }, m = 0, barK = 0;
  if (L) {
    const boundary = (ff: number): P => {
      const kk = Math.min(n - 1, Math.max(0, Math.floor(ff))), b = L.chars[kk], fr = clamp01(ff - kk);
      return { x: b.l + (b.r - b.l) * fr, y: b.t + b.h / 2 };
    };
    const first = L.chars[0];
    let lineR = first.r;
    for (let j = 1; j < n && Math.abs(L.chars[j].t - first.t) < 1; j++) lineR = L.chars[j].r;
    barX = Math.max(L.card.l + 16 * u, Math.min((first.l + lineR) / 2 - L.bar.w / 2, L.card.r - 16 * u - L.bar.w));
    barY = first.t - 12 * u - L.bar.h;
    barK = power3Out(seg(T.bar, T.bar + 0.18 * sq));
    const start = { x: W * 1.08, y: H * 0.34 }, press = boundary(0), release = boundary(n * REACH);
    const target = { x: barX + L.bar.btnX + L.bar.btnW * 0.55, y: barY + L.bar.btnY + L.bar.btnH * 0.6 };
    const aside = { x: L.card.r + 80 * u, y: target.y + 140 * u };
    if (t < T.inEnd) p = lerpP(start, press, power3Out(seg(0, T.inEnd)));
    else if (t < T.drag0) p = press;
    else if (t < T.move0) p = boundary(f);
    else if (t < T.move1) p = lerpP(release, target, power3Out(seg(T.move0, T.move1)));
    else if (t < T.away0) p = target;
    else p = lerpP(target, aside, power2InOut(seg(T.away0, T.away1)));
    const inside = Math.min(p.x - L.para.l, L.para.r - p.x, p.y - L.para.t, L.para.t + L.para.h - p.y);
    m = clamp01((inside + 24 * u) / (24 * u));
    const overBar = barK > 0 && p.x > barX - 10 * u && p.x < barX + L.bar.w + 10 * u && p.y > barY - 10 * u && p.y < barY + L.bar.h + 10 * u;
    if (overBar) m = 0;
  }
  const s = dip(T.press) * dip(T.click);
  const ARROW = 64 * u, BEAM = (1.2 * ARROW * (19 / 24) * 32) / 28;
  const pressed = t >= T.click && t < T.click + 0.12 * sq;

  return (
    <AbsoluteFill ref={rootRef} style={{ position: 'absolute', background, fontFamily, color: '#171a26' }}>
      <div ref={cardRef} style={{ position: 'absolute', left: '18%', top: '26%', width: '64%', background: '#fff',
        borderRadius: 28 * u, boxShadow: '0 0 0 1px rgba(20,24,40,.06), 0 24px 64px rgba(20,24,40,.12)', padding: `${80 * u}px ${96 * u}px` }}>
        {title ? <div style={{ fontSize: 56 * u, fontWeight: 700, marginBottom: 40 * u }}>{title}</div> : null}
        <div ref={paraRef} style={{ fontSize: 44 * u, lineHeight: 1.75 }}>
          {text.slice(0, at)}
          {[...ph].map((ch, i) => (
            <span key={i} ref={(el) => (charRefs.current[i] = el)}
              style={{ background: i < selected ? `${accent}33` : 'transparent', fontWeight: bold ? 800 : undefined }}>{ch}</span>
          ))}
          {text.slice(at + ph.length)}
        </div>
      </div>
      <div ref={barRef} style={{ position: 'absolute', left: 0, top: 0, display: 'flex', gap: 6 * u, padding: 8 * u, background: '#1d2030',
        borderRadius: 14 * u, opacity: L ? barK : 0, transform: `translate(${barX}px,${barY + 4 * u * (1 - barK)}px) scale(${0.96 + 0.04 * barK})`,
        boxShadow: '0 12px 32px rgba(0,0,0,.25)' }}>
        {['B', 'I', 'U', 'S'].map((g, i) => (
          <div key={g} ref={i === 0 ? btnRef : undefined} style={{ width: 52 * u, height: 52 * u, borderRadius: 10 * u, display: 'flex',
            alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 28 * u, fontWeight: i === 0 ? 800 : 500,
            fontStyle: i === 1 ? 'italic' : undefined, textDecoration: i === 2 ? 'underline' : i === 3 ? 'line-through' : undefined,
            background: i === 0 && bold ? accent : 'transparent', transform: i === 0 && pressed ? 'scale(0.92)' : undefined }}>{g}</div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(${p.x}px,${p.y}px) scale(${s})` }}>
        <div style={{ opacity: 1 - m }}><Arrow size={ARROW} /></div>
        <svg viewBox="0 0 12 32" width={BEAM * 0.375} height={BEAM}
          style={{ position: 'absolute', left: -BEAM * 0.1875, top: -BEAM / 2, opacity: m, overflow: 'visible' }}>
          <path d="M2 1h3l1 1 1-1h3M6 2v28M2 31h3l1-1 1 1h3" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" />
          <path d="M2 1h3l1 1 1-1h3M6 2v28M2 31h3l1-1 1 1h3" fill="none" stroke="#141414" strokeWidth={1.4} strokeLinecap="round" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
