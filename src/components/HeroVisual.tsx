import React, { useEffect, useRef } from 'react';
import { readCssToken } from '../data/themeTokens';

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  size: number;
  tone: 'plat' | 'plat2' | 'em';
}

export const HeroVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const platRgb = readCssToken('--plat-rgb', '174, 184, 204');
    const plat2Rgb = readCssToken('--plat2-rgb', '238, 242, 250');
    const em2Rgb = readCssToken('--em2-rgb', '52, 211, 153');
    const platHex = readCssToken('--plat', '#aeb8cc');
    const em2Hex = readCssToken('--em2', '#34d399');

    let animationFrameId = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const COUNT = 140;
    const points: SpherePoint[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        size: i % 5 === 0 ? 3 : 2,
        tone: i % 9 === 0 ? 'em' : i % 2 === 0 ? 'plat' : 'plat2',
      });
    }

    const handleResize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8;
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handlePointerMove);

    let angleY = 0.4;
    const angleX = 0.24;

    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        mouseX += (targetMouseX - mouseX) * 0.06;
        mouseY += (targetMouseY - mouseY) * 0.06;
        angleY += 0.004;
      }

      const effX = angleX + mouseY * 0.5;
      const effY = angleY + mouseX * 0.7;

      const cx = width / 2;
      const cy = height / 2;
      const sphereRadius = Math.min(width, height) * 0.34;

      const glow = ctx.createRadialGradient(cx, cy, sphereRadius * 0.1, cx, cy, sphereRadius * 1.45);
      glow.addColorStop(0, `rgba(${platRgb}, 0.16)`);
      glow.addColorStop(0.55, `rgba(${em2Rgb}, 0.06)`);
      glow.addColorStop(1, 'rgba(6, 7, 11, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const drawOrbit = (
        tiltRad: number,
        rotSpeed: number,
        stroke: string,
        dot: string,
        haloRgb: string
      ) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tiltRad);
        ctx.beginPath();
        ctx.ellipse(0, 0, sphereRadius * 1.24, sphereRadius * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([5, 6]);
        ctx.stroke();
        ctx.setLineDash([]);

        const satAngle = angleY * rotSpeed;
        const sx = Math.cos(satAngle) * sphereRadius * 1.24;
        const sy = Math.sin(satAngle) * sphereRadius * 0.42;
        ctx.beginPath();
        ctx.arc(sx, sy, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = dot;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(sx, sy, 9, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${haloRgb}, 0.24)`;
        ctx.fill();
        ctx.restore();
      };

      drawOrbit(-0.42 + mouseY * 0.15, 2.1, `rgba(${platRgb}, 0.36)`, platHex, platRgb);
      drawOrbit(0.56 - mouseX * 0.15, -1.7, `rgba(${em2Rgb}, 0.28)`, em2Hex, em2Rgb);

      const cosY = Math.cos(effY);
      const sinY = Math.sin(effY);
      const cosX = Math.cos(effX);
      const sinX = Math.sin(effX);

      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const scale = 2.6 / (2.6 - z2);
        return {
          px: cx + x1 * sphereRadius * scale,
          py: cy + y2 * sphereRadius * scale,
          z: z2,
          scale,
          size: p.size,
          tone: p.tone,
        };
      });

      ctx.lineWidth = 0.85;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z < -0.55) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.z < -0.55) continue;
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const distSq = dx * dx + dy * dy;
          const maxDist = sphereRadius * 0.42;
          if (distSq < maxDist * maxDist) {
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.28 * ((a.z + b.z + 2) / 3);
            if (alpha > 0.02) {
              ctx.strokeStyle = `rgba(${platRgb}, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.px, a.py);
              ctx.lineTo(b.px, b.py);
              ctx.stroke();
            }
          }
        }
      }

      projected.sort((a, b) => a.z - b.z);
      for (const p of projected) {
        const depthAlpha = Math.max(0.24, Math.min(1, (p.z + 1.2) / 2.1));
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size * p.scale, 0, Math.PI * 2);
        ctx.fillStyle =
          p.tone === 'plat'
            ? `rgba(${platRgb}, ${depthAlpha.toFixed(2)})`
            : p.tone === 'plat2'
              ? `rgba(${plat2Rgb}, ${depthAlpha.toFixed(2)})`
              : `rgba(${em2Rgb}, ${depthAlpha.toFixed(2)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <div className="zg-glass relative w-full h-[300px] sm:h-[340px] overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[var(--mute)]">
        <span className="font-bold text-[var(--ink)]">Global Trade &amp; Digital Mesh</span>
        <span className="tabular-nums">140 Nodes · Interactive 3D Sphere</span>
      </div>
    </div>
  );
};
