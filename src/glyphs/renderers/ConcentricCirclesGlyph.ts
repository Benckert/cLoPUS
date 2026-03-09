import { TAU } from '../../utils/math';
import { lerp } from '../../utils/math';

export function renderConcentricCircles(
  ctx: CanvasRenderingContext2D,
  size: number,
  value: number,
  color: string,
  time: number,
): void {
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);
  ctx.strokeStyle = color;

  const ringCount = 3 + Math.round(value * 5);
  const maxRadius = size * lerp(0.15, 0.42, value);
  const spacing = maxRadius / ringCount;
  const breathe = Math.sin(time * 0.8) * value * 3;

  for (let i = 0; i < ringCount; i++) {
    const r = spacing * (i + 1) + breathe * (i / ringCount);
    const alpha = lerp(0.8, 0.15, i / ringCount);
    const width = lerp(1.5, 0.5, i / ringCount);

    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.stroke();
  }

  // Center dot
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.arc(cx, cy, 2, 0, TAU);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.globalAlpha = 1;
}
