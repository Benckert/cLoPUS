import { PHI } from '../../utils/math';

export function renderGoldenSpiral(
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
  ctx.lineWidth = 1.2;

  const rotation = time * value * 0.5;
  const scale = size * 0.012;
  const steps = 80 + Math.round(value * 60);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);

  // Draw golden spiral
  ctx.globalAlpha = 0.8;
  ctx.beginPath();
  for (let i = 0; i < steps; i++) {
    const angle = i * 0.1;
    const r = scale * Math.pow(PHI, (2 * angle) / Math.PI);
    const x = r * Math.cos(angle);
    const y = r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Particle trails at high movement
  if (value > 0.3) {
    ctx.globalAlpha = (value - 0.3) * 0.6;
    for (let i = 0; i < 8; i++) {
      const trailAngle = (i / 8) * Math.PI * 2 + time * (1 + value * 2);
      const trailR = scale * Math.pow(PHI, (2 * trailAngle) / Math.PI);
      const x = trailR * Math.cos(trailAngle + rotation * 0.5);
      const y = trailR * Math.sin(trailAngle + rotation * 0.5);
      ctx.beginPath();
      ctx.arc(x, y, 1.5 + value * 2, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }
  }

  ctx.restore();
  ctx.globalAlpha = 1;
}
