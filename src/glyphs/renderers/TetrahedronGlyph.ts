import { TAU } from '../../utils/math';

export function renderTetrahedron(
  ctx: CanvasRenderingContext2D,
  size: number,
  value: number,
  color: string,
  time: number,
): void {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.32;

  ctx.clearRect(0, 0, size, size);

  const vibrate = value * Math.sin(time * 10 + value * 20) * 2;
  const sharpness = 3 + Math.floor(value * 3); // 3 to 6 sides

  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2 + value * 0.8;
  ctx.globalAlpha = 0.7 + value * 0.3;

  const rotation = -Math.PI / 2 + Math.sin(time * 3) * value * 0.1;

  ctx.beginPath();
  for (let i = 0; i <= sharpness; i++) {
    const angle = (i / sharpness) * TAU + rotation;
    const jitter = i < sharpness ? vibrate * (Math.sin(i * 7 + time) * 0.5) : 0;
    const x = cx + (r + jitter) * Math.cos(angle);
    const y = cy + (r + jitter) * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  // Inner lines for tension
  if (value > 0.3) {
    ctx.globalAlpha = (value - 0.3) * 0.5;
    ctx.lineWidth = 0.8;
    for (let i = 0; i < sharpness; i++) {
      const angle = (i / sharpness) * TAU + rotation;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r * 0.7 * Math.cos(angle), cy + r * 0.7 * Math.sin(angle));
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 1;
}
