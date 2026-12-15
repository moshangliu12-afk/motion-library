/**
 * AI 在操作界面：带名字标签的光标，标签里逐字打出当前步骤，逐个点目标、点击有波纹，做完变对勾。
 * 移植自 HyperFrames registry/components/agent-cursor（commit a8332860，Copyright 2026 HeyGen, Inc.，Apache-2.0）。
 * 改动：改成 Remotion 组件；背景截图/录屏用 src 传入；标签宽度按字数估算（中文按全角算）。
 */
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, useCurrentFrame, useVideoConfig } from 'remotion';
import { Arrow, P, backOut, clamp01, lerpP, power2In, power2InOut, power2Out, power3Out, sineInOut } from './ease';

export type AgentCursorProps = {
  src?: string;
  name?: string;               // 标签上的名字，如 "Claude"
  steps: string[];             // 第 0 条是开场读屏时显示，第 i+1 条对应第 i 次点击，最后一条是完成
  targets: { x: number; y: number }[]; // 点击点，画面百分比
  accent?: string;
  background?: string;
  fontFamily?: string;
};

export const AgentCursor: React.FC<AgentCursorProps> = ({
  src, name = 'Agent', steps, targets, accent = '#0a84ff', background = '#f4f5f9',
  fontFamily = '"PingFang SC","Noto Sans CJK SC",Inter,system-ui,sans-serif',
}) => {
  const frame = useCurrentFrame();
  const { width: W, height: H, fps, durationInFrames } = useVideoConfig();
  const duration = durationInFrames / fps;
  const t = frame / fps;
  const ARROW = 64 * (W / 1920);
  const pts: P[] = (targets.length ? targets : [{ x: 50, y: 50 }]).map((p) => ({ x: (p.x / 100) * W, y: (p.y / 100) * H }));
  const st = steps.length ? steps : ['Working'];
  const stepText = (i: number) => st[Math.min(i, st.length - 1)];

  const BEAT = 1.35;
  const needed = 0.95 + pts.length * BEAT + 0.65 + 0.5;
  const k = Math.min(1, duration / needed);
  const T_ENTER = 0.55 * k, T_READ_END = 0.95 * k;
  const beats = pts.map((to, i) => {
    const type = T_READ_END + i * BEAT * k, move = type + 0.35 * k;
    return { type, move, land: move + 0.5 * k, click: move + 0.7 * k, to };
  });
  const T_DONE = T_READ_END + pts.length * BEAT * k;
  const T_EXIT = Math.max(T_DONE + 0.4 * k, duration - 0.5 * k);
  const first = pts[0];
  const READ_A = { x: (0.5 * W + first.x) / 2 - 0.03 * W, y: (0.5 * H + first.y) / 2 };
  const READ_B = { x: READ_A.x + 0.06 * W, y: READ_A.y + 0.01 * H };
  const START = { x: 1.08 * W, y: 1.15 * H }, END = { x: 1.1 * W, y: 1.2 * H };
  const bent = (a: P, b: P, u: number): P => {
    const p = lerpP(a, b, u), lift = Math.sin(Math.PI * u) * 0.12;
    return { x: p.x - (b.y - a.y) * lift, y: p.y + (b.x - a.x) * lift };
  };
  const positionAt = (tt: number): P => {
    if (tt <= T_ENTER) return lerpP(START, READ_A, power3Out(tt / T_ENTER));
    if (tt <= T_READ_END) return lerpP(READ_A, READ_B, sineInOut((tt - T_ENTER) / (T_READ_END - T_ENTER)));
    let from = READ_B;
    for (const b of beats) {
      if (tt <= b.move) return from;
      if (tt <= b.land) return bent(from, b.to, power3Out((tt - b.move) / (b.land - b.move)));
      from = b.to;
    }
    if (tt <= T_EXIT) return from;
    return lerpP(from, END, power2In((tt - T_EXIT) / (duration - T_EXIT)));
  };
  const leftAt = (tt: number) => {
    let at = Math.min(Math.max(tt, T_ENTER), T_EXIT);
    for (const b of beats) if (at > b.move && at < b.land) at = b.land;
    return positionAt(at).x > 0.6 * W ? 1 : 0;
  };
  let n = 0; for (let i = 0; i < 30; i++) n += leftAt(t - i * 0.01 * k);
  const flip = power2InOut(n / 30);

  let index = 0, since = t;
  beats.forEach((b, i) => { if (t >= b.type) { index = i + 1; since = t - b.type; } });
  if (t >= T_DONE) { index = beats.length + 1; since = t - T_DONE; }
  const full = stepText(index);
  const typeDur = Math.min(0.3, full.length * 0.022) * k;
  const status = full.slice(0, Math.max(index === 0 ? 0 : 1, Math.floor(clamp01(since / typeDur) * full.length)));

  let depth = 0;
  for (const b of beats) {
    const d = t - b.click;
    if (d >= 0 && d < 0.08 * k) depth = d / (0.08 * k);
    else if (d >= 0.08 * k && d < 0.26 * k) depth = 1 - (d - 0.08 * k) / (0.18 * k);
  }
  let ringEl: React.ReactNode = null;
  for (const b of beats) {
    const uu = (t - b.click) / (0.28 * k);
    if (uu < 0 || uu >= 1) continue;
    const e = power2Out(uu), r = ((0.6 + 1.8 * e) * W) / 100;
    ringEl = <div style={{ position: 'absolute', left: 0, top: 0, width: 2 * r, height: 2 * r, borderRadius: '50%',
      border: `${2 * W / 1920}px solid ${accent}`, opacity: 1 - e, transform: `translate(${b.to.x - r}px,${b.to.y - r}px)` }} />;
  }

  const p = positionAt(t);
  const fs = 22 * (W / 1920);
  const textW = (s: string) => [...s].reduce((a, ch) => a + (/[\u0000-\u00ff]/.test(ch) ? 0.58 : 1), 0) * fs;
  const w = textW(name) + textW(status) + fs * 3.2, h = fs * 2;
  const m = 0.01 * W;
  let x = p.x + (1 - flip) * 0.016 * W - flip * (0.005 * W + w);
  let y = p.y + (0.021 - 0.013 * flip) * W;
  x = Math.min(Math.max(x, m), W - m - w); y = Math.min(Math.max(y, m), H - m - h);
  const scale = 0.9 + 0.1 * power3Out((t - 0.15 * k) / (0.35 * k));
  const shown = clamp01((t - 0.15 * k) / (0.2 * k)) * (1 - clamp01((t - T_EXIT) / (0.25 * k)));
  const done = clamp01((t - T_DONE) / (0.3 * k));
  const gone = t >= duration;
  const isVideo = !!src && /\.(mp4|webm|mov)(\?|$)/i.test(src);

  return (
    <AbsoluteFill style={{ background, fontFamily }}>
      {src ? (isVideo ? <OffthreadVideo src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />) : null}
      {ringEl}
      <div style={{ position: 'absolute', left: 0, top: 0, opacity: gone ? 0 : 1, transform: `translate(${p.x}px,${p.y}px)` }}>
        <div style={{ transform: `scale(${1 - 0.1 * depth})`, transformOrigin: '0 0' }}><Arrow size={ARROW} /></div>
      </div>
      <div style={{ position: 'absolute', left: 0, top: 0, height: h, display: 'flex', alignItems: 'center', gap: fs * 0.5,
        padding: `0 ${fs * 0.7}px 0 ${fs * 0.35}px`, borderRadius: h / 2, background: '#fff', whiteSpace: 'nowrap',
        boxShadow: '0 0 0 1px rgba(20,24,40,.08), 0 8px 24px rgba(20,24,40,.18)', fontSize: fs, color: '#171a26',
        opacity: gone ? 0 : shown, transformOrigin: `${flip * 100}% 0`, transform: `translate(${x}px,${y}px) scale(${scale})` }}>
        <span style={{ background: accent, color: '#fff', borderRadius: h, padding: `${fs * 0.18}px ${fs * 0.55}px`, fontWeight: 650,
          display: 'flex', alignItems: 'center', gap: fs * 0.35 }}>
          <span style={{ position: 'relative', width: fs * 0.55, height: fs * 0.55, display: 'inline-block' }}>
            <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#fff', opacity: 1 - done,
              transform: `scale(${0.875 + 0.125 * Math.cos((2 * Math.PI * t) / 1.2)})` }} />
            <svg viewBox="0 0 16 16" style={{ position: 'absolute', inset: -fs * 0.15, opacity: done, transform: `scale(${0.5 + 0.5 * backOut(2.4)(done)})` }}>
              <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {name}
        </span>
        <span style={{ color: '#3a3f52' }}>{status}</span>
      </div>
    </AbsoluteFill>
  );
};
