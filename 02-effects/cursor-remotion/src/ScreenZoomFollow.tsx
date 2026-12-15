/**
 * 录屏自动放大：镜头跟着每次点击推进、弹簧跟随光标、点击处有按压和波纹，最后拉回全屏。
 * 移植自 HyperFrames registry/components/cursor-zoom-follow（commit a8332860，Copyright 2026 HeyGen, Inc.，Apache-2.0）。
 * 改动：改成 Remotion 组件（按帧算），截图/录屏由 src 传入，点击点和时间可任意多个，去掉内置示例仪表盘。
 */
import React, { useMemo } from 'react';
import { AbsoluteFill, Img, OffthreadVideo, useCurrentFrame, useVideoConfig } from 'remotion';
import { Arrow, P, clamp01, mix, power2In, power2Out, power3InOut, power3Out } from './ease';

export type Click = { x: number; y: number; at: number }; // x,y 为画面百分比；at 为秒
export type ScreenZoomFollowProps = {
  src?: string;          // 截图或录屏（mp4/webm 走 OffthreadVideo）
  clicks: Click[];
  zoom?: number;         // 1.2–2.6，默认 1.8
  accent?: string;       // 波纹颜色
  exitAt?: number;       // 开始拉回全屏的秒数，默认最后一次点击后 1.1 秒
  background?: string;
};

const arc = (p0: P, p1: P, u: number, bend: number): P => {
  const cx = (p0.x + p1.x) / 2 - (p1.y - p0.y) * bend;
  const cy = (p0.y + p1.y) / 2 + (p1.x - p0.x) * bend;
  const w = 1 - u;
  return { x: w * w * p0.x + 2 * w * u * cx + u * u * p1.x, y: w * w * p0.y + 2 * w * u * cy + u * u * p1.y };
};

export const ScreenZoomFollow: React.FC<ScreenZoomFollowProps> = ({
  src, clicks, zoom = 1.8, accent = '#0a84ff', exitAt, background = '#111318',
}) => {
  const frame = useCurrentFrame();
  const { width: W, height: H, fps, durationInFrames } = useVideoConfig();
  const duration = durationInFrames / fps;
  const t = frame / fps;
  const u = W / 1920;

  const model = useMemo(() => {
    const pt = (c: Click): P => ({ x: (c.x / 100) * W, y: (c.y / 100) * H });
    const START = { x: 0.8 * W, y: 0.88 * H }, END = { x: 1.04 * W, y: 0.72 * H };
    const sorted = [...clicks].sort((a, b) => a.at - b.at);
    const moves = sorted.map((c, i) => ({
      from: i === 0 ? START : pt(sorted[i - 1]), to: pt(c), at: c.at - 0.7, end: c.at - 0.2, click: c.at,
    }));
    const EXIT_AT = exitAt ?? (sorted.length ? sorted[sorted.length - 1].at + 1.1 : duration - 1);
    const EXIT_END = Math.min(duration - 0.1, EXIT_AT + 0.8);
    const cursorAt = (tt: number): P => {
      let here = START;
      for (const m of moves) {
        if (tt < m.at) return here;
        if (tt <= m.end) return arc(m.from, m.to, power3Out((tt - m.at) / (m.end - m.at)), 0.12);
        here = m.to;
      }
      if (tt < EXIT_AT) return here;
      return arc(here, END, power2In((tt - EXIT_AT) / (EXIT_END - EXIT_AT)), -0.1);
    };
    const firstAt = moves.length ? Math.max(0.1, moves[0].at - 0.2) : 0.1;
    const zoomAt = (tt: number) =>
      tt < EXIT_AT ? mix(1, zoom, power3InOut((tt - firstAt) / 0.85)) : mix(zoom, 1, power3InOut((tt - EXIT_AT) / 1.0));
    const aimAt = (tt: number): P => {
      const c = cursorAt(tt);
      const next = moves.find((m) => tt <= m.click);
      return next ? { x: mix(c.x, next.to.x, 0.6), y: mix(c.y, next.to.y, 0.6) } : c;
    };
    // 临界阻尼弹簧，先积分好，按时间读回（保证任意帧可重复渲染）
    const FPS = 60, OMEGA = 6, SUB = 4, dt = 1 / (FPS * SUB);
    const frames = Math.ceil(duration * FPS) + 1;
    const samples: P[] = [];
    let s = aimAt(0); const v = { x: 0, y: 0 };
    for (let f = 0; f <= frames; f++) {
      samples.push({ ...s });
      for (let j = 0; j < SUB; j++) {
        const aim = aimAt((f * SUB + j) * dt);
        v.x += (OMEGA * OMEGA * (aim.x - s.x) - 2 * OMEGA * v.x) * dt;
        v.y += (OMEGA * OMEGA * (aim.y - s.y) - 2 * OMEGA * v.y) * dt;
        s = { x: s.x + v.x * dt, y: s.y + v.y * dt };
      }
    }
    const cameraAt = (tt: number): P => {
      const p = Math.max(0, Math.min(frames, tt * FPS)); const i = Math.floor(p);
      const a = samples[i], b = samples[Math.min(frames, i + 1)];
      return { x: mix(a.x, b.x, p - i), y: mix(a.y, b.y, p - i) };
    };
    return { moves, cursorAt, zoomAt, cameraAt };
  }, [clicks, zoom, exitAt, W, H, duration]);

  const z = model.zoomAt(t);
  const c = model.cameraAt(t);
  const hw = W / (2 * z), hh = H / (2 * z);
  const cx = Math.max(hw, Math.min(W - hw, c.x)), cy = Math.max(hh, Math.min(H - hh, c.y));
  const p = model.cursorAt(t);
  let hit: { at: number; p: P } | null = null;
  for (const m of model.moves) if (t >= m.click) hit = { at: m.click, p: m.to };
  const since = hit ? t - hit.at : 99;
  const press = since < 0 || since >= 0.28 ? 0 : since < 0.08 ? since / 0.08 : 1 - power2Out((since - 0.08) / 0.2);
  const ring = since / 0.35;
  const r = (12 + 32 * power2Out(ring)) * u;
  const isVideo = !!src && /\.(mp4|webm|mov)(\?|$)/i.test(src);

  return (
    <AbsoluteFill style={{ background, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0',
        transform: `translate(${(W / 2 - cx * z).toFixed(2)}px,${(H / 2 - cy * z).toFixed(2)}px) scale(${z.toFixed(4)})` }}>
        {src ? (isVideo
          ? <OffthreadVideo src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />) : null}
        {hit && ring < 1 ? (
          <div style={{ position: 'absolute', left: 0, top: 0, width: 2 * r, height: 2 * r, borderRadius: '50%',
            border: `${2 * u}px solid ${accent}`, opacity: 1 - ring, transform: `translate(${hit.p.x - r}px,${hit.p.y - r}px)` }} />
        ) : null}
        <div style={{ position: 'absolute', left: 0, top: 0, opacity: t >= duration ? 0 : 1,
          transform: `translate(${p.x.toFixed(2)}px,${p.y.toFixed(2)}px) scale(${(1 - 0.15 * press).toFixed(3)})` }}>
          <Arrow size={64 * u} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
