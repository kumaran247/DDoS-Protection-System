import { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Accessibility: Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = { x: width / 2, y: height / 2, active: false, radius: 120 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Nodes (Restrained count for optimal performance)
    let nodes = [];
    const isMobile = width < 768;
    const nodeCount = isMobile ? 22 : 45;

    // Laser packets traveling on lines
    let packets = [];

    // Radar scan wave
    let radarAngle = 0;
    let radarPulseRadius = 0;

    class Node {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.baseX = this.x;
        this.baseY = this.y;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.radius = Math.random() * 2.2 + 1.2;
        this.isProtected = Math.random() > 0.85; // Special protected nodes
        this.isScrubber = Math.random() > 0.92;
        this.pulse = Math.random() * Math.PI;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        this.pulse += 0.03;

        // Mouse avoidance/attraction
        if (mouse.active) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (1 - dist / mouse.radius) * 1.5;
            this.x -= (dx / dist) * force;
            this.y -= (dy / dist) * force;
          }
        }
      }

      draw() {
        ctx.beginPath();
        const glowingRadius = this.radius + Math.sin(this.pulse) * 0.8;
        ctx.arc(this.x, this.y, Math.max(0.5, glowingRadius), 0, Math.PI * 2);

        if (this.isScrubber) {
          ctx.fillStyle = '#00F0FF';
          ctx.shadowColor = '#00F0FF';
          ctx.shadowBlur = 10;
        } else if (this.isProtected) {
          ctx.fillStyle = '#10B981';
          ctx.shadowColor = '#10B981';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw small defense orbit for scrubbers
        if (this.isScrubber) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, 10, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    class Packet {
      constructor(from, to, isAttack = false) {
        this.from = from;
        this.to = to;
        this.progress = 0;
        this.speed = Math.random() * 0.015 + 0.008;
        this.isAttack = isAttack;
      }

      update() {
        this.progress += this.speed;
        return this.progress < 1;
      }

      draw() {
        const curX = this.from.x + (this.to.x - this.from.x) * this.progress;
        const curY = this.from.y + (this.to.y - this.from.y) * this.progress;

        ctx.beginPath();
        ctx.arc(curX, curY, this.isAttack ? 2.5 : 2, 0, Math.PI * 2);
        ctx.fillStyle = this.isAttack ? '#EF4444' : '#00F0FF';
        ctx.shadowColor = this.isAttack ? '#EF4444' : '#00F0FF';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    const init = () => {
      nodes = [];
      packets = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes.push(new Node());
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener('resize', handleResize);
    init();

    const drawHexagon = (x, y, r, alpha) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const hx = x + r * Math.cos(angle);
        const hy = y + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(0, 240, 255, ${alpha * 0.6})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Radar pulse ring
      radarPulseRadius += 1.2;
      if (radarPulseRadius > Math.max(width, height) * 0.7) {
        radarPulseRadius = 0;
      }
      ctx.beginPath();
      ctx.arc(width * 0.8, height * 0.35, radarPulseRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 240, 255, ${Math.max(0, 0.08 * (1 - radarPulseRadius / (width * 0.7)))})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Background decorative hex nodes
      drawHexagon(width * 0.12, height * 0.25, 24, 0.08);
      drawHexagon(width * 0.88, height * 0.75, 36, 0.06);
      drawHexagon(width * 0.5, height * 0.85, 28, 0.07);

      // Connect nodes and generate packets
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].update();
        nodes[i].draw();

        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140;

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.25;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);

            if (nodes[i].isScrubber || nodes[j].isScrubber) {
              ctx.strokeStyle = `rgba(0, 240, 255, ${alpha * 1.5})`;
              ctx.lineWidth = 1.2;
            } else {
              ctx.strokeStyle = `rgba(148, 163, 184, ${alpha * 0.8})`;
              ctx.lineWidth = 0.8;
            }
            ctx.stroke();

            // Randomly spawn a packet stream
            if (Math.random() < 0.002 && packets.length < 24) {
              const isAttack = Math.random() < 0.25;
              packets.push(new Packet(nodes[i], nodes[j], isAttack));
            }
          }
        }
      }

      // Mouse interactive cyber reticle
      if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 45, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.3)';
        ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#00F0FF';
        ctx.shadowColor = '#00F0FF';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Update packets
      packets = packets.filter((pkt) => {
        const alive = pkt.update();
        if (alive) pkt.draw();
        return alive;
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.35 }}
    />
  );
};

export default ParticleBackground;
