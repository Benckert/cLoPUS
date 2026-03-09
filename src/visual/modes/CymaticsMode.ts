import type { AureaParams, AnalysisData } from '../../state/types';
import type { Palette } from '../palettes';
import { mapToCymatics } from '../parameterMapping';

export class CymaticsMode {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private imageData: ImageData | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
  }

  render(params: AureaParams, analysis: AnalysisData, palette: Palette, time: number): void {
    const { width, height } = this.canvas;
    const uniforms = mapToCymatics(params, analysis, time);

    if (!this.imageData || this.imageData.width !== width || this.imageData.height !== height) {
      this.imageData = this.ctx.createImageData(width, height);
    }

    const data = this.imageData.data;
    const w = width;
    const h = height;
    const PI = Math.PI;

    const n = uniforms.modeN;
    const m = uniforms.modeM;
    const amp = uniforms.amplitude;
    const scale = uniforms.patternScale;
    const sharpness = uniforms.edgeSharpness;
    const instab = uniforms.instability;
    const t = uniforms.time;
    const colorTemp = uniforms.colorTemp;

    // Downsample for performance
    const step = Math.max(1, Math.round(Math.min(width, height) / 300));

    for (let py = 0; py < h; py += step) {
      for (let px = 0; px < w; px += step) {
        let uvx = (px / w) * 2 - 1;
        let uvy = (py / h) * 2 - 1;
        uvx *= scale;
        uvy *= scale;

        // Instability
        const noise = Math.sin(uvx * 10 + t) * Math.cos(uvy * 8 - t * 0.7);
        uvx += noise * instab * 0.05;
        uvy += noise * instab * 0.05;

        // Chladni patterns
        const p1 = Math.cos(n * PI * uvx) * Math.cos(m * PI * uvy)
                  - Math.cos(m * PI * uvx) * Math.cos(n * PI * uvy);
        const p2 = Math.cos((m + 1) * PI * uvx) * Math.cos((n + 0.5) * PI * uvy)
                  - Math.cos((n + 0.5) * PI * uvx) * Math.cos((m + 1) * PI * uvy);
        const pattern = p1 * 0.7 + p2 * 0.3 * (0.8 + 0.2 * Math.sin(t * 0.5));

        let val = Math.pow(Math.abs(pattern), 1 / sharpness) * amp;
        val = Math.min(1, val);

        // Color mapping
        let r: number, g: number, b: number;
        if (val < 0.3) {
          const f = val / 0.3;
          r = palette.background[0] * (1 - f) + palette.primary[0] * f;
          g = palette.background[1] * (1 - f) + palette.primary[1] * f;
          b = palette.background[2] * (1 - f) + palette.primary[2] * f;
        } else if (val < 0.6) {
          const f = (val - 0.3) / 0.3;
          r = palette.primary[0] * (1 - f) + palette.secondary[0] * f;
          g = palette.primary[1] * (1 - f) + palette.secondary[1] * f;
          b = palette.primary[2] * (1 - f) + palette.secondary[2] * f;
        } else {
          const f = (val - 0.6) / 0.4;
          r = palette.secondary[0] * (1 - f) + palette.accent[0] * f;
          g = palette.secondary[1] * (1 - f) + palette.accent[1] * f;
          b = palette.secondary[2] * (1 - f) + palette.accent[2] * f;
        }

        // Color temperature shift
        r = r * (1 + colorTemp * 0.1);
        g = g * (1 - colorTemp * 0.05);
        b = b * (1 - colorTemp * 0.15);

        // Vignette
        const dx = (px / w) - 0.5;
        const dy = (py / h) - 0.5;
        const vig = 1 - (dx * dx + dy * dy) * 2 * 0.5;

        r = Math.min(255, Math.max(0, r * vig * 255));
        g = Math.min(255, Math.max(0, g * vig * 255));
        b = Math.min(255, Math.max(0, b * vig * 255));

        // Fill block
        for (let sy = 0; sy < step && py + sy < h; sy++) {
          for (let sx = 0; sx < step && px + sx < w; sx++) {
            const idx = ((py + sy) * w + (px + sx)) * 4;
            data[idx] = r;
            data[idx + 1] = g;
            data[idx + 2] = b;
            data[idx + 3] = 255;
          }
        }
      }
    }

    this.ctx.putImageData(this.imageData, 0, 0);
  }

  dispose(): void {
    this.imageData = null;
  }
}
