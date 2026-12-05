"use client";
import { useEffect, useRef } from "react";

export default function EmbeddingBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf: number;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const clusters = [
      { x: 0.25, y: 0.35, color: "34,211,238" },
      { x: 0.7, y: 0.3, color: "167,139,250" },
      { x: 0.5, y: 0.75, color: "52,211,153" },
    ];
    const points = Array.from({ length: 180 }, () => {
      const c = clusters[Math.floor(Math.random() * clusters.length)];
      return {
        cx: c.x, cy: c.y, color: c.color,
        ox: (Math.random() - 0.5) * 0.18,
        oy: (Math.random() - 0.5) * 0.18,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0005 + Math.random() * 0.001,
        r: 1 + Math.random() * 1.8,
      };
    });

    const draw = (t: number) => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      points.forEach((p) => {
        const dx = Math.sin(t * p.speed + p.phase) * 0.02;
        const dy = Math.cos(t * p.speed + p.phase) * 0.02;
        const x = (p.cx + p.ox + dx) * w;
        const y = (p.cy + p.oy + dy) * h;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},0.55)`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
    />
  );
}