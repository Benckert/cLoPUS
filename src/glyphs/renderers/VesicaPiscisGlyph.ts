import { TAU } from '../../utils/math';

export function renderVesicaPiscis(
  ctx: CanvasRenderingContext2D,
  size: number,
  value: number,
  color: string,
  time: number,
): void {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.3;
  const separation = r * (1.2 - value * 0.8);
  const pulse = 1 + Math.sin(time * 2) * 0.02 * value;

  ctx.clearRect(0, 0, size, size);

  // Overlap glow
  if (value > 0.1) {
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * value * pulse);
    gradient.addColorStop(0, color.replace(')', `,${value * 0.5})`).replace('rgb', 'rgba'));
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(cx, cy, r * value, 0, TAU);
    ctx.fill();
  }

  // Two circles
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.7 + value * 0.3;

  ctx.beginPath();
  ctx.arc(cx - separation / 2, cy, r * pulse, 0, TAU);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx + separation / 2, cy, r * pulse, 0, TAU);
  ctx.stroke();

  ctx.globalAlpha = 1;
}
