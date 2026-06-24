import { useEffect, useRef } from "react";

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking
    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particles (Stardust)
    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      alpha: number;
      twinkleSpeed: number;
      twinkleDir: number;
    }

    const particles: Particle[] = [];
    const particleCount = 70;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: -Math.random() * 0.3 - 0.05,
        alpha: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.01 + 0.005,
        twinkleDir: Math.random() > 0.5 ? 1 : -1,
      });
    }

    // Glowing orbs
    interface Orb {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      targetRadius: number;
    }

    const orbs: Orb[] = [
      {
        x: width * 0.2,
        y: height * 0.3,
        vx: 0.25,
        vy: 0.15,
        radius: width > 768 ? 350 : 200,
        color: "rgba(0, 113, 227, 0.08)", // Apple Blue
        targetRadius: width > 768 ? 350 : 200,
      },
      {
        x: width * 0.8,
        y: height * 0.7,
        vx: -0.2,
        vy: -0.25,
        radius: width > 768 ? 400 : 220,
        color: "rgba(191, 90, 242, 0.06)", // Soft luxurious purple
        targetRadius: width > 768 ? 400 : 220,
      },
      {
        x: width * 0.5,
        y: height * 0.5,
        vx: -0.15,
        vy: 0.2,
        radius: width > 768 ? 300 : 180,
        color: "rgba(10, 25, 47, 0.15)", // Deep navy/teal glow
        targetRadius: width > 768 ? 300 : 180,
      },
    ];

    // Animation Loop
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Background Base (Pure luxurious black)
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      // Interpolate mouse
      if (mouse.x === -1000) {
        mouse.x = mouse.targetX;
        mouse.y = mouse.targetY;
      } else {
        mouse.x += (mouse.targetX - mouse.x) * 0.08;
        mouse.y += (mouse.targetY - mouse.y) * 0.08;
      }

      // Draw Glowing Orbs with deep radial gradients
      orbs.forEach((orb) => {
        // Move orbs slowly
        orb.x += orb.vx;
        orb.y += orb.vy;

        // Bounce on borders
        if (orb.x < -orb.radius || orb.x > width + orb.radius) orb.vx *= -1;
        if (orb.y < -orb.radius || orb.y > height + orb.radius) orb.vy *= -1;

        // Soft cursor tracking: orbs lean slightly toward the mouse
        let displayX = orb.x;
        let displayY = orb.y;
        if (mouse.x !== -1000) {
          const dx = mouse.x - orb.x;
          const dy = mouse.y - orb.y;
          displayX += dx * 0.03;
          displayY += dy * 0.03;
        }

        const gradient = ctx.createRadialGradient(
          displayX,
          displayY,
          0,
          displayX,
          displayY,
          orb.radius
        );
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(0.5, orb.color.replace("0.08", "0.03").replace("0.06", "0.02").replace("0.15", "0.05"));
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(displayX, displayY, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Stardust Particles
      particles.forEach((p) => {
        // Update particles position
        p.x += p.speedX;
        p.y += p.speedY;

        // Interactive mouse push
        if (mouse.x !== -1000) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 120) {
            const force = (120 - distance) / 120;
            p.x += (dx / distance) * force * 1.5;
            p.y += (dy / distance) * force * 1.5;
          }
        }

        // Wrap around borders
        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        // Twinkle effect (alpha modulation)
        p.alpha += p.twinkleSpeed * p.twinkleDir;
        if (p.alpha > 0.95) {
          p.alpha = 0.95;
          p.twinkleDir = -1;
        } else if (p.alpha < 0.15) {
          p.alpha = 0.15;
          p.twinkleDir = 1;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow for next drawings
      });

      // Ambient cursor spotlight (extremely subtle blue glow around cursor)
      if (mouse.x !== -1000) {
        const spotGrad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          150
        );
        spotGrad.addColorStop(0, "rgba(0, 113, 227, 0.04)");
        spotGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = spotGrad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 150, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
