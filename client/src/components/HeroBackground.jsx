import { useEffect, useRef } from "react";

const HeroBackground = () => {
  const canvasRef = useRef(null);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef([]);
  const linesRef = useRef([]);
  const frameRef = useRef(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse move tracking
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mousePosRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    // Particle class
    class Particle {
      constructor() {
        this.reset();
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.color = `rgba(${Math.floor(Math.random() * 100 + 156)}, 
                           ${Math.floor(Math.random() * 100 + 156)}, 
                           255, 
                           ${Math.random() * 0.3 + 0.1})`;
        this.waveOffset = Math.random() * Math.PI * 2;
      }

      update() {
        // Add wave movement
        this.x += this.speedX + Math.sin(timeRef.current * 0.001 + this.waveOffset) * 0.2;
        this.y += this.speedY + Math.cos(timeRef.current * 0.001 + this.waveOffset) * 0.2;

        // Mouse interaction
        const dx = mousePosRef.current.x - this.x;
        const dy = mousePosRef.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
          const angle = Math.atan2(dy, dx);
          const force = (150 - distance) / 150;
          this.x -= Math.cos(angle) * force * 2;
          this.y -= Math.sin(angle) * force * 2;
        }

        // Boundary check
        if (this.x < -20 || this.x > canvas.width + 20 || 
            this.y < -20 || this.y > canvas.height + 20) {
          this.reset();
          if (Math.random() > 0.5) {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() > 0.5 ? -20 : canvas.height + 20;
          } else {
            this.x = Math.random() > 0.5 ? -20 : canvas.width + 20;
            this.y = Math.random() * canvas.height;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        
        // Glow effect
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color.replace('rgba', 'rgba').replace(/[^,]+(?=\))/, '0.05');
        ctx.fill();
      }
    }

    // Line class
    class Line {
      constructor() {
        this.points = [];
        this.maxPoints = 10;
        this.color = `rgba(${Math.floor(Math.random() * 100 + 156)}, 
                          ${Math.floor(Math.random() * 100 + 156)}, 
                          255, 
                          ${Math.random() * 0.1 + 0.05})`;
        this.speed = Math.random() * 2 + 1;
        this.angle = Math.random() * Math.PI * 2;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.width = Math.random() * 1.5 + 0.5;
      }

      update() {
        // Update position
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;

        // Add point
        this.points.push({ x: this.x, y: this.y });
        if (this.points.length > this.maxPoints) {
          this.points.shift();
        }

        // Boundary check and angle change
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
          this.angle += Math.PI + (Math.random() * 0.5 - 0.25);
          this.x = Math.max(0, Math.min(canvas.width, this.x));
          this.y = Math.max(0, Math.min(canvas.height, this.y));
        }

        // Mouse interaction
        const dx = mousePosRef.current.x - this.x;
        const dy = mousePosRef.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 200) {
          this.angle += (Math.random() - 0.5) * 0.2;
        }
      }

      draw() {
        if (this.points.length < 2) return;

        ctx.beginPath();
        ctx.moveTo(this.points[0].x, this.points[0].y);
        
        for (let i = 1; i < this.points.length; i++) {
          ctx.lineTo(this.points[i].x, this.points[i].y);
        }

        ctx.strokeStyle = this.color;
        ctx.lineWidth = this.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
    }

    // Create particles and lines
    particlesRef.current = Array.from({ length: 150 }, () => new Particle());
    linesRef.current = Array.from({ length: 20 }, () => new Line());

    // Animation loop
    const animate = () => {
      timeRef.current += 16;
      
      // Clear canvas with gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, 'rgba(10, 10, 30, 0.1)');
      gradient.addColorStop(1, 'rgba(20, 10, 40, 0.1)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particlesRef.current.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Update and draw lines
      linesRef.current.forEach(line => {
        line.update();
        line.draw();
      });

      // Draw connections between particles
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const dx = particlesRef.current[i].x - particlesRef.current[j].x;
          const dy = particlesRef.current[i].y - particlesRef.current[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y);
            ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y);
            ctx.strokeStyle = `rgba(156, 156, 255, ${0.1 * (1 - distance / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Create ripple effect on mouse position
      if (mousePosRef.current.x > 0 && mousePosRef.current.y > 0) {
        for (let i = 0; i < 3; i++) {
          const radius = (timeRef.current * 0.1 + i * 40) % 200;
          const alpha = 0.1 * (1 - radius / 200);
          
          ctx.beginPath();
          ctx.arc(mousePosRef.current.x, mousePosRef.current.y, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(100, 150, 255, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div className="hero-background-container">
      <canvas 
        ref={canvasRef} 
        className="hero-background-canvas"
      />
      
      {/* Additional background layers */}
      <div className="gradient-overlay"></div>
      <div className="noise-layer"></div>
      <div className="glow-effect"></div>
    </div>
  );
};

export default HeroBackground;