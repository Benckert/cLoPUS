import type { AureaParams, AnalysisData } from '../../state/types';
import type { Palette } from '../palettes';
import { mapToSacredGeometry } from '../parameterMapping';
import { TAU } from '../../utils/math';

export class SacredGeometryMode {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private rotation = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
  }

  render(params: AureaParams, analysis: AnalysisData, palette: Palette, _time: number): void {
    const { width, height } = this.canvas;
    const ctx = this.ctx;
    const props = mapToSacredGeometry(params, analysis);
    const cx = width / 2;
    const cy = height / 2;
    const baseRadius = Math.min(width, height) * 0.12 * props.breathScale;

    ctx.fillStyle = `rgb(${palette.background.map(c => Math.round(c * 255)).join(',')})`;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.translate(cx, cy);
    this.rotation += props.rotationSpeed;
    ctx.rotate(this.rotation);

    ctx.lineWidth = 1.2;
    ctx.lineCap = 'round';

    // Seed of Life: center circle + 6 surrounding circles
    const seedCenters: [number, number][] = [[0, 0]];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * TAU + props.symmetryBreak * Math.sin(i * 1.7);
      seedCenters.push([
        Math.cos(angle) * baseRadius,
        Math.sin(angle) * baseRadius,
      ]);
    }

    // Layer 1: Seed of Life
    ctx.strokeStyle = `rgba(${Math.round(palette.primary[0] * 255)},${Math.round(palette.primary[1] * 255)},${Math.round(palette.primary[2] * 255)},${props.lineAlpha})`;
    for (const [x, y] of seedCenters) {
      ctx.beginPath();
      ctx.arc(x, y, baseRadius, 0, TAU);
      ctx.stroke();
    }

    // Layer 2: Flower of Life (12 additional circles)
    if (props.layerCount >= 2) {
      ctx.strokeStyle = `rgba(${Math.round(palette.secondary[0] * 255)},${Math.round(palette.secondary[1] * 255)},${Math.round(palette.secondary[2] * 255)},${props.lineAlpha * 0.7})`;
      for (let i = 0; i < 12; i++) {
        const angle = ((i / 12) * TAU) + TAU / 24 + props.symmetryBreak * Math.sin(i * 0.9);
        const x = Math.cos(angle) * baseRadius * 2;
        const y = Math.sin(angle) * baseRadius * 2;
        ctx.beginPath();
        ctx.arc(x, y, baseRadius, 0, TAU);
        ctx.stroke();
      }
    }

    // Layer 3: Metatron's Cube (connecting lines)
    if (props.layerCount >= 3) {
      ctx.strokeStyle = `rgba(${Math.round(palette.accent[0] * 255)},${Math.round(palette.accent[1] * 255)},${Math.round(palette.accent[2] * 255)},${props.lineAlpha * 0.5})`;
      ctx.lineWidth = 0.8;
      // Connect all Seed of Life centers to each other
      for (let i = 0; i < seedCenters.length; i++) {
        for (let j = i + 1; j < seedCenters.length; j++) {
          ctx.beginPath();
          ctx.moveTo(seedCenters[i][0], seedCenters[i][1]);
          ctx.lineTo(seedCenters[j][0], seedCenters[j][1]);
          ctx.stroke();
        }
      }
    }

    // Layer 4: Outer ring connecting lines
    if (props.layerCount >= 4) {
      ctx.strokeStyle = `rgba(${Math.round(palette.highlight[0] * 255)},${Math.round(palette.highlight[1] * 255)},${Math.round(palette.highlight[2] * 255)},${props.lineAlpha * 0.3})`;
      ctx.lineWidth = 0.6;
      const outerPoints: [number, number][] = [];
      for (let i = 0; i < 12; i++) {
        const angle = ((i / 12) * TAU) + props.symmetryBreak * Math.cos(i * 1.3);
        outerPoints.push([
          Math.cos(angle) * baseRadius * 3,
          Math.sin(angle) * baseRadius * 3,
        ]);
      }
      for (let i = 0; i < outerPoints.length; i++) {
        const next = (i + 1) % outerPoints.length;
        ctx.beginPath();
        ctx.moveTo(outerPoints[i][0], outerPoints[i][1]);
        ctx.lineTo(outerPoints[next][0], outerPoints[next][1]);
        ctx.stroke();

        // Connect to center
        ctx.beginPath();
        ctx.moveTo(outerPoints[i][0], outerPoints[i][1]);
        ctx.lineTo(0, 0);
        ctx.stroke();
      }
    }

    // Layer 5: Pulse rings
    if (props.layerCount >= 5) {
      const pulseRadius = baseRadius * (2 + props.pulseIntensity * 2);
      ctx.strokeStyle = `rgba(${Math.round(palette.accent[0] * 255)},${Math.round(palette.accent[1] * 255)},${Math.round(palette.accent[2] * 255)},${props.pulseIntensity * 0.4})`;
      ctx.lineWidth = 1 + props.pulseIntensity * 2;
      ctx.beginPath();
      ctx.arc(0, 0, pulseRadius, 0, TAU);
      ctx.stroke();
    }

    ctx.restore();
  }

  dispose(): void {}
}
