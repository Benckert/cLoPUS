import { TAU } from '../../utils/math';

export function renderSeedOfLife(
  ctx: CanvasRenderingContext2D,
  size: number,
  value: number,
  color: string,
  time: number,
): void {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.15;

  ctx.clearRect(0, 0, size, size);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;

  const pulse = 1 + Math.sin(time * 1.5) * 0.03;

  // Center circle (always present)
  ctx.globalAlpha = 0.8;
  ctx.beginPath();
  ctx.arc(cx, cy, r * pulse, 0, TAU);
  ctx.stroke();

  // Ring 1: 6 circles (Seed of Life) — fade in from value 0 to 0.5
  const ring1Alpha = Math.min(1, value * 2);
  if (ring1Alpha > 0) {
    ctx.globalAlpha = ring1Alpha * 0.7;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * TAU + time * 0.2;
      const x = cx + r * pulse * Math.cos(angle);
      const y = cy + r * pulse * Math.sin(angle);
      ctx.beginPath();
      ctx.arc(x, y, r * pulse, 0, TAU);
      ctx.stroke();
    }
  }

  // Ring 2: 12 outer circles (Flower of Life) — fade in from value 0.5 to 1.0
  const ring2Alpha = Math.max(0, (value - 0.5) * 2);
  if (ring2Alpha > 0) {
    ctx.globalAlpha = ring2Alpha * 0.5;
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * TAU + TAU / 24 + time * 0.15;
      const x = cx + r * 2 * pulse * Math.cos(angle);
      const y = cy + r * 2 * pulse * Math.sin(angle);
      ctx.beginPath();
      ctx.arc(x, y, r * pulse, 0, TAU);
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 1;
}
