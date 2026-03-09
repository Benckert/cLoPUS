import { TAU } from '../../utils/math';

export function renderMetatronsCube(
  ctx: CanvasRenderingContext2D,
  size: number,
  value: number,
  color: string,
  time: number,
): void {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.3;

  ctx.clearRect(0, 0, size, size);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;

  // Generate 13 points: center + 6 inner + 6 outer
  const points: [number, number][] = [[cx, cy]];
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * TAU - Math.PI / 2;
    const drift = value * Math.sin(time * 2 + i * 1.7) * size * 0.03;
    points.push([
      cx + (r * 0.5 + drift) * Math.cos(angle),
      cy + (r * 0.5 + drift) * Math.sin(angle),
    ]);
  }
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * TAU - Math.PI / 2 + TAU / 12;
    const drift = value * Math.sin(time * 1.5 + i * 2.3) * size * 0.05;
    points.push([
      cx + (r + drift) * Math.cos(angle),
      cy + (r + drift) * Math.sin(angle),
    ]);
  }

  // Connect all points (Metatron's Cube)
  ctx.globalAlpha = 0.3 + (1 - value) * 0.5;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      ctx.beginPath();
      ctx.moveTo(points[i][0], points[i][1]);
      ctx.lineTo(points[j][0], points[j][1]);
      ctx.stroke();
    }
  }

  // Draw circles at vertices
  ctx.globalAlpha = 0.6;
  for (const [x, y] of points) {
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
  }

  ctx.globalAlpha = 1;
}
