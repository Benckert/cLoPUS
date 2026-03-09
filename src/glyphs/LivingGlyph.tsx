import { useRef, useEffect, useCallback } from 'react';
import type { ParamKey } from '../state/types';
import { useStore } from '../state/store';
import { renderVesicaPiscis } from './renderers/VesicaPiscisGlyph';
import { renderTetrahedron } from './renderers/TetrahedronGlyph';
import { renderSeedOfLife } from './renderers/SeedOfLifeGlyph';
import { renderGoldenSpiral } from './renderers/GoldenSpiralGlyph';
import { renderMetatronsCube } from './renderers/MetatronsCubeGlyph';
import { renderConcentricCircles } from './renderers/ConcentricCirclesGlyph';

const GLYPH_RENDERERS: Record<ParamKey, typeof renderVesicaPiscis> = {
  warmth: renderVesicaPiscis,
  tension: renderTetrahedron,
  density: renderSeedOfLife,
  movement: renderGoldenSpiral,
  chaos: renderMetatronsCube,
  space: renderConcentricCircles,
};

const GLYPH_LABELS: Record<ParamKey, string> = {
  warmth: 'Warmth',
  tension: 'Tension',
  density: 'Density',
  movement: 'Movement',
  chaos: 'Chaos',
  space: 'Space',
};

interface Props {
  paramKey: ParamKey;
  color: string;
  size?: number;
}

export function LivingGlyph({ paramKey, color, size = 72 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragging = useRef(false);
  const dragStartY = useRef(0);
  const dragStartValue = useRef(0);
  const animFrameRef = useRef(0);

  const value = useStore((s) => s.params[paramKey]);
  const setParam = useStore((s) => s.setParam);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderer = GLYPH_RENDERERS[paramKey];
    const time = performance.now() / 1000;
    renderer(ctx, size * 2, value, color, time);

    animFrameRef.current = requestAnimationFrame(render);
  }, [paramKey, value, color, size]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = size * 2;
    canvas.height = size * 2;

    animFrameRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [render, size]);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      dragging.current = true;
      dragStartY.current = e.clientY;
      dragStartValue.current = value;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [value],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging.current) return;
      const dy = dragStartY.current - e.clientY;
      const sensitivity = 200;
      const newValue = Math.min(1, Math.max(0, dragStartValue.current + dy / sensitivity));
      setParam(paramKey, newValue);
    },
    [paramKey, setParam],
  );

  const onPointerUp = useCallback(() => {
    dragging.current = false;
  }, []);

  return (
    <div className="flex flex-col items-center gap-1 select-none">
      <canvas
        ref={canvasRef}
        style={{ width: size, height: size, cursor: 'ns-resize', touchAction: 'none' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      />
      <span className="text-xs text-white/60 uppercase tracking-wider">
        {GLYPH_LABELS[paramKey]}
      </span>
      <span className="text-[10px] text-white/40 font-mono">
        {value.toFixed(2)}
      </span>
    </div>
  );
}
