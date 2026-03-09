import type { AureaParams, AnalysisData, VisualMode, ColorPalette } from '../state/types';
import { analysisBuffer } from '../audio/analysisBuffer';
import { PALETTES } from './palettes';
import { CymaticsMode } from './modes/CymaticsMode';
import { PhyllotaxisMode } from './modes/PhyllotaxisMode';
import { SacredGeometryMode } from './modes/SacredGeometryMode';

export class VisualEngine {
  private canvas: HTMLCanvasElement;
  private cymaticsMode: CymaticsMode;
  private phyllotaxisMode: PhyllotaxisMode;
  private sacredGeometryMode: SacredGeometryMode;
  private startTime: number;
  private rafId: number | null = null;
  private currentMode: VisualMode = 'cymatics';
  private currentPalette: ColorPalette = 'cosmos';
  private params: AureaParams;
  private onFrame?: () => void;

  constructor(
    canvas: HTMLCanvasElement,
    params: AureaParams,
    onFrame?: () => void,
  ) {
    this.canvas = canvas;
    this.params = params;
    this.onFrame = onFrame;
    this.startTime = performance.now() / 1000;

    this.resizeCanvas();
    window.addEventListener('resize', this.handleResize);

    this.cymaticsMode = new CymaticsMode(canvas);
    this.phyllotaxisMode = new PhyllotaxisMode(canvas);
    this.sacredGeometryMode = new SacredGeometryMode(canvas);
  }

  private handleResize = (): void => {
    this.resizeCanvas();
  };

  private resizeCanvas(): void {
    const dpr = Math.min(window.devicePixelRatio, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.canvas.width = width * dpr;
    this.canvas.height = height * dpr;
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
  }

  setMode(mode: VisualMode): void {
    this.currentMode = mode;
  }

  setPalette(palette: ColorPalette): void {
    this.currentPalette = palette;
  }

  updateParams(params: AureaParams): void {
    this.params = params;
  }

  start(): void {
    if (this.rafId !== null) return;
    const loop = () => {
      this.onFrame?.();
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private render(): void {
    const time = performance.now() / 1000 - this.startTime;
    const palette = PALETTES[this.currentPalette];
    const analysis: AnalysisData = analysisBuffer;

    switch (this.currentMode) {
      case 'cymatics':
        this.cymaticsMode.render(this.params, analysis, palette, time);
        break;
      case 'phyllotaxis':
        this.phyllotaxisMode.render(this.params, analysis, palette, time);
        break;
      case 'sacredGeometry':
        this.sacredGeometryMode.render(this.params, analysis, palette, time);
        break;
    }
  }

  dispose(): void {
    this.stop();
    window.removeEventListener('resize', this.handleResize);
    this.cymaticsMode.dispose();
    this.phyllotaxisMode.dispose();
    this.sacredGeometryMode.dispose();
  }
}
