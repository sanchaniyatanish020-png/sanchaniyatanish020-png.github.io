import React, { useEffect, useRef } from 'react';

export default function Hero3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = 460);
    let height = (canvas.height = 460);
    let animId;
    let mouseX = 0;
    let mouseY = 0;

    // 3D Icosahedron vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const verts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
      [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
      [9, 5], [4, 11], [2, 10], [6, 7], [8, 1],
    ];

    let angleX = 0.4;
    let angleY = 0.6;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.03;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.03;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const project = ([x, y, z], ax, ay) => {
      // Rotate Y
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;
      // Rotate X
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y1 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      const scale = 155 / (3.2 - z2);
      return [width / 2 + x1 * scale * 2.2, height / 2 + y1 * scale * 2.2, z2];
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        angleY += 0.005 + mouseX;
        angleX += 0.003 + mouseY;
      }

      const projected = verts.map((v) => project(v, angleX, angleY));

      // Draw edges
      for (const [i, j] of edges) {
        const [x1, y1, z1] = projected[i];
        const [x2, y2, z2] = projected[j];
        const depthAlpha = Math.max(0.12, Math.min(0.65, (z1 + z2 + 2) * 0.18));
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(198, 255, 77, ${depthAlpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Draw glowing vertices
      for (const [x, y, z] of projected) {
        const r = Math.max(1.8, (z + 1.5) * 1.6);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = z > 0 ? '#c6ff4d' : 'rgba(198, 255, 77, 0.35)';
        ctx.fill();
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '460px',
        height: '460px',
        pointerEvents: 'none',
        opacity: 0.45,
        zIndex: 0,
      }}
    />
  );
}
