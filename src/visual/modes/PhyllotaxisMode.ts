import type { AureaParams, AnalysisData } from '../../state/types';
import type { Palette } from '../palettes';
import { mapToPhyllotaxis } from '../parameterMapping';
import { GOLDEN_ANGLE, TAU } from '../../utils/math';

export class PhyllotaxisMode {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private rotation = 0;
  private bloomParticles: { x: number; y: number; vx: number; vy: number; life: number; size: number }[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
  }

  render(params: AureaParams, analysis: AnalysisData, palette: Palette, _time: number): void {
    const { width, height } = this.canvas;
    const ctx = this.ctx;
    const props = mapToPhyllotaxis(params, analysis);
    const cx = width / 2;
    const cy = height / 2;
    const maxRadius = Math.min(width, height) * 0.4 * props.scaleMultiplier;

    // Clear with background
    ctx.fillStyle = `rgb(${palette.background.map(c => Math.round(c * 255)).join(',')})`;
    ctx.fillRect(0, 0, width, height);

    this.rotation += props.rotationSpeed;

    // Bloom effect on onset
    if (props.bloomIntensity > 0) {
      for (let i = 0; i < 20; i++) {
        const angle = Math.random() * TAU;
        const speed = 2 + Math.random() * 5;
        this.bloomParticles.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          size: 2 + Math.random() * 4,
        });
      }
    }

    // Draw phyllotaxis pattern
    const goldenAngle = GOLDEN_ANGLE + props.goldenAngleDeviation;
    for (let i = 0; i < props.particleCount; i++) {
      const angle = i * goldenAngle + this.rotation;
      const r = Math.sqrt(i) * (maxRadius / Math.sqrt(props.particleCount));
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;

      const t = i / props.particleCount;
      const colorMix = (t + props.colorShift) % 1;

      let color: [number, number, number];
      if (colorMix < 0.33) {
        const f = colorMix / 0.33;
        color = [
          palette.primary[0] * (1 - f) + palette.secondary[0] * f,
          palette.primary[1] * (1 - f) + palette.secondary[1] * f,
          palette.primary[2] * (1 - f) + palette.secondary[2] * f,
        ];
      } else if (colorMix < 0.66) {
        const f = (colorMix - 0.33) / 0.33;
        color = [
          palette.secondary[0] * (1 - f) + palette.accent[0] * f,
          palette.secondary[1] * (1 - f) + palette.accent[1] * f,
          palette.secondary[2] * (1 - f) + palette.accent[2] * f,
        ];
      } else {
        const f = (colorMix - 0.66) / 0.34;
        color = [
          palette.accent[0] * (1 - f) + palette.primary[0] * f,
          palette.accent[1] * (1 - f) + palette.primary[1] * f,
          palette.accent[2] * (1 - f) + palette.primary[2] * f,
        ];
      }

      const size = 1.5 + (1 - t) * 3 + analysis.amplitude * 2;
      const alpha = 0.4 + (1 - t) * 0.6;

      ctx.beginPath();
      ctx.arc(x, y, size, 0, TAU);
      ctx.fillStyle = `rgba(${Math.round(color[0] * 255)},${Math.round(color[1] * 255)},${Math.round(color[2] * 255)},${alpha})`;
      ctx.fill();
    }

    // Update and draw bloom particles
    for (let i = this.bloomParticles.length - 1; i >= 0; i--) {
      const p = this.bloomParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.02;
      p.vx *= 0.98;
      p.vy *= 0.98;

      if (p.life <= 0) {
        this.bloomParticles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, TAU);
      ctx.fillStyle = `rgba(${Math.round(palette.accent[0] * 255)},${Math.round(palette.accent[1] * 255)},${Math.round(palette.accent[2] * 255)},${p.life * 0.6})`;
      ctx.fill();
    }

    // Keep bloom particles manageable
    if (this.bloomParticles.length > 200) {
      this.bloomParticles = this.bloomParticles.slice(-200);
    }
  }

  dispose(): void {
    this.bloomParticles = [];
  }
}
