import { TAU, PHI } from '../utils/math';

export function drawCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.stroke();
}

export function drawFilledCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.fill();
}

export function goldenSpiralPoint(
  angle: number,
  scale: number = 1,
): [number, number] {
  const r = scale * Math.pow(PHI, (2 * angle) / Math.PI);
  return [r * Math.cos(angle), r * Math.sin(angle)];
}

export function regularPolygonPoints(
  cx: number,
  cy: number,
  r: number,
  sides: number,
  rotation: number = 0,
): [number, number][] {
  const points: [number, number][] = [];
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * TAU + rotation;
    points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return points;
}
