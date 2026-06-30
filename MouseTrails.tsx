/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  type: 'heart' | 'star' | 'sparkle';
  rotation: number;
  rotationSpeed: number;
}

export default function MouseTrails() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const colors = [
      'rgba(244, 63, 94, ', // rose-500
      'rgba(251, 113, 133, ', // rose-400
      'rgba(236, 72, 153, ', // pink-500
      'rgba(244, 114, 182, ', // pink-400
      'rgba(234, 179, 8, ', // amber-500 (gold)
      'rgba(253, 224, 71, ', // yellow-300
    ];

    const createParticle = (x: number, y: number, isAmbient = false) => {
      const typeRand = Math.random();
      let type: 'heart' | 'star' | 'sparkle' = 'sparkle';
      if (typeRand < 0.4) type = 'heart';
      else if (typeRand < 0.7) type = 'star';

      const colorTemplate = colors[Math.floor(Math.random() * colors.length)];
      
      const p: Particle = {
        x,
        y,
        vx: isAmbient ? (Math.random() - 0.5) * 1 : (Math.random() - 0.5) * 2,
        vy: isAmbient ? -Math.random() * 1 - 0.5 : (Math.random() - 0.5) * 1.5 - 1, // drift upwards
        size: Math.random() * 12 + 6,
        alpha: 1.0,
        decay: Math.random() * 0.015 + 0.01,
        color: colorTemplate,
        type,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.05,
      };
      
      particlesRef.current.push(p);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;

      // Spawn a couple of particles on mouse move
      if (Math.random() < 0.6) {
        createParticle(e.clientX, e.clientY);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        mouseRef.current.x = touch.clientX;
        mouseRef.current.y = touch.clientY;
        mouseRef.current.active = true;
        if (Math.random() < 0.6) {
          createParticle(touch.clientX, touch.clientY);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    // Draw functions for canvas
    const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      c.beginPath();
      const topCurveHeight = size * 0.3;
      c.moveTo(x, y + topCurveHeight);
      // top left curve
      c.bezierCurveTo(
        x - size / 2, y - size / 2, 
        x - size, y + topCurveHeight, 
        x, y + size
      );
      // top right curve
      c.bezierCurveTo(
        x + size, y + topCurveHeight, 
        x + size / 2, y - size / 2, 
        x, y + topCurveHeight
      );
      c.fill();
    };

    const drawStar = (c: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) => {
      let rot = (Math.PI / 2) * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      c.beginPath();
      c.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        c.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        c.lineTo(x, y);
        rot += step;
      }
      c.lineTo(cx, cy - outerRadius);
      c.closePath();
      c.fill();
    };

    const drawSparkle = (c: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      c.beginPath();
      c.moveTo(x, y - size);
      c.quadraticCurveTo(x, y, x + size, y);
      c.quadraticCurveTo(x, y, x, y + size);
      c.quadraticCurveTo(x, y, x - size, y);
      c.quadraticCurveTo(x, y, x, y - size);
      c.closePath();
      c.fill();
    };

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Randomly spawn ambient particles rising from bottom
      if (Math.random() < 0.05) {
        createParticle(Math.random() * canvas.width, canvas.height + 10, true);
      }

      // Drift mouse ambient sparks if active
      if (mouseRef.current.active && Math.random() < 0.1) {
        createParticle(mouseRef.current.x, mouseRef.current.y);
      }

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.rotation += p.rotationSpeed;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.fillStyle = `${p.color}${p.alpha})`;
        
        // Apply rotation for hearts and stars
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.type === 'heart') {
          drawHeart(ctx, 0, -p.size / 2, p.size);
        } else if (p.type === 'star') {
          drawStar(ctx, 0, 0, 5, p.size / 2, p.size / 4);
        } else {
          drawSparkle(ctx, 0, 0, p.size / 2);
        }

        ctx.restore();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      id="mouse-trails-canvas"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 w-full h-full"
    />
  );
}
