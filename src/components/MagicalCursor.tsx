import { useEffect, useRef } from 'react';

export const MagicalCursor = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // --- Configuration ---
    const CONFIG = {
      particleCount: window.innerWidth < 768 ? 40 : 100, // Mobile optimization
      glowIntensity: 15,
      baseSize: 1.5,
      colors: [
        'rgba(224, 195, 252, 0.8)', // Lavender
        'rgba(142, 197, 252, 0.8)', // Pale blue
        'rgba(255, 182, 255, 0.8)', // Pink highlights
        'rgba(255, 255, 255, 0.9)'  // White sparkles
      ]
    };

    let particles: Particle[] = [];
    let mouse = { x: -1000, y: -1000 };
    let animationFrameId: number;

    // Resize canvas to fill window
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resize);
    resize();

    // Track mouse movement
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      // Emit particle on mouse move
      for (let i = 0; i < 2; i++) {
        if (particles.length < CONFIG.particleCount) {
          particles.push(new Particle(mouse.x, mouse.y, true));
        }
      }
    };
    
    // Idle ambient particles
    const addAmbientParticle = () => {
      if (particles.length < CONFIG.particleCount * 0.5) {
        particles.push(new Particle(
          Math.random() * canvas.width, 
          Math.random() * canvas.height, 
          false
        ));
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    class Particle {
      x: number;
      y: number;
      size: number;
      color: string;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      isSparkle: boolean;

      constructor(x: number, y: number, isCursor: boolean = false) {
        this.x = x + (Math.random() - 0.5) * (isCursor ? 20 : 100);
        this.y = y + (Math.random() - 0.5) * (isCursor ? 20 : 100);
        
        this.isSparkle = Math.random() > 0.8;
        this.size = (Math.random() * CONFIG.baseSize + 0.5) * (this.isSparkle ? 0.5 : 1);
        
        this.color = CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)];
        
        // Soft random motion, drifting upwards
        this.vx = (Math.random() - 0.5) * 1.5 + (isCursor ? (Math.random() - 0.5) * 2 : 0);
        this.vy = (Math.random() - 0.5) * 1 - 0.5; // Slight upward bias
        
        this.maxLife = Math.random() * 60 + 40;
        this.life = this.maxLife;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        
        // Friction and drift
        this.vx *= 0.98;
        this.vy *= 0.98;
        this.vy -= 0.01; // Continuous upward drift
        
        this.life--;
      }

      draw() {
        if (!ctx) return;
        
        const opacity = Math.max(0, this.life / this.maxLife);
        
        ctx.save();
        ctx.globalCompositeOperation = 'lighter'; // Additive blending for magical glow
        
        // Add Bloom/Glow
        ctx.shadowBlur = this.isSparkle ? CONFIG.glowIntensity * 2 : CONFIG.glowIntensity;
        ctx.shadowColor = this.color;
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * opacity, 0, Math.PI * 2);
        ctx.fillStyle = this.color.replace('0.8', opacity.toString());
        ctx.fill();
        
        // Center core for sparkles
        if (this.isSparkle) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 0.5 * opacity, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
        
        ctx.restore();
      }
    }

    const animate = () => {
      // Clear with slight transparency for trailing effect
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw();
        
        // Remove dead particles
        if (p.life <= 0) {
          particles.splice(i, 1);
        }
      }
      
      // Occasionally add ambient particles
      if (Math.random() < 0.1) {
        addAmbientParticle();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};
