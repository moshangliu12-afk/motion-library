// GSAP 缓动的等价写法（power1=二次, power2=三次, power3=四次）
export const clamp01 = (u: number) => (u < 0 ? 0 : u > 1 ? 1 : u);
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const outN = (n: number) => (u: number) => 1 - Math.pow(1 - clamp01(u), n);
export const inN = (n: number) => (u: number) => Math.pow(clamp01(u), n);
export const inOutN = (n: number) => (u: number) => {
  u = clamp01(u);
  return u < 0.5 ? Math.pow(2 * u, n) / 2 : 1 - Math.pow(2 - 2 * u, n) / 2;
};
export const power2Out = outN(3), power2In = inN(3), power2InOut = inOutN(3);
export const power3Out = outN(4), power3InOut = inOutN(4);
export const sineInOut = (u: number) => -(Math.cos(Math.PI * clamp01(u)) - 1) / 2;
export const backOut = (c: number) => (u: number) => {
  u = clamp01(u) - 1;
  return 1 + (c + 1) * u * u * u + c * u * u;
};
export type P = { x: number; y: number };
export const lerpP = (a: P, b: P, u: number): P => ({ x: mix(a.x, b.x, u), y: mix(a.y, b.y, u) });
export const Arrow: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 24 24" width={size} height={size}
    style={{ position: 'absolute', left: (-5 / 24) * size, top: (-3 / 24) * size, filter: 'drop-shadow(0 3px 4px rgba(0,0,0,.3))', overflow: 'visible' }}>
    <path d="M5 3 L5 19 L9 15 L12 22 L15 20.5 L11.5 14 L18 14 Z" fill="#fff" stroke="#141414" strokeWidth={1.4} strokeLinejoin="round" />
  </svg>
);
