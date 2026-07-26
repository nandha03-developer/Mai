"use client";
import React, { useEffect, useRef } from "react";

const CELL_SIZE = 54;
const GRID_LINE_COLOR = "rgba(45, 80, 115, 0.16)";

interface InteractiveFooterGridProps {
  className?: string;
}

export default function InteractiveFooterGrid({ className = "" }: InteractiveFooterGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean; targetX: number; targetY: number }>({
    x: -9999,
    y: -9999,
    active: false,
    targetX: -9999,
    targetY: -9999,
  });
  const dimsRef = useRef<{ w: number; h: number; cols: number; rows: number }>({
    w: 0,
    h: 0,
    cols: 0,
    rows: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dimsRef.current = {
        w: rect.width,
        h: rect.height,
        cols: Math.ceil(rect.width / CELL_SIZE) + 2,
        rows: Math.ceil(rect.height / CELL_SIZE) + 2,
      };
    };

    const hitTest = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        return { inside: true, x: clientX - rect.left, y: clientY - rect.top };
      }
      return { inside: false, x: -9999, y: -9999 };
    };

    const onMove = (e: MouseEvent) => {
      const hit = hitTest(e.clientX, e.clientY);
      const m = mouseRef.current;
      if (hit.inside) {
        if (!m.active) {
          m.active = true;
          m.x = hit.x;
          m.y = hit.y;
          if (!rafRef.current) loop();
        }
        m.targetX = hit.x;
        m.targetY = hit.y;
      } else {
        if (m.active) {
          m.active = false;
        }
      }
    };

    const drawStaticGrid = () => {
      const { w, h } = dimsRef.current;
      ctx.clearRect(0, 0, w, h);

      // Only render static grid lines if mouse is active (hovered over footer)

      if (!mouseRef.current.active) return;

      ctx.strokeStyle = GRID_LINE_COLOR;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += CELL_SIZE) {
        ctx.moveTo(Math.round(x) + 0.5, 0);
        ctx.lineTo(Math.round(x) + 0.5, h);
      }
      for (let y = 0; y <= h; y += CELL_SIZE) {
        ctx.moveTo(0, Math.round(y) + 0.5);
        ctx.lineTo(w, Math.round(y) + 0.5);
      }
      ctx.stroke();
    };

    const drawMouseGlow = () => {
      const { w, h } = dimsRef.current;
      const m = mouseRef.current;
      if (!m.active || m.x < -1000 || m.y < -1000) return;

      const LINE_EXTENT = 100; // Small, localized line length

              // 1. Soft Horizontal Laser Axis Line

      ctx.save();
      const hLeft = Math.max(0, m.x - LINE_EXTENT);
      const hRight = Math.min(w, m.x + LINE_EXTENT);
      const hGrad = ctx.createLinearGradient(hLeft, m.y, hRight, m.y);
      hGrad.addColorStop(0, "rgba(0, 229, 255, 0)");
      hGrad.addColorStop(0.5, "rgba(0, 229, 255, 0.4)");
      hGrad.addColorStop(1, "rgba(0, 229, 255, 0)");

      ctx.strokeStyle = hGrad;
      ctx.lineWidth = 1;
      ctx.shadowColor = "rgba(0, 229, 255, 0.4)";
      ctx.shadowBlur = 4;
      ctx.beginPath();
      ctx.moveTo(hLeft, Math.round(m.y) + 0.5);
      ctx.lineTo(hRight, Math.round(m.y) + 0.5);
      ctx.stroke();
      ctx.restore();

             // 2. Soft Vertical Laser Axis Line

      ctx.save();
      const vTop = Math.max(0, m.y - LINE_EXTENT);
      const vBot = Math.min(h, m.y + LINE_EXTENT);
      const vGrad = ctx.createLinearGradient(m.x, vTop, m.x, vBot);
      vGrad.addColorStop(0, "rgba(0, 229, 255, 0)");
      vGrad.addColorStop(0.5, "rgba(0, 229, 255, 0.4)");
      vGrad.addColorStop(1, "rgba(0, 229, 255, 0)");

      ctx.strokeStyle = vGrad;
      ctx.lineWidth = 1;
      ctx.shadowColor = "rgba(0, 229, 255, 0.4)";
      ctx.shadowBlur = 4;
      ctx.beginPath();
      ctx.moveTo(Math.round(m.x) + 0.5, vTop);
      ctx.lineTo(Math.round(m.x) + 0.5, vBot);
      ctx.stroke();
      ctx.restore();

              // 3. Highlight adjacent grid lines around cursor (very soft)

      const { cols, rows } = dimsRef.current;
      ctx.save();
      ctx.lineWidth = 1;

              // Nearby Vertical grid lines

      for (let c = 0; c <= cols; c++) {
        const x = c * CELL_SIZE;
        const dx = Math.abs(x - m.x);
        if (dx < 100 && Math.abs(x - m.x) > 3) {
          const t = 1 - dx / 100;
          const top = Math.max(0, m.y - 80);
          const bot = Math.min(h, m.y + 80);
          const segGrad = ctx.createLinearGradient(x, top, x, bot);
          segGrad.addColorStop(0, "rgba(0, 229, 255, 0)");
          segGrad.addColorStop(0.5, `rgba(0, 229, 255, ${t * 0.18})`);
          segGrad.addColorStop(1, "rgba(0, 229, 255, 0)");
          ctx.strokeStyle = segGrad;
          ctx.beginPath();
          ctx.moveTo(x + 0.5, top);
          ctx.lineTo(x + 0.5, bot);
          ctx.stroke();
        }
      }

              // Nearby Horizontal grid lines

      for (let r = 0; r <= rows; r++) {
        const y = r * CELL_SIZE;
        const dy = Math.abs(y - m.y);
        if (dy < 100 && Math.abs(y - m.y) > 3) {
          const t = 1 - dy / 100;
          const left = Math.max(0, m.x - 80);
          const right = Math.min(w, m.x + 80);
          const segGrad = ctx.createLinearGradient(left, y, right, y);
          segGrad.addColorStop(0, "rgba(0, 229, 255, 0)");
          segGrad.addColorStop(0.5, `rgba(0, 229, 255, ${t * 0.18})`);
          segGrad.addColorStop(1, "rgba(0, 229, 255, 0)");
          ctx.strokeStyle = segGrad;
          ctx.beginPath();
          ctx.moveTo(left, y + 0.5);
          ctx.lineTo(right, y + 0.5);
          ctx.stroke();
        }
      }
      ctx.restore();

              // 4. Soft Subtle Center Intersection Flare

      ctx.save();
      const ix = m.x;
      const iy = m.y;

      const glowGrad = ctx.createRadialGradient(ix, iy, 0, ix, iy, 14);
      glowGrad.addColorStop(0, "rgba(0, 229, 255, 0.45)");
      glowGrad.addColorStop(1, "rgba(0, 229, 255, 0)");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(ix, iy, 14, 0, Math.PI * 2);
      ctx.fill();

               // Small core dot

      ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
      ctx.beginPath();
      ctx.arc(ix, iy, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const loop = () => {
      const m = mouseRef.current;

      if (m.active) {
        m.x += (m.targetX - m.x) * 0.15;
        m.y += (m.targetY - m.y) * 0.15;
        drawStaticGrid();
        drawMouseGlow();
      } else {
        const { w, h } = dimsRef.current;
        ctx.clearRect(0, 0, w, h);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    // Init
    resize();
    drawStaticGrid();
    loop();

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    window.addEventListener("mousemove", onMove, true);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove, true);
    };
  }, []);

  return (
    <div className={`absolute inset-0 w-full h-full bg-[#030B14] ${className}`} style={{ zIndex: 0 }}>
      <div ref={containerRef} className="absolute inset-0 w-full h-full">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block pointer-events-none" />
      </div>


     {/* --------------------Top subtle vignette for depth------------------- */}

      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#030B14] to-transparent pointer-events-none" />
     
     
      {/* -------------------------Bottom subtle vignette---------------------------- */}
      
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030B14] to-transparent pointer-events-none" />
    </div>
  );
}
