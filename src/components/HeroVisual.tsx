import React, { useEffect, useRef } from 'react';

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  size: number;
  isRoyal: boolean;
}

export const HeroVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    // 140 Fibonacci-distributed points on a unit sphere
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
        size: i % 5 === 0 ? 2.8 : 1.9,
        isRoyal: i % 3 === 0,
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

    let angleY = 0;
    let angleX = 0.22;

    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      angleY += 0.0042;
      const effX = angleX + mouseY * 0.5;
      const effY = angleY + mouseX * 0.7;

      const cx = width / 2;
      const cy = height / 2;
      const sphereRadius = Math.min(width, height) * 0.34;

      // Soft ambient core glow
      const glow = ctx.createRadialGradient(cx, cy, sphereRadius * 0.1, cx, cy, sphereRadius * 1.4);
      glow.addColorStop(0, 'rgba(56, 189, 248, 0.18)');
      glow.addColorStop(0.55, 'rgba(37, 99, 235, 0.06)');
      glow.addColorStop(1, 'rgba(248, 250, 252, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Two tilted orbiting ellipses
      const drawOrbit = (tiltRad: number, rotSpeed: number, color: string) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tiltRad);
        ctx.beginPath();
        ctx.ellipse(0, 0, sphereRadius * 1.24, sphereRadius * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([5, 6]);
        ctx.stroke();
        ctx.setLineDash([]);

        const satAngle = angleY * rotSpeed;
        const sx = Math.cos(satAngle) * sphereRadius * 1.24;
        const sy = Math.sin(satAngle) * sphereRadius * 0.42;
        ctx.beginPath();
        ctx.arc(sx, sy, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#0284C7';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(sx, sy, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.fill();
        ctx.restore();
      };

      drawOrbit(-0.42 + mouseY * 0.15, 2.2, 'rgba(37, 99, 235, 0.24)');
      drawOrbit(0.56 - mouseX * 0.15, -1.7, 'rgba(2, 132, 199, 0.22)');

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
          isRoyal: p.isRoyal,
        };
      });

      // Interconnecting network lines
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
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.26 * ((a.z + b.z + 2) / 3);
            if (alpha > 0.02) {
              ctx.strokeStyle = `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.px, a.py);
              ctx.lineTo(b.px, b.py);
              ctx.stroke();
            }
          }
        }
      }

      // Draw sorted sphere nodes
      projected.sort((a, b) => a.z - b.z);
      for (const p of projected) {
        const depthAlpha = Math.max(0.2, Math.min(1, (p.z + 1.2) / 2.1));
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = p.isRoyal
          ? `rgba(37, 99, 235, ${depthAlpha.toFixed(2)})`
          : `rgba(14, 165, 233, ${depthAlpha.toFixed(2)})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] lg:h-[480px] rounded-3xl bg-gradient-to-br from-white via-sky-50/50 to-blue-50/70 border border-slate-200/80 shadow-[0_24px_60px_-15px_rgba(37,99,235,0.14)] overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-500">
        <span className="font-medium text-slate-700">Global Trade &amp; Digital Mesh</span>
        <span className="tabular-nums">140 Nodes · Interactive 3D Sphere</span>
      </div>
    </div>
  );
};
